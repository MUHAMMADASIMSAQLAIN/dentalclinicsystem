const path = require('path');
const fs = require('fs');
const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const adminHTML = require('../admin.js');
const frontendHTML = require('../frontend.js');

const app = express();
app.use(express.json({ limit: '5mb' }));
app.use(cookieParser());
// Disable CSP in helmet to allow inline scripts & CDNs required by the constrained single-file frontend
app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false })); 

const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100, message: { success: false, message: "Too many requests." } });
app.use('/api/', apiLimiter);

// ==========================================
// MONGODB CONFIGURATION & SERVERLESS POOLING
// ==========================================
const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB_NAME || 'smilecraft_dental';
const jwtSecret = process.env.SESSION_SECRET;
let cachedClient = null;
let cachedDb = null;

let connectionPromise = null;
async function connectDB() {
    if (cachedClient && cachedDb) return cachedDb;
    if (!uri) throw new Error('MONGODB_URI missing in environment');
    if (!connectionPromise) {
        connectionPromise = (async () => {
            const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10000, connectTimeoutMS: 10000, maxPoolSize: 10 });
            try {
                await client.connect();
                const db = client.db(dbName);
                await seedDB(db);
                cachedClient = client; cachedDb = db;
                return db;
            } catch (error) { await client.close().catch(() => {}); throw error; }
            finally { connectionPromise = null; }
        })();
    }
    return connectionPromise;
}

// Auto-seed initial required data (Admin, Sample Dentists, Services)
async function seedDB(db) {
    const admins = db.collection('admins');
    if (await admins.countDocuments() === 0 && process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
        const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
        await admins.insertOne({ email: process.env.ADMIN_EMAIL, password: hash, role: 'superadmin', active: true });
    }
    const services = db.collection('services');
    if (await services.countDocuments() === 0) {
        await services.insertMany([
            { name: 'General Consultation', description: 'Comprehensive checkup.', price: 2500, duration: 30, active: true },
            { name: 'Teeth Whitening', description: 'Professional laser whitening.', price: 15000, duration: 60, active: true },
            { name: 'Root Canal', description: 'Painless RCT treatment.', price: 8000, duration: 60, active: true }
        ]);
    }
    const dentists = db.collection('dentists');
    if (await dentists.countDocuments() === 0) {
        await dentists.insertMany([
            { name: 'Dr. Ayesha Malik', specialty: 'General & Cosmetic', active: true },
            { name: 'Dr. Hamza Ahmed', specialty: 'Orthodontic Care', active: true }
        ]);
    }
}

// ==========================================
// MIDDLEWARES
// ==========================================
const requireAdmin = async (req, res, next) => {
    try {
        if (!jwtSecret || jwtSecret.length < 32) return res.status(503).json({ success: false, message: 'Session security is not configured.' });
        const token = req.cookies.admin_token;
        if (!token) return res.status(401).json({ success: false, message: 'Unauthorized' });
        const decoded = jwt.verify(token, jwtSecret);
        const db = await connectDB();
        const admin = await db.collection('admins').findOne({ _id: new ObjectId(decoded.adminId), active: true });
        if (!admin || (admin.passwordChangedAt && decoded.iat * 1000 < new Date(admin.passwordChangedAt).getTime())) {
            res.clearCookie('admin_token');
            return res.status(401).json({ success: false, message: 'Session expired. Please log in again.' });
        }
        req.adminId = admin._id;
        next();
    } catch (err) { res.status(401).json({ success: false, message: 'Invalid session' }); }
};

// ==========================================
// PUBLIC API ROUTES
// ==========================================
app.get('/api/health', async (req, res) => {
    const configOk = Boolean(uri && jwtSecret && jwtSecret.length >= 32);
    if (!configOk) return res.status(503).json({ success: false, status: 'Misconfigured', checks: { config: false, database: 'not_checked' } });
    try {
        const db = await connectDB(); await db.command({ ping: 1 });
        return res.json({ success: true, status: 'Healthy', checks: { config: true, database: 'connected' } });
    } catch (error) {
        console.error('[health] MongoDB connection failed:', error?.name || 'Error', error?.message || 'Unknown error');
        return res.status(503).json({ success: false, status: 'Degraded', checks: { config: true, database: 'disconnected' } });
    }
});

app.get('/api/services', async (req, res) => {
    try { const db = await connectDB(); const s = await db.collection('services').find({active: true}).toArray(); res.json({ success: true, data: s }); } 
    catch (e) { console.error('[api/services] MongoDB query failed:', e?.name || 'Error', e?.message || 'Unknown error'); res.status(500).json({ success: false, message: 'DB Error' }); }
});

app.get('/api/dentists', async (req, res) => {
    try { const db = await connectDB(); const d = await db.collection('dentists').find({active: true}).toArray(); res.json({ success: true, data: d }); } 
    catch (e) { console.error('[api/dentists] MongoDB query failed:', e?.name || 'Error', e?.message || 'Unknown error'); res.status(500).json({ success: false, message: 'DB Error' }); }
});

// Public clinic information and FAQ chatbot
app.get('/api/settings', async (req, res) => {
  try { const db = await connectDB(); const data = await db.collection('clinicSettings').findOne({ _id: 'main' });
    res.json({ success: true, data: data || { clinicName: 'SmileCraft Dental Studio', logoUrl: '', about: 'Compassionate, modern dental care for the whole family.', address: 'Bahria Town Phase 8, Rawalpindi, Pakistan', phone: '', email: '', hours: 'Monday-Saturday, 9:00 AM-8:00 PM' } });
  } catch (e) { res.status(500).json({ success: false, message: 'Clinic information unavailable.' }); }
});
app.post('/api/chat', async (req, res) => {
  try {
    const message = typeof req.body?.message === 'string' ? req.body.message.trim().slice(0, 500).toLowerCase() : '';
    if (!message) return res.status(400).json({ success: false, message: 'Please enter a message.' });
    const db = await connectDB();
    const [settings, services, dentists] = await Promise.all([db.collection('clinicSettings').findOne({ _id: 'main' }), db.collection('services').find({ active: true }).toArray(), db.collection('dentists').find({ active: true }).toArray()]);
    let reply = 'I can help with clinic hours, location, services, specialists, and appointments. What would you like to know?';
    if (/\b(hello|hi|hey|assalam|salam)\b/.test(message)) reply = 'Hello! Welcome to ' + (settings?.clinicName || 'SmileCraft Dental Studio') + '. How can I help today?';
    else if (/hour|open|close|timing/.test(message)) reply = 'Clinic hours: ' + (settings?.hours || 'Monday-Saturday, 9:00 AM-8:00 PM') + '. Please confirm holiday hours with the clinic.';
    else if (/address|location|where/.test(message)) reply = 'Our clinic is located at ' + (settings?.address || 'Bahria Town Phase 8, Rawalpindi, Pakistan') + '.';
    else if (/phone|call|contact|email/.test(message)) reply = 'Contact us' + (settings?.phone ? ' at ' + settings.phone : '') + (settings?.email ? ' or email ' + settings.email : '') + (settings?.address ? '. Address: ' + settings.address : '.');
    else if (/service|price|cost|fee|premium|treatment/.test(message)) reply = services.length ? 'Our available services: ' + services.map(x => x.name + ' (PKR ' + Number(x.price || 0).toLocaleString('en-PK') + ')').join('; ') + '. Please consult a dentist about treatment suitability.' : 'Please contact the clinic for current service information.';
    else if (/specialist|dentist|doctor/.test(message)) reply = dentists.length ? 'Our specialists: ' + dentists.map(x => x.name + (x.specialty ? ' - ' + x.specialty : '')).join('; ') + '.' : 'Please contact the clinic for specialist information.';
    else if (/book|appointment|schedule/.test(message)) reply = 'Use the Book Appointment button on this website to request an appointment. It is not confirmed until the clinic confirms it.';
    else if (/pain|diagnos|medicine|medication|emergency|bleed|swollen|swelling|swell/.test(message)) reply = 'I cannot diagnose symptoms or recommend medicines. Contact a qualified dentist. For severe swelling, uncontrolled bleeding, or difficulty breathing or swallowing, seek urgent medical care.';
    res.json({ success: true, reply });
  } catch (e) { res.status(500).json({ success: false, message: 'Chat is temporarily unavailable.' }); }
});

// Protected content management APIs

app.post('/api/admin/upload-image', requireAdmin, async (req, res) => {
  try {
    const b=req.body||{}, data=String(b.dataUrl||'');
    const match=data.match(/^data:(image\/(?:jpeg|png|webp|gif));base64,([A-Za-z0-9+/=]+)$/);
    if(!match)return res.status(400).json({success:false,message:'Choose a JPG, PNG, WEBP or GIF image.'});
    if(data.length>5*1024*1024)return res.status(413).json({success:false,message:'Image is too large. Please choose an image under 3.5 MB.'});
    const db=await connectDB();
    const image={dataUrl:data,mimeType:match[1],updatedAt:new Date()};
    const r=await db.collection('clinicImages').insertOne(image);
    res.json({success:true,url:'/api/images/'+r.insertedId.toString()});
  } catch(e) { res.status(500).json({success:false,message:'Could not upload image.'}); }
});
app.get('/api/images/:id', async (req,res) => {
  try {
    if(!ObjectId.isValid(req.params.id))return res.status(404).end();
    const db=await connectDB(), image=await db.collection('clinicImages').findOne({_id:new ObjectId(req.params.id)});
    if(!image)return res.status(404).end();
    const match=String(image.dataUrl||'').match(/^data:(image\/(?:jpeg|png|webp|gif));base64,([A-Za-z0-9+/=]+)$/);
    if(!match)return res.status(404).end();
    res.set('Content-Type',match[1]);res.set('Cache-Control','public, max-age=31536000, immutable');
    res.send(Buffer.from(match[2],'base64'));
  } catch(e) { res.status(500).end(); }
});
app.get('/api/admin/dentists', requireAdmin, async (req, res) => { try { const db = await connectDB(); res.json({ success: true, data: await db.collection('dentists').find().sort({ name: 1 }).toArray() }); } catch(e) { res.status(500).json({ success: false, message: 'Could not load specialists.' }); } });
app.post('/api/admin/dentists', requireAdmin, async (req, res) => { try { const b=req.body||{}; if(!String(b.name||'').trim()||!String(b.specialty||'').trim()) return res.status(400).json({success:false,message:'Name and specialty are required.'}); const d={name:String(b.name).trim().slice(0,120),specialty:String(b.specialty).trim().slice(0,120),qualifications:String(b.qualifications||'').slice(0,300),experience:String(b.experience||'').slice(0,100),description:String(b.description||'').slice(0,1200),imageUrl:String(b.imageUrl||'').slice(0,2000),active:b.active!==false,createdAt:new Date(),updatedAt:new Date()}; const db=await connectDB(); const r=await db.collection('dentists').insertOne(d); res.json({success:true,data:{...d,_id:r.insertedId}}); } catch(e) { res.status(500).json({success:false,message:'Could not save specialist.'}); } });
app.put('/api/admin/dentists/:id', requireAdmin, async (req, res) => { try { if(!ObjectId.isValid(req.params.id)) return res.status(400).json({success:false,message:'Invalid ID.'}); const keys=['name','specialty','qualifications','experience','description','imageUrl','active']; const changes={updatedAt:new Date()}; for(const k of keys) if(req.body?.[k]!==undefined) changes[k]=k==='active'?Boolean(req.body[k]):String(req.body[k]).trim().slice(0,k==='description'?1200:k==='imageUrl'?2000:300); const db=await connectDB(); const r=await db.collection('dentists').updateOne({_id:new ObjectId(req.params.id)},{$set:changes}); if(!r.matchedCount)return res.status(404).json({success:false,message:'Specialist not found.'}); res.json({success:true}); } catch(e) { res.status(500).json({success:false,message:'Could not update specialist.'}); } });
app.delete('/api/admin/dentists/:id', requireAdmin, async (req, res) => { try { if(!ObjectId.isValid(req.params.id))return res.status(400).json({success:false}); const db=await connectDB(); const r=await db.collection('dentists').deleteOne({_id:new ObjectId(req.params.id)}); res.json({success:r.deletedCount===1}); } catch(e) { res.status(500).json({success:false}); } });
app.get('/api/admin/services', requireAdmin, async (req, res) => { try { const db=await connectDB(); res.json({success:true,data:await db.collection('services').find().sort({name:1}).toArray()}); } catch(e) { res.status(500).json({success:false,message:'Could not load services.'}); } });
app.post('/api/admin/services', requireAdmin, async (req, res) => { try { const b=req.body||{}; if(!String(b.name||'').trim()||!Number.isFinite(Number(b.price))||Number(b.price)<0||!Number.isFinite(Number(b.duration))||Number(b.duration)<1)return res.status(400).json({success:false,message:'Name, price and duration are required.'}); const x={name:String(b.name).trim().slice(0,120),description:String(b.description||'').slice(0,1200),price:Number(b.price),duration:Number(b.duration),imageUrl:String(b.imageUrl||'').slice(0,2000),active:b.active!==false,createdAt:new Date(),updatedAt:new Date()}; const db=await connectDB(); const r=await db.collection('services').insertOne(x); res.json({success:true,data:{...x,_id:r.insertedId}}); } catch(e) { res.status(500).json({success:false,message:'Could not save service.'}); } });
app.put('/api/admin/services/:id', requireAdmin, async (req, res) => { try { if(!ObjectId.isValid(req.params.id))return res.status(400).json({success:false,message:'Invalid ID.'}); const keys=['name','description','price','duration','imageUrl','active']; const changes={updatedAt:new Date()}; for(const k of keys)if(req.body?.[k]!==undefined)changes[k]=k==='price'||k==='duration'?Number(req.body[k]):k==='active'?Boolean(req.body[k]):String(req.body[k]).trim().slice(0,k==='description'?1200:k==='imageUrl'?2000:300); if(changes.price!==undefined&&(!Number.isFinite(changes.price)||changes.price<0))return res.status(400).json({success:false,message:'Invalid price.'}); if(changes.duration!==undefined&&(!Number.isFinite(changes.duration)||changes.duration<1))return res.status(400).json({success:false,message:'Invalid duration.'}); const db=await connectDB(); const r=await db.collection('services').updateOne({_id:new ObjectId(req.params.id)},{$set:changes}); if(!r.matchedCount)return res.status(404).json({success:false,message:'Service not found.'}); res.json({success:true}); } catch(e) { res.status(500).json({success:false,message:'Could not update service.'}); } });
app.delete('/api/admin/services/:id', requireAdmin, async (req, res) => { try { if(!ObjectId.isValid(req.params.id))return res.status(400).json({success:false}); const db=await connectDB(); const r=await db.collection('services').deleteOne({_id:new ObjectId(req.params.id)}); res.json({success:r.deletedCount===1}); } catch(e) { res.status(500).json({success:false}); } });
app.get('/api/admin/settings', requireAdmin, async (req, res) => { try { const db=await connectDB(); res.json({success:true,data:await db.collection('clinicSettings').findOne({_id:'main'})||{clinicName:'SmileCraft Dental Studio',logoUrl:'',about:'',address:'',phone:'',email:'',hours:''}}); } catch(e) { res.status(500).json({success:false,message:'Could not load settings.'}); } });
app.put('/api/admin/settings', requireAdmin, async (req, res) => { try { const keys=['clinicName','logoUrl','about','address','phone','email','hours']; const doc={_id:'main',updatedAt:new Date()}; for(const k of keys)if(req.body?.[k]!==undefined)doc[k]=String(req.body[k]).trim().slice(0,k==='about'?3000:k==='logoUrl'?2000:500); if(req.body?.clinicName!==undefined&&!doc.clinicName)return res.status(400).json({success:false,message:'Clinic name is required.'}); const db=await connectDB(); await db.collection('clinicSettings').updateOne({_id:'main'},{$set:doc},{upsert:true}); res.json({success:true}); } catch(e) { res.status(500).json({success:false,message:'Could not save settings.'}); } });

// Calculate availability
app.get('/api/availability', async (req, res) => {
    try {
        const { date, dentistId } = req.query;
        if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date || '')) || !ObjectId.isValid(String(dentistId || ''))) return res.status(400).json({ success: false, message: 'A valid date and dentist are required.' });
        const parsedDate = new Date(`${date}T00:00:00Z`);
        if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) return res.status(400).json({ success: false, message: 'Invalid appointment date.' });
        const db = await connectDB();
        
        // Clinic hours: 9 AM to 8 PM
        const slots = [];
        for(let hour = 9; hour < 20; hour++) {
            slots.push(`${hour.toString().padStart(2, '0')}:00`);
            slots.push(`${hour.toString().padStart(2, '0')}:30`);
        }
        
        const startOfDay = new Date(`${date}T00:00:00Z`);
        const endOfDay = new Date(`${date}T23:59:59Z`);
        
        const booked = await db.collection('appointments').find({
            dentistId: new ObjectId(dentistId),
            status: { $in: ['pending', 'confirmed'] },
            startTime: { $gte: startOfDay,$lte: endOfDay }
        }).toArray();
        
        const bookedTimes = booked.map(b => {
            const d = new Date(b.startTime);
            return `${d.getUTCHours().toString().padStart(2, '0')}:${d.getUTCMinutes().toString().padStart(2, '0')}`;
        });
        
        const available = slots.filter(s => !bookedTimes.includes(s));
        res.json({ success: true, data: available });
    } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

// Book Appointment
app.post('/api/appointments', async (req, res) => {
    try {
        const { patientName, email, phone, serviceId, dentistId, date, time } = req.body || {};
        const cleanName = typeof patientName === 'string' ? patientName.trim() : '';
        const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
        const cleanPhone = typeof phone === 'string' ? phone.trim() : '';
        if (cleanName.length < 2 || cleanName.length > 120 || !/^\S+@\S+\.\S+$/.test(cleanEmail) || cleanPhone.length < 7 || cleanPhone.length > 24 || !ObjectId.isValid(String(serviceId || '')) || !ObjectId.isValid(String(dentistId || '')) || !/^\d{4}-\d{2}-\d{2}$/.test(String(date || '')) || !/^(?:09|1[0-9]):(?:00|30)$/.test(String(time || ''))) return res.status(400).json({ success: false, message: 'Please provide valid patient, service, dentist, date and time details.' });
        const parsedDate = new Date(`${date}T00:00:00Z`);
        const startDateTime = new Date(`${date}T${time}:00Z`);
        if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date || Number.isNaN(startDateTime.getTime()) || startDateTime <= new Date()) return res.status(400).json({ success: false, message: 'Please choose a valid future appointment date and time.' });
        
        const db = await connectDB();

        // Concurrency Check
        const overlapping = await db.collection('appointments').findOne({
            dentistId: new ObjectId(dentistId),
            status: { $in: ['pending', 'confirmed'] },
            startTime: startDateTime
        });
        
        if (overlapping) return res.status(409).json({ success: false, message: 'Slot already booked. Please choose another.' });
        
        const service = await db.collection('services').findOne({ _id: new ObjectId(serviceId), active: true });
        const dentist = await db.collection('dentists').findOne({ _id: new ObjectId(dentistId), active: true });
        if (!service || !dentist) return res.status(400).json({ success: false, message: 'Selected service or dentist is unavailable.' });
        
        // Register/Find Patient
        let patient = await db.collection('patients').findOne({ phone: cleanPhone });
        if (!patient) {
            const pRes = await db.collection('patients').insertOne({ name: cleanName, email: cleanEmail, phone: cleanPhone, createdAt: new Date() });
            patient = { _id: pRes.insertedId };
        }
        
        const ref = 'BK-' + Math.random().toString(36).substring(2, 8).toUpperCase();
        
        const appt = {
            reference: ref, patientId: patient._id, patientName: cleanName, patientEmail: cleanEmail, patientPhone: cleanPhone,
            serviceId: service._id, serviceName: service.name, priceSnapshot: service.price,
            dentistId: dentist._id, dentistName: dentist.name,
            startTime: startDateTime,
            status: 'pending', createdAt: new Date()
        };
        
        await db.collection('appointments').insertOne(appt);
        res.json({ success: true, message: 'Appointment request received. Pending clinic confirmation.', data: { reference: ref } });
    } catch (e) { res.status(500).json({ success: false, message: 'Server error' }); }
});

app.post('/api/contact', async (req, res) => {
    try {
        const b = req.body || {};
        const name = typeof b.name === 'string' ? b.name.trim() : '';
        const email = typeof b.email === 'string' ? b.email.trim().toLowerCase() : '';
        const phone = typeof b.phone === 'string' ? b.phone.trim() : '';
        const message = typeof b.message === 'string' ? b.message.trim() : '';
        if (name.length < 2 || name.length > 120 || !/^\S+@\S+\.\S+$/.test(email) || phone.length < 7 || phone.length > 24 || message.length < 5 || message.length > 1500) {
            return res.status(400).json({ success: false, message: 'Please provide valid name, email, phone, and message details.' });
        }
        const db = await connectDB();
        await db.collection('contactMessages').insertOne({ name, email, phone, message, createdAt: new Date(), status: 'unread' });
        res.json({ success: true, message: 'Message received.' });
    } catch (e) { res.status(500).json({ success: false, message: 'Could not save message.' }); }
});

// ==========================================
// ADMIN API ROUTES
// ==========================================
app.post('/api/admin/login', async (req, res) => {
    try {
        const { email, password } = req.body || {};
        if (!jwtSecret || jwtSecret.length < 32) return res.status(503).json({ success: false, message: 'Session security is not configured.' });
        if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) return res.status(400).json({ success: false, message: 'Email and password are required.' });
        const cleanEmail = email.trim().toLowerCase();
        const db = await connectDB();
        const admin = await db.collection('admins').findOne({ email: cleanEmail, active: true });
        if (!admin || !(await bcrypt.compare(password, admin.password))) return res.status(401).json({ success: false, message: 'Invalid credentials' });
        
        const token = jwt.sign({ adminId: admin._id }, jwtSecret, { expiresIn: '8h' });
        res.cookie('admin_token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict' });
        res.json({ success: true });
    } catch (e) { res.status(500).json({ success: false, message: 'Server error' }); }
});

app.post('/api/admin/password', requireAdmin, async (req, res) => {
    try {
        const { currentPassword, newPassword, confirmPassword } = req.body || {};
        if (typeof currentPassword !== 'string' || !currentPassword || typeof newPassword !== 'string' || !newPassword) {
            return res.status(400).json({ success: false, message: 'Enter your current password and a new password.' });
        }
        if (newPassword.length < 12 || newPassword.length > 128) {
            return res.status(400).json({ success: false, message: 'New password must be between 12 and 128 characters.' });
        }
        if (newPassword !== confirmPassword) return res.status(400).json({ success: false, message: 'New password and confirmation do not match.' });
        if (currentPassword === newPassword) return res.status(400).json({ success: false, message: 'Choose a password different from your current password.' });
        const db = await connectDB();
        const admin = await db.collection('admins').findOne({ _id: new ObjectId(req.adminId), active: true });
        if (!admin || !(await bcrypt.compare(currentPassword, admin.password))) {
            return res.status(400).json({ success: false, message: 'Current password is incorrect.' });
        }
        const password = await bcrypt.hash(newPassword, 12);
        await db.collection('admins').updateOne({ _id: admin._id }, { $set: { password, passwordChangedAt: new Date(), updatedAt: new Date() } });
        res.clearCookie('admin_token');
        return res.json({ success: true, message: 'Password updated. Please log in with your new password.' });
    } catch (e) { res.status(500).json({ success: false, message: 'Could not update password.' }); }
});

app.post('/api/admin/logout', (req, res) => {
    res.clearCookie('admin_token'); res.json({ success: true });
});

app.get('/api/admin/me', requireAdmin, (req, res) => res.json({ success: true }));

app.get('/api/admin/dashboard', requireAdmin, async (req, res) => {
    try {
        const db = await connectDB();
        const [total, pending, confirmed, completed, cancelled, patients, totalMessages, unreadMessages, apptsForRev, recentAppointments] = await Promise.all([
            db.collection('appointments').countDocuments(),
            db.collection('appointments').countDocuments({ status: 'pending' }),
            db.collection('appointments').countDocuments({ status: 'confirmed' }),
            db.collection('appointments').countDocuments({ status: 'completed' }),
            db.collection('appointments').countDocuments({ status: 'cancelled' }),
            db.collection('patients').countDocuments(),
            db.collection('contactMessages').countDocuments(),
            db.collection('contactMessages').countDocuments({ status: 'unread' }),
            db.collection('appointments').find({}, { projection: { priceSnapshot: 1, status: 1 } }).toArray(),
            db.collection('appointments').find().sort({ createdAt: -1 }).limit(6).toArray()
        ]);
        let confirmedRevenue = 0;
        let pendingRevenue = 0;
        for (const a of apptsForRev) {
            const p = Number(a.priceSnapshot || 0);
            if (!Number.isFinite(p)) continue;
            if (a.status === 'confirmed' || a.status === 'completed') confirmedRevenue += p;
            else if (a.status === 'pending') pendingRevenue += p;
        }
        res.json({
            success: true,
            data: {
                totalAppointments: total,
                pending,
                confirmed,
                completed,
                cancelled,
                totalPatients: patients,
                totalMessages,
                unreadMessages,
                confirmedRevenue,
                pendingRevenue,
                recentAppointments
            }
        });
    } catch (e) { res.status(500).json({ success: false }); }
});

app.get('/api/admin/appointments', requireAdmin, async (req, res) => {
    try {
        const db = await connectDB();
        const appts = await db.collection('appointments').find().sort({ startTime: -1 }).limit(200).toArray();
        res.json({ success: true, data: appts });
    } catch (e) { res.status(500).json({ success: false }); }
});

app.patch('/api/admin/appointments/:id/status', requireAdmin, async (req, res) => {
    try {
        const allowedStatuses = ['pending', 'confirmed', 'completed', 'cancelled'];
        if (!ObjectId.isValid(req.params.id) || !allowedStatuses.includes(req.body?.status)) return res.status(400).json({ success: false, message: 'Invalid appointment ID or status.' });
        const db = await connectDB();
        const result = await db.collection('appointments').updateOne({ _id: new ObjectId(req.params.id) }, { $set: { status: req.body.status, updatedAt: new Date() } });
        if (!result.matchedCount) return res.status(404).json({ success: false, message: 'Appointment not found.' });
        res.json({ success: true });
    } catch (e) { res.status(500).json({ success: false }); }
});

app.delete('/api/admin/appointments/:id', requireAdmin, async (req, res) => {
    try {
        if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid appointment ID.' });
        const db = await connectDB();
        const r = await db.collection('appointments').deleteOne({ _id: new ObjectId(req.params.id) });
        res.json({ success: r.deletedCount === 1 });
    } catch (e) { res.status(500).json({ success: false, message: 'Could not delete appointment.' }); }
});

app.get('/api/admin/patients', requireAdmin, async (req, res) => {
    try { const db = await connectDB(); const p = await db.collection('patients').find().sort({createdAt: -1}).limit(200).toArray(); res.json({ success: true, data: p }); } catch(e) { res.status(500).json({success:false}); }
});

app.patch('/api/admin/patients/:id', requireAdmin, async (req, res) => {
    try {
        if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid patient ID.' });
        const b = req.body || {};
        const allowedStages = ['lead', 'active', 'vip', 'inactive'];
        const updates = { updatedAt: new Date() };
        if (b.stage !== undefined) {
            if (!allowedStages.includes(b.stage)) return res.status(400).json({ success: false, message: 'Invalid CRM stage.' });
            updates.stage = b.stage;
        }
        if (b.followUpDate !== undefined) updates.followUpDate = String(b.followUpDate || '').trim().slice(0, 20);
        if (b.notes !== undefined) updates.notes = String(b.notes || '').trim().slice(0, 1200);
        const db = await connectDB();
        const r = await db.collection('patients').updateOne({ _id: new ObjectId(req.params.id) }, { $set: updates });
        if (!r.matchedCount) return res.status(404).json({ success: false, message: 'Patient not found.' });
        res.json({ success: true });
    } catch (e) { res.status(500).json({ success: false, message: 'Could not update patient CRM record.' }); }
});

app.get('/api/admin/messages', requireAdmin, async (req, res) => {
    try {
        const db = await connectDB();
        const list = await db.collection('contactMessages').find().sort({ createdAt: -1 }).limit(150).toArray();
        res.json({ success: true, data: list });
    } catch (e) { res.status(500).json({ success: false, message: 'Could not load inquiries.' }); }
});

app.patch('/api/admin/messages/:id', requireAdmin, async (req, res) => {
    try {
        if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid inquiry ID.' });
        const b = req.body || {};
        const allowed = ['unread', 'contacted', 'resolved'];
        const updates = { updatedAt: new Date() };
        if (b.status !== undefined) {
            if (!allowed.includes(b.status)) return res.status(400).json({ success: false, message: 'Invalid status.' });
            updates.status = b.status;
        }
        if (b.notes !== undefined) updates.notes = String(b.notes || '').trim().slice(0, 1000);
        const db = await connectDB();
        const r = await db.collection('contactMessages').updateOne({ _id: new ObjectId(req.params.id) }, { $set: updates });
        if (!r.matchedCount) return res.status(404).json({ success: false, message: 'Inquiry not found.' });
        res.json({ success: true });
    } catch (e) { res.status(500).json({ success: false, message: 'Could not update inquiry.' }); }
});

app.delete('/api/admin/messages/:id', requireAdmin, async (req, res) => {
    try {
        if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid inquiry ID.' });
        const db = await connectDB();
        const r = await db.collection('contactMessages').deleteOne({ _id: new ObjectId(req.params.id) });
        res.json({ success: r.deletedCount === 1 });
    } catch (e) { res.status(500).json({ success: false, message: 'Could not delete inquiry.' }); }
});

// ==========================================
// STATIC CURATED STUDIO ASSETS
// ==========================================
const ASSETS_DIR = path.join(__dirname, '..', 'assets');
const ALLOWED_ASSETS = new Map([
    ['service_consultation.jpg', 'image/jpeg'],
    ['service_whitening.jpg', 'image/jpeg'],
    ['service_root_canal.jpg', 'image/jpeg'],
    ['smile_showcase.jpg', 'image/jpeg'],
    ['dentist_asim.jpg', 'image/jpeg'],
    ['dentist_hamza.jpg', 'image/jpeg'],
    ['dentist_senior.jpg', 'image/jpeg'],
    ['dentist_ali.jpg', 'image/jpeg'],
    ['cinema_01_spotlight.jpg', 'image/jpeg'],
    ['cinema_02_aligner.jpg', 'image/jpeg'],
    ['cinema_03_radiance.jpg', 'image/jpeg'],
    ['cinema_04_sanctuary.jpg', 'image/jpeg'],
    ['hero-dental-ritual.mp4', 'video/mp4']
]);
app.get('/assets/:file', (req, res) => {
    const file = String(req.params.file || '');
    const mime = ALLOWED_ASSETS.get(file);
    if (!mime) return res.status(404).end();
    const filePath = path.join(ASSETS_DIR, file);
    if (!fs.existsSync(filePath)) return res.status(404).end();
    res.set('Content-Type', mime);
    res.set('Cache-Control', 'public, max-age=31536000, immutable');
    res.sendFile(filePath);
});

// ==========================================
// FRONTEND SERVING
// ==========================================
app.get('/admin', (req, res) => res.send(adminHTML));

app.get('/', (req, res) => res.send(frontendHTML));

// Vercel Serverless Export / Local Fallback
if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => console.log(`SmileCraft Server running on port ${PORT}`));
}
module.exports = app;
