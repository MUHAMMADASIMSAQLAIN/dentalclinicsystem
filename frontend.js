module.exports = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SmileCraft Dental Studio | Modern 3D Dental Care &amp; Online Booking</title>
    <meta name="description" content="Modern family and cosmetic dental clinic with 24/7 online appointment booking, specialist directory, and instant AI patient assistant.">
    <script src="https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js" defer></script>
    <script src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js" defer></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
    <style>
        :root {
            --primary: #6D5DF6;
            --primary-dark: #4F3FE0;
            --sky: #38BDF8;
            --mint: #10B981;
            --mint-soft: #D1FAE5;
            --peach: #FFB58A;
            --coral: #F43F5E;
            --bg: #F6F7FC;
            --bg-warm: #FFFBF5;
            --surface: #FFFFFF;
            --ink: #0F172A;
            --ink-soft: #475569;
            --border: rgba(15, 23, 42, 0.08);
            --shadow-lg: 0 24px 60px rgba(30, 27, 75, 0.12), 0 8px 20px rgba(30, 27, 75, 0.06);
            --shadow-md: 0 12px 30px rgba(30, 27, 75, 0.08), 0 3px 8px rgba(30, 27, 75, 0.04);
            --radius-xl: 28px;
            --radius-lg: 20px;
            --radius-md: 14px;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            background: var(--bg);
            color: var(--ink);
            overflow-x: hidden;
            line-height: 1.55;
            -webkit-font-smoothing: antialiased;
        }
        h1, h2, h3, h4 { font-family: 'Plus Jakarta Sans', sans-serif; color: var(--ink); letter-spacing: -0.02em; }
        img { max-width: 100%; display: block; }
        a { color: inherit; }

        /* Ambient backdrop blobs */
        .ambient {
            position: fixed;
            inset: 0;
            pointer-events: none;
            z-index: 0;
            overflow: hidden;
        }
        .blob {
            position: absolute;
            border-radius: 50%;
            filter: blur(80px);
            opacity: 0.35;
            animation: drift 14s ease-in-out infinite alternate;
        }
        .blob.b1 { width: 480px; height: 480px; background: #A5B4FC; top: -120px; right: -100px; }
        .blob.b2 { width: 380px; height: 380px; background: #7DD3FC; top: 380px; left: -120px; animation-delay: -5s; }
        .blob.b3 { width: 340px; height: 340px; background: #6EE7B7; bottom: 8%; right: 8%; opacity: 0.22; animation-delay: -9s; }
        @keyframes drift {
            from { transform: translate(0, 0) scale(1); }
            to { transform: translate(35px, -25px) scale(1.06); }
        }

        /* Navigation */
        nav {
            position: sticky;
            top: 0;
            z-index: 200;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 14px 5%;
            background: rgba(255, 255, 255, 0.78);
            backdrop-filter: blur(18px);
            -webkit-backdrop-filter: blur(18px);
            border-bottom: 1px solid var(--border);
        }
        .logo {
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 1.15rem;
            font-weight: 800;
            color: var(--ink);
            display: flex;
            align-items: center;
            gap: 10px;
            text-decoration: none;
            white-space: nowrap;
            flex-shrink: 0;
        }
        .logo-badge {
            width: 38px;
            height: 38px;
            border-radius: 12px;
            background: linear-gradient(135deg, var(--primary) 0%, var(--sky) 100%);
            display: grid;
            place-items: center;
            color: #fff;
            box-shadow: 0 8px 18px rgba(109, 93, 246, 0.32);
            flex-shrink: 0;
        }
        .nav-links { display: flex; gap: 22px; align-items: center; }
        .nav-links a {
            text-decoration: none;
            color: var(--ink-soft);
            font-weight: 500;
            font-size: 0.92rem;
            white-space: nowrap;
            transition: color 0.2s;
        }
        .nav-links a:hover { color: var(--primary); }
        .nav-actions { display: flex; gap: 10px; align-items: center; }
        .menu-toggle {
            display: none;
            background: #fff;
            border: 1px solid var(--border);
            border-radius: 12px;
            padding: 8px;
            cursor: pointer;
            color: var(--ink);
        }
        .mobile-menu {
            display: none;
            position: fixed;
            top: 67px;
            left: 0;
            right: 0;
            background: rgba(255,255,255,0.97);
            backdrop-filter: blur(16px);
            border-bottom: 1px solid var(--border);
            padding: 16px 5% 20px;
            z-index: 199;
            flex-direction: column;
            gap: 12px;
            box-shadow: var(--shadow-md);
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu a { text-decoration: none; font-weight: 600; color: var(--ink); padding: 8px 4px; border-bottom: 1px solid #f1f5f9; }

        /* Buttons */
        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            border: none;
            border-radius: 999px;
            padding: 13px 24px;
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-weight: 700;
            font-size: 0.94rem;
            cursor: pointer;
            text-decoration: none;
            transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
        }
        .btn-primary {
            background: linear-gradient(135deg, var(--primary) 0%, #5B8DEF 100%);
            color: #fff;
            box-shadow: 0 10px 26px rgba(109, 93, 246, 0.34), inset 0 1px 0 rgba(255,255,255,0.3);
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 14px 32px rgba(109, 93, 246, 0.42); }
        .btn-primary:active { transform: scale(0.98); }
        .btn-secondary {
            background: rgba(255,255,255,0.88);
            color: var(--ink);
            border: 1px solid rgba(15,23,42,0.12);
            box-shadow: 0 6px 18px rgba(15,23,42,0.05);
        }
        .btn-secondary:hover { transform: translateY(-2px); border-color: var(--primary); color: var(--primary); }
        .btn-sm { padding: 10px 18px; font-size: 0.87rem; }

        /* Cards & 3D tilt */
        .card-3d {
            background: rgba(255,255,255,0.92);
            border: 1px solid rgba(255,255,255,0.9);
            border-radius: var(--radius-xl);
            padding: 28px;
            box-shadow: var(--shadow-md);
            transition: transform 0.25s ease, box-shadow 0.25s ease;
            transform-style: preserve-3d;
            will-change: transform;
        }
        .card-3d:hover {
            box-shadow: var(--shadow-lg);
        }
        .reveal {
            opacity: 0;
            transform: translateY(16px);
            transition: opacity 0.35s ease, transform 0.35s ease;
        }
        .reveal.visible { opacity: 1; transform: translateY(0); }

        /* Hero Section */
        .hero {
            position: relative;
            z-index: 1;
            max-width: 1280px;
            margin: 0 auto;
            padding: 36px 5% 44px;
            display: grid;
            grid-template-columns: 1.05fr 0.95fr;
            gap: 36px;
            align-items: center;
            min-height: 78vh;
        }
        .hero-pill {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 7px 14px;
            border-radius: 999px;
            background: rgba(109, 93, 246, 0.1);
            border: 1px solid rgba(109, 93, 246, 0.22);
            color: var(--primary-dark);
            font-size: 0.82rem;
            font-weight: 700;
            margin-bottom: 18px;
        }
        .pulse-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: var(--mint);
            box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.6);
            animation: pulse 2s infinite;
        }
        @keyframes pulse {
            0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.6); }
            70% { box-shadow: 0 0 0 9px rgba(16, 185, 129, 0); }
            100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
        }
        .hero h1 {
            font-size: clamp(2.4rem, 4.6vw, 4rem);
            line-height: 1.06;
            margin-bottom: 18px;
            font-weight: 800;
        }
        .gradient-text {
            background: linear-gradient(135deg, var(--primary) 0%, #0EA5E9 60%, var(--mint) 100%);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }
        .hero-copy {
            font-size: 1.06rem;
            color: var(--ink-soft);
            max-width: 520px;
            margin-bottom: 26px;
        }
        .hero-cta { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 26px; }
        .hero-meta {
            display: flex;
            gap: 20px;
            flex-wrap: wrap;
            font-size: 0.86rem;
            color: var(--ink-soft);
            font-weight: 500;
        }
        .hero-meta span { display: inline-flex; align-items: center; gap: 6px; }

        /* 3D Interactive Stage */
        .stage-wrap {
            position: relative;
            height: 490px;
            border-radius: 36px;
            background: radial-gradient(circle at 30% 25%, #FFFFFF 0%, #EEF2FF 48%, #E0F2FE 100%);
            border: 1px solid rgba(255,255,255,0.95);
            box-shadow: 0 30px 70px rgba(79, 63, 224, 0.16), inset 0 2px 18px rgba(255,255,255,0.9);
            overflow: hidden;
            perspective: 1200px;
        }
        #tooth-canvas {
            width: 100%;
            height: 100%;
            display: block;
            cursor: grab;
        }
        #tooth-canvas:active { cursor: grabbing; }
        .stage-fallback {
            position: absolute;
            inset: 0;
            display: none;
            align-items: center;
            justify-content: center;
            flex-direction: column;
        }
        .css-tooth-3d {
            width: 160px;
            height: 185px;
            border-radius: 45% 45% 42% 42% / 38% 38% 62% 62%;
            background: radial-gradient(circle at 32% 28%, #FFFFFF 0%, #EEF2FF 48%, #CBD5E1 100%);
            box-shadow:
                inset -18px -22px 34px rgba(109, 93, 246, 0.18),
                inset 18px 20px 28px rgba(255,255,255,0.95),
                0 32px 55px rgba(79, 63, 224, 0.25);
            animation: float3d 5s ease-in-out infinite;
            transform: rotateY(-12deg) rotateX(8deg);
        }
        @keyframes float3d {
            0%, 100% { transform: translateY(0) rotateY(-12deg) rotateX(6deg); }
            50% { transform: translateY(-16px) rotateY(12deg) rotateX(-4deg); }
        }
        .float-chip {
            position: absolute;
            background: rgba(255,255,255,0.88);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border: 1px solid rgba(255,255,255,0.95);
            border-radius: 16px;
            padding: 10px 14px;
            box-shadow: 0 12px 28px rgba(15,23,42,0.1);
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 0.8rem;
            cursor: pointer;
            transition: transform 0.2s ease, border-color 0.2s ease;
            z-index: 4;
        }
        .float-chip:hover { transform: translateY(-3px) scale(1.03); border-color: var(--primary); }
        .float-chip strong { display: block; font-size: 0.82rem; color: var(--ink); }
        .float-chip small { color: var(--ink-soft); font-size: 0.72rem; }
        .chip-icon {
            width: 32px; height: 32px; border-radius: 10px;
            display: grid; place-items: center; color: #fff; flex-shrink: 0;
        }
        .chip-tl { top: 22px; left: 20px; }
        .chip-tr { top: 24px; right: 20px; }
        .chip-bl { bottom: 56px; left: 20px; }
        .chip-br { bottom: 56px; right: 20px; }
        .stage-hint {
            position: absolute;
            bottom: 14px;
            left: 50%;
            transform: translateX(-50%);
            font-size: 0.74rem;
            font-weight: 600;
            color: var(--ink-soft);
            background: rgba(255,255,255,0.78);
            padding: 5px 12px;
            border-radius: 999px;
            border: 1px solid var(--border);
            white-space: nowrap;
            z-index: 4;
        }

        /* Trust Strip */
        .trust-strip {
            position: relative;
            z-index: 2;
            max-width: 1180px;
            margin: 0 auto 24px;
            padding: 0 5%;
        }
        .trust-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 16px;
        }
        .trust-item {
            background: rgba(255,255,255,0.88);
            border: 1px solid var(--border);
            border-radius: 20px;
            padding: 18px 20px;
            display: flex;
            align-items: center;
            gap: 14px;
            box-shadow: 0 8px 22px rgba(15,23,42,0.04);
        }
        .trust-item strong { display: block; font-size: 1.05rem; font-family: 'Plus Jakarta Sans', sans-serif; color: var(--ink); }
        .trust-item span { font-size: 0.8rem; color: var(--ink-soft); }

        /* Sections */
        section {
            position: relative;
            z-index: 1;
            padding: 72px 5%;
        }
        .section-inner { max-width: 1200px; margin: 0 auto; }
        .section-head { text-align: center; max-width: 650px; margin: 0 auto 44px; }
        .section-tag {
            display: inline-block;
            font-size: 0.76rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: var(--primary);
            background: rgba(109, 93, 246, 0.09);
            padding: 5px 12px;
            border-radius: 999px;
            margin-bottom: 10px;
        }
        .section-title { font-size: clamp(1.85rem, 3.2vw, 2.55rem); margin-bottom: 10px; }
        .section-sub { color: var(--ink-soft); font-size: 0.98rem; }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 26px; }
        #dentists-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; }
        .dentist-card { display: flex; flex-direction: column; height: 100%; padding: 24px 20px; }
        .dentist-card .dentist-btn { margin-top: auto !important; }
        @media (max-width: 1079px) {
            #dentists-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 640px) {
            #dentists-grid { grid-template-columns: 1fr; }
        }

        /* Service Cards */
        .service-card { display: flex; flex-direction: column; }
        .service-media {
            width: 100%;
            height: 170px;
            border-radius: 18px;
            overflow: hidden;
            margin-bottom: 16px;
            background: linear-gradient(135deg, #EEF2FF, #E0F2FE);
            display: grid;
            place-items: center;
        }
        .service-media img { width: 100%; height: 100%; object-fit: cover; }
        .service-meta {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin: 14px 0 16px;
            padding-top: 12px;
            border-top: 1px solid #f1f5f9;
        }
        .price-tag { font-weight: 800; color: var(--primary-dark); font-size: 1.08rem; font-family: 'Plus Jakarta Sans', sans-serif; }
        .duration-tag {
            font-size: 0.78rem;
            font-weight: 600;
            color: var(--ink-soft);
            background: #f1f5f9;
            padding: 4px 10px;
            border-radius: 999px;
        }

        /* Specialist Cards */
        .dentist-avatar {
            width: 112px;
            height: 112px;
            border-radius: 50%;
            margin: 0 auto 14px;
            background: linear-gradient(135deg, var(--primary), var(--sky));
            display: grid;
            place-items: center;
            color: #fff;
            overflow: hidden;
            border: 4px solid #fff;
            box-shadow: 0 12px 26px rgba(109, 93, 246, 0.25);
        }
        .dentist-avatar img { width: 100%; height: 100%; object-fit: cover; object-position: center top; }
        .specialty-pill {
            display: inline-block;
            align-self: center;
            background: var(--mint-soft);
            color: #065F46;
            font-weight: 700;
            font-size: 0.76rem;
            padding: 4px 11px;
            border-radius: 999px;
            margin: 6px 0 10px;
        }

        /* Interactive Before/After Smile Showcase */
        .compare-wrap {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 36px;
            align-items: center;
        }
        .compare-box {
            position: relative;
            width: 100%;
            height: 360px;
            border-radius: 28px;
            overflow: hidden;
            box-shadow: var(--shadow-lg);
            border: 4px solid #fff;
            user-select: none;
            background: #0f172a;
        }
        .compare-img {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        .compare-before {
            filter: sepia(0.46) saturate(0.88) brightness(0.87) contrast(0.95);
            clip-path: inset(0 50% 0 0);
        }
        .compare-badge {
            position: absolute;
            top: 14px;
            padding: 5px 12px;
            border-radius: 999px;
            font-size: 0.74rem;
            font-weight: 700;
            color: #fff;
            background: rgba(15,23,42,0.72);
            backdrop-filter: blur(8px);
            z-index: 3;
        }
        .compare-badge.left { left: 14px; }
        .compare-badge.right { right: 14px; background: rgba(109,93,246,0.88); }
        .compare-line {
            position: absolute;
            top: 0;
            bottom: 0;
            left: 50%;
            width: 3px;
            background: #fff;
            box-shadow: 0 0 14px rgba(0,0,0,0.4);
            z-index: 4;
            pointer-events: none;
        }
        .compare-handle {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 42px;
            height: 42px;
            border-radius: 50%;
            background: #fff;
            color: var(--primary);
            box-shadow: 0 8px 22px rgba(0,0,0,0.28);
            display: grid;
            place-items: center;
            z-index: 5;
            pointer-events: none;
        }
        #compare-range {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            opacity: 0;
            cursor: ew-resize;
            z-index: 6;
        }

        /* 4-Step Journey */
        .journey-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 20px;
        }
        .journey-num {
            width: 34px; height: 34px; border-radius: 10px;
            background: linear-gradient(135deg, var(--primary), var(--sky));
            color: #fff; font-weight: 800; font-family: 'Plus Jakarta Sans', sans-serif;
            display: grid; place-items: center; margin-bottom: 12px; font-size: 0.9rem;
        }

        /* Contact Form & Inputs */
        .input {
            width: 100%;
            padding: 13px 15px;
            border: 1.5px solid #E2E8F0;
            border-radius: var(--radius-md);
            background: #F8FAFC;
            font-size: 0.95rem;
            font-family: inherit;
            color: var(--ink);
            outline: none;
            transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
            margin-bottom: 14px;
        }
        .input:focus {
            border-color: var(--primary);
            background: #fff;
            box-shadow: 0 0 0 4px rgba(109, 93, 246, 0.12);
        }
        .contact-layout {
            display: grid;
            grid-template-columns: 0.95fr 1.05fr;
            gap: 26px;
        }
        .info-row {
            display: flex;
            gap: 14px;
            align-items: flex-start;
            margin-bottom: 18px;
        }
        .info-icon {
            width: 42px; height: 42px; border-radius: 13px;
            background: rgba(109,93,246,0.1);
            color: var(--primary);
            display: grid; place-items: center; flex-shrink: 0;
        }
        .form-alert {
            padding: 11px 14px;
            border-radius: 12px;
            font-size: 0.88rem;
            font-weight: 500;
            margin-bottom: 14px;
            display: none;
        }
        .form-alert.error { display: block; background: #FEF2F2; color: #B91C1C; border: 1px solid #FECACA; }
        .form-alert.success { display: block; background: #ECFDF5; color: #047857; border: 1px solid #A7F3D0; }

        /* Chat Widget */
        #clinic-chat {
            position: fixed;
            right: 20px;
            bottom: 20px;
            z-index: 900;
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            gap: 10px;
        }
        #clinic-chat-panel {
            display: none;
            width: min(370px, calc(100vw - 32px));
            background: #fff;
            border-radius: 24px;
            border: 1px solid var(--border);
            box-shadow: var(--shadow-lg);
            overflow: hidden;
        }
        .chat-head {
            background: linear-gradient(135deg, var(--primary) 0%, #4F46E5 100%);
            color: #fff;
            padding: 14px 16px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .chat-head small { display: block; font-size: 0.74rem; opacity: 0.85; }
        .chat-body {
            height: 270px;
            overflow-y: auto;
            padding: 12px;
            background: #F8FAFC;
            display: flex;
            flex-direction: column;
            gap: 8px;
        }
        .chat-msg {
            padding: 9px 12px;
            border-radius: 14px;
            font-size: 0.86rem;
            line-height: 1.4;
            max-width: 88%;
            white-space: pre-wrap;
            overflow-wrap: anywhere;
        }
        .chat-msg.bot { background: #fff; border: 1px solid #E2E8F0; align-self: flex-start; border-bottom-left-radius: 4px; }
        .chat-msg.user { background: var(--primary); color: #fff; align-self: flex-end; border-bottom-right-radius: 4px; }
        .quick-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            padding: 8px 12px;
            background: #fff;
            border-top: 1px solid #F1F5F9;
        }
        .qchip {
            border: 1px solid #E2E8F0;
            background: #F8FAFC;
            color: var(--ink);
            border-radius: 999px;
            padding: 5px 10px;
            font-size: 0.75rem;
            font-weight: 600;
            cursor: pointer;
            transition: 0.15s;
        }
        .qchip:hover { border-color: var(--primary); color: var(--primary); background: #EEF2FF; }
        .chat-form {
            display: flex;
            gap: 8px;
            padding: 10px 12px;
            background: #fff;
            border-top: 1px solid #F1F5F9;
        }
        .chat-form .input { margin: 0; padding: 10px 12px; font-size: 0.88rem; }

        /* Booking Modal */
        #booking-modal {
            position: fixed;
            inset: 0;
            background: rgba(15, 23, 42, 0.55);
            backdrop-filter: blur(8px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.25s ease;
            padding: 16px;
        }
        #booking-modal.active { opacity: 1; pointer-events: auto; }
        .modal-content {
            background: #fff;
            border-radius: 28px;
            padding: 32px;
            width: 100%;
            max-width: 580px;
            max-height: 92vh;
            overflow-y: auto;
            box-shadow: 0 32px 80px rgba(15,23,42,0.3);
            position: relative;
        }
        .close-modal {
            position: absolute;
            top: 18px;
            right: 18px;
            width: 36px; height: 36px;
            border-radius: 50%;
            background: #F1F5F9;
            border: none;
            cursor: pointer;
            display: grid;
            place-items: center;
            color: var(--ink);
        }
        .stepper {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 8px;
            margin: 14px 0 22px;
        }
        .step-dot {
            height: 5px;
            border-radius: 999px;
            background: #E2E8F0;
            transition: background 0.25s;
        }
        .step-dot.active { background: linear-gradient(90deg, var(--primary), var(--sky)); }
        .step { display: none; animation: stepIn 0.25s ease; }
        .step.active { display: block; }
        @keyframes stepIn { from { opacity: 0; transform: translateX(14px); } to { opacity: 1; transform: translateX(0); } }
        .radio-card {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 12px;
            padding: 14px 16px;
            border-radius: 16px;
            background: #F8FAFC;
            margin-bottom: 10px;
            cursor: pointer;
            border: 2px solid transparent;
            transition: 0.2s;
        }
        .radio-card:hover { border-color: #CBD5E1; background: #fff; }
        input[type="radio"] { display: none; }
        input[type="radio"]:checked + .radio-card {
            border-color: var(--primary);
            background: #EEF2FF;
        }
        .time-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(84px, 1fr));
            gap: 8px;
            margin-top: 10px;
        }
        .time-slot {
            text-align: center;
            padding: 10px 6px;
            background: #F8FAFC;
            border-radius: 12px;
            cursor: pointer;
            font-weight: 600;
            font-size: 0.85rem;
            border: 2px solid #E2E8F0;
            transition: 0.15s;
        }
        .time-slot:hover { border-color: var(--primary); }
        .time-slot.selected { border-color: var(--primary); background: var(--primary); color: #fff; }
        .modal-actions { display: flex; gap: 10px; justify-content: flex-end; margin-top: 18px; }
        .summary-pill {
            background: #F8FAFC;
            border: 1px solid #E2E8F0;
            border-radius: 14px;
            padding: 12px 14px;
            font-size: 0.85rem;
            color: var(--ink-soft);
            margin-bottom: 16px;
        }
        .summary-pill strong { color: var(--ink); }

        /* Footer */
        footer {
            position: relative;
            z-index: 1;
            background: linear-gradient(155deg, #0F172A 0%, #1E1B4B 100%);
            color: #E2E8F0;
            padding: 56px 5% 24px;
            border-top-left-radius: 40px;
            border-top-right-radius: 40px;
            margin-top: 32px;
        }
        .footer-inner {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 24px;
            padding-bottom: 26px;
            border-bottom: 1px solid rgba(255,255,255,0.12);
        }
        .footer-bottom {
            max-width: 1200px;
            margin: 18px auto 0;
            display: flex;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 10px;
            font-size: 0.82rem;
            color: #94A3B8;
        }

        /* Responsive */
        @media (max-width: 1080px) {
            .nav-links { gap: 14px; }
            .nav-links a { font-size: 0.86rem; }
        }
        @media (max-width: 980px) {
            .nav-links, .nav-actions .btn-primary { display: none; }
            .menu-toggle { display: grid; place-items: center; }
            .hero { grid-template-columns: 1fr; padding-top: 26px; min-height: auto; }
            .stage-wrap { height: 390px; }
            .trust-grid, .journey-grid { grid-template-columns: repeat(2, 1fr); }
            .compare-wrap, .contact-layout { grid-template-columns: 1fr; }
        }
        @media (max-width: 680px) {
            .stage-wrap { height: 340px; }
            .float-chip { padding: 7px 10px; font-size: 0.72rem; }
            .chip-icon { width: 26px; height: 26px; }
            .trust-grid, .journey-grid { grid-template-columns: 1fr; }
            .modal-content { padding: 22px; }
        }
    </style>
</head>
<body>
    <div class="ambient" aria-hidden="true">
        <div class="blob b1"></div>
        <div class="blob b2"></div>
        <div class="blob b3"></div>
    </div>

    <nav>
        <a href="#" class="logo" id="clinic-brand">
            <span class="logo-badge"><i data-lucide="sparkles" style="width:20px;height:20px;"></i></span>
            <span id="clinic-brand-name">SmileCraft Dental Studio</span>
        </a>
        <div class="nav-links">
            <a href="#services">Services</a>
            <a href="#transform">Smile Studio</a>
            <a href="#dentists">Specialists</a>
            <a href="#how">How It Works</a>
            <a href="#contact">Contact</a>
        </div>
        <div class="nav-actions">
            <button type="button" class="btn btn-primary btn-sm" onclick="openBooking()">
                <i data-lucide="calendar-check" style="width:16px;height:16px;"></i> Book Appointment
            </button>
            <button type="button" class="menu-toggle" id="menu-toggle" aria-label="Toggle menu">
                <i data-lucide="menu" style="width:20px;height:20px;"></i>
            </button>
        </div>
    </nav>
    <div class="mobile-menu" id="mobile-menu">
        <a href="#services" onclick="closeMobileMenu()">Services</a>
        <a href="#transform" onclick="closeMobileMenu()">Smile Studio</a>
        <a href="#dentists" onclick="closeMobileMenu()">Specialists</a>
        <a href="#how" onclick="closeMobileMenu()">How It Works</a>
        <a href="#contact" onclick="closeMobileMenu()">Contact</a>
        <button type="button" class="btn btn-primary" onclick="closeMobileMenu(); openBooking();">Book Appointment</button>
    </div>

    <!-- HERO WITH INTERACTIVE 3D STUDIO -->
    <header class="hero">
        <div>
            <div class="hero-pill"><span class="pulse-dot"></span> Interactive 3D Digital Dentistry &bull; 24/7 Booking</div>
            <h1>Design a <span class="gradient-text">Confident, Healthier</span> Smile.</h1>
            <p class="hero-copy">Experience pain-free family &amp; cosmetic dentistry powered by modern diagnostics, instant online appointment booking, and a 24/7 AI patient assistant.</p>
            <div class="hero-cta">
                <button type="button" class="btn btn-primary" onclick="openBooking()">
                    <i data-lucide="calendar-plus" style="width:18px;height:18px;"></i> Book Your Appointment
                </button>
                <a href="#services" class="btn btn-secondary">
                    <i data-lucide="arrow-down-right" style="width:17px;height:17px;"></i> Explore Services
                </a>
            </div>
            <div class="hero-meta">
                <span><i data-lucide="star" style="width:15px;height:15px;color:#F59E0B;"></i> 4.9/5 Patient Experience</span>
                <span><i data-lucide="shield-check" style="width:15px;height:15px;color:var(--mint);"></i> Sterilized Modern Suite</span>
                <span><i data-lucide="clock" style="width:15px;height:15px;color:var(--primary);"></i> Instant Slot Selection</span>
            </div>
        </div>

        <div class="stage-wrap" id="stage-wrap" aria-label="Interactive 3D dental tooth showcase">
            <canvas id="tooth-canvas"></canvas>
            <div class="stage-fallback" id="stage-fallback">
                <div class="css-tooth-3d"></div>
            </div>

            <button type="button" class="float-chip chip-tl" onclick="setAccent(0x6D5DF6)">
                <span class="chip-icon" style="background:linear-gradient(135deg,#6D5DF6,#8B5CF6);"><i data-lucide="sparkles" style="width:16px;height:16px;"></i></span>
                <span><strong>Whitening</strong><small>Laser brightness</small></span>
            </button>
            <button type="button" class="float-chip chip-tr" onclick="setAccent(0x0EA5E9)">
                <span class="chip-icon" style="background:linear-gradient(135deg,#0EA5E9,#38BDF8);"><i data-lucide="scan-face" style="width:16px;height:16px;"></i></span>
                <span><strong>Aligners</strong><small>3D smile design</small></span>
            </button>
            <button type="button" class="float-chip chip-bl" onclick="setAccent(0x10B981)">
                <span class="chip-icon" style="background:linear-gradient(135deg,#10B981,#34D399);"><i data-lucide="shield-check" style="width:16px;height:16px;"></i></span>
                <span><strong>Implants</strong><small>Precision care</small></span>
            </button>
            <button type="button" class="float-chip chip-br" onclick="openChat()">
                <span class="chip-icon" style="background:linear-gradient(135deg,#F43F5E,#FB7185);"><i data-lucide="bot" style="width:16px;height:16px;"></i></span>
                <span><strong>AI Assistant</strong><small>Ask 24/7</small></span>
            </button>
            <div class="stage-hint">Drag to rotate 3D model &bull; Tap treatments to shift lighting</div>
        </div>
    </header>

    <!-- TRUST STRIP -->
    <div class="trust-strip reveal">
        <div class="trust-grid">
            <div class="trust-item">
                <div class="info-icon"><i data-lucide="calendar-clock" style="width:20px;height:20px;"></i></div>
                <div><strong>24/7 Booking</strong><span>Real-time conflict-free slots</span></div>
            </div>
            <div class="trust-item">
                <div class="info-icon" style="background:rgba(16,185,129,0.12);color:var(--mint);"><i data-lucide="bot" style="width:20px;height:20px;"></i></div>
                <div><strong>AI FAQ Chat</strong><span>Instant pricing &amp; timings</span></div>
            </div>
            <div class="trust-item">
                <div class="info-icon" style="background:rgba(14,165,233,0.12);color:#0284C7;"><i data-lucide="layout-dashboard" style="width:20px;height:20px;"></i></div>
                <div><strong>Admin Portal</strong><span>Manage patients &amp; gallery</span></div>
            </div>
            <div class="trust-item">
                <div class="info-icon" style="background:rgba(245,158,11,0.14);color:#D97706;"><i data-lucide="award" style="width:20px;height:20px;"></i></div>
                <div><strong>Modern Care</strong><span>Gentle family specialists</span></div>
            </div>
        </div>
    </div>

    <!-- SERVICES -->
    <section id="services">
        <div class="section-inner">
            <div class="section-head reveal">
                <span class="section-tag">Treatments</span>
                <h2 class="section-title">Our Signature Dental Services</h2>
                <p class="section-sub">Transparent PKR pricing, clear durations, and instant online booking for every treatment.</p>
            </div>
            <div class="grid" id="services-grid">
                <div class="card-3d"><p style="color:var(--ink-soft);">Loading services...</p></div>
            </div>
        </div>
    </section>

    <!-- INTERACTIVE BEFORE / AFTER -->
    <section id="transform" style="background:linear-gradient(180deg, rgba(255,255,255,0.6), rgba(238,242,255,0.65));">
        <div class="section-inner compare-wrap reveal">
            <div>
                <span class="section-tag">Visual Smile Preview</span>
                <h2 class="section-title">See the Confidence Difference</h2>
                <p class="section-sub" style="margin-bottom:20px;">Drag the slider to compare natural tone vs. studio brightening. Our cosmetic specialists tailor every smile makeover around your comfort and facial harmony.</p>
                <ul style="list-style:none;display:flex;flex-direction:column;gap:10px;margin-bottom:24px;color:var(--ink-soft);font-size:0.93rem;">
                    <li style="display:flex;gap:10px;align-items:center;"><i data-lucide="check-circle-2" style="width:18px;height:18px;color:var(--mint);"></i> Digital treatment planning &amp; clear estimates</li>
                    <li style="display:flex;gap:10px;align-items:center;"><i data-lucide="check-circle-2" style="width:18px;height:18px;color:var(--mint);"></i> Gentle, pain-minimized procedures</li>
                    <li style="display:flex;gap:10px;align-items:center;"><i data-lucide="check-circle-2" style="width:18px;height:18px;color:var(--mint);"></i> Transparent follow-up scheduling online</li>
                </ul>
                <button type="button" class="btn btn-primary" onclick="openBooking()">Book a Smile Consultation</button>
            </div>
            <div class="compare-box">
                <img class="compare-img" src="/assets/smile_showcase.jpg" alt="Brightened smile preview">
                <img class="compare-img compare-before" id="compare-before" src="/assets/smile_showcase.jpg" alt="Before brightening tone preview">
                <span class="compare-badge left">Before Tone</span>
                <span class="compare-badge right">Studio Glow</span>
                <div class="compare-line" id="compare-line"></div>
                <div class="compare-handle" id="compare-handle"><i data-lucide="move-horizontal" style="width:18px;height:18px;"></i></div>
                <input type="range" id="compare-range" min="10" max="90" value="50" aria-label="Before and after comparison slider">
            </div>
        </div>
    </section>

    <!-- SPECIALISTS -->
    <section id="dentists">
        <div class="section-inner">
            <div class="section-head reveal">
                <span class="section-tag">Expert Team</span>
                <h2 class="section-title">Meet Our Dental Specialists</h2>
                <p class="section-sub">Experienced clinicians focused on precision, comfort, and clear communication.</p>
            </div>
            <div class="grid" id="dentists-grid">
                <div class="card-3d"><p style="color:var(--ink-soft);">Loading specialists...</p></div>
            </div>
        </div>
    </section>

    <!-- HOW IT WORKS -->
    <section id="how" style="background:rgba(255,255,255,0.72);">
        <div class="section-inner">
            <div class="section-head reveal">
                <span class="section-tag">Effortless Flow</span>
                <h2 class="section-title">How Patient Booking Works</h2>
                <p class="section-sub">Zero phone tag, zero double bookings — designed for busy clinics and patients.</p>
            </div>
            <div class="journey-grid reveal">
                <div class="card-3d"><div class="journey-num">1</div><h3>Ask Our AI Assistant</h3><p style="color:var(--ink-soft);font-size:0.9rem;margin-top:6px;">Patients get instant answers on treatments, prices, specialists, and opening hours.</p></div>
                <div class="card-3d"><div class="journey-num">2</div><h3>Pick Service &amp; Doctor</h3><p style="color:var(--ink-soft);font-size:0.9rem;margin-top:6px;">Choose the right treatment and preferred dentist with live database-synced listings.</p></div>
                <div class="card-3d"><div class="journey-num">3</div><h3>Lock a Real-Time Slot</h3><p style="color:var(--ink-soft);font-size:0.9rem;margin-top:6px;">Server-side conflict checking ensures no two patients ever book the same slot.</p></div>
                <div class="card-3d"><div class="journey-num">4</div><h3>Instant Ref &amp; Confirm</h3><p style="color:var(--ink-soft);font-size:0.9rem;margin-top:6px;">Booking appears live in the clinic Admin Dashboard with a unique reference number.</p></div>
            </div>
        </div>
    </section>

    <!-- ABOUT + CONTACT FORM -->
    <section id="about" style="padding-bottom:28px;">
        <div class="section-inner reveal">
            <div class="card-3d" style="background:linear-gradient(135deg,#EEF2FF 0%,#FFFFFF 60%,#ECFDF5 100%);text-align:center;padding:38px 30px;">
                <span class="section-tag">About Us</span>
                <h2 class="section-title" style="margin-bottom:12px;">Compassionate, Technology-First Care</h2>
                <p id="clinic-about-text" style="max-width:740px;margin:0 auto;color:var(--ink-soft);font-size:1.02rem;">Compassionate, modern dental care for the whole family.</p>
            </div>
        </div>
    </section>

    <section id="contact">
        <div class="section-inner">
            <div class="section-head reveal">
                <span class="section-tag">Get In Touch</span>
                <h2 class="section-title">Visit or Request a Callback</h2>
                <p class="section-sub">Have a question about treatments or pricing? Reach out directly or send us a quick message.</p>
            </div>
            <div class="contact-layout reveal">
                <div class="card-3d">
                    <h3 style="margin-bottom:20px;">Clinic Information</h3>
                    <div class="info-row">
                        <div class="info-icon"><i data-lucide="map-pin" style="width:20px;height:20px;"></i></div>
                        <div><strong>Address</strong><p id="clinic-address" style="color:var(--ink-soft);font-size:0.92rem;">Bahria Town Phase 8, Rawalpindi, Pakistan</p></div>
                    </div>
                    <div class="info-row">
                        <div class="info-icon"><i data-lucide="phone" style="width:20px;height:20px;"></i></div>
                        <div><strong>Call or WhatsApp</strong><p id="clinic-phone" style="color:var(--ink-soft);font-size:0.92rem;">Please contact us</p></div>
                    </div>
                    <div class="info-row">
                        <div class="info-icon"><i data-lucide="mail" style="width:20px;height:20px;"></i></div>
                        <div><strong>Email</strong><p id="clinic-email" style="color:var(--ink-soft);font-size:0.92rem;">Please contact us</p></div>
                    </div>
                    <div class="info-row" style="margin-bottom:0;">
                        <div class="info-icon"><i data-lucide="clock" style="width:20px;height:20px;"></i></div>
                        <div><strong>Opening Hours</strong><p id="clinic-hours" style="color:var(--ink-soft);font-size:0.92rem;">Monday-Saturday, 9:00 AM-8:00 PM</p></div>
                    </div>
                </div>
                <div class="card-3d">
                    <h3 style="margin-bottom:14px;">Send a Quick Message</h3>
                    <div id="contact-alert" class="form-alert"></div>
                    <form id="contact-form">
                        <input type="text" id="c-name" class="input" placeholder="Your Full Name *" minlength="2" maxlength="120" required>
                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                            <input type="email" id="c-email" class="input" placeholder="Email Address *" required>
                            <input type="tel" id="c-phone" class="input" placeholder="Phone / WhatsApp *" minlength="7" maxlength="24" required>
                        </div>
                        <textarea id="c-message" class="input" rows="3" placeholder="How can we help you? *" minlength="5" maxlength="1500" required></textarea>
                        <button type="submit" class="btn btn-primary" id="c-submit" style="width:100%;">
                            <i data-lucide="send" style="width:16px;height:16px;"></i> Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>

    <!-- AI FAQ CHATBOT -->
    <div id="clinic-chat">
        <div id="clinic-chat-panel" role="dialog" aria-label="Clinic AI Assistant">
            <div class="chat-head">
                <div><strong>SmileCraft AI Assistant</strong><small>Instant FAQ &bull; Prices &bull; Hours</small></div>
                <button type="button" id="chat-close" aria-label="Close chat" style="border:0;background:rgba(255,255,255,0.2);color:#fff;width:30px;height:30px;border-radius:50%;font-size:18px;cursor:pointer;display:grid;place-items:center;">&times;</button>
            </div>
            <div class="chat-body" id="clinic-chat-messages" role="log" aria-live="polite">
                <div class="chat-msg bot">Hi! Welcome to SmileCraft Dental Studio. Ask me about services, PKR pricing, specialists, hours, location, or bookings.</div>
            </div>
            <div class="quick-chips">
                <button type="button" class="qchip" data-q="What are your services and prices?">Prices</button>
                <button type="button" class="qchip" data-q="What are your opening hours?">Hours</button>
                <button type="button" class="qchip" data-q="Who are your specialists?">Dentists</button>
                <button type="button" class="qchip" data-q="Where is the clinic located?">Location</button>
                <button type="button" class="qchip" data-q="How do I book an appointment?">Book</button>
            </div>
            <form class="chat-form" id="clinic-chat-form">
                <input id="clinic-chat-input" aria-label="Message" class="input" maxlength="500" placeholder="Ask a question..." required>
                <button class="btn btn-primary btn-sm" type="submit" aria-label="Send message">Send</button>
            </form>
        </div>
        <button type="button" id="chat-open" class="btn btn-primary" style="box-shadow:0 12px 30px rgba(109,93,246,0.45);">
            <i data-lucide="message-circle" style="width:18px;height:18px;"></i> Chat with AI
        </button>
    </div>

    <!-- BOOKING MODAL -->
    <div id="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-modal-title">
        <div class="modal-content">
            <button type="button" class="close-modal" onclick="closeBooking()" aria-label="Close booking modal"><i data-lucide="x" style="width:18px;height:18px;"></i></button>
            <h2 id="booking-modal-title" style="color:var(--primary-dark);font-size:1.5rem;">Book Appointment</h2>
            <p id="booking-step-label" style="color:var(--ink-soft);font-size:0.86rem;">Step 1 of 4 &mdash; Choose a treatment</p>
            <div class="stepper" aria-hidden="true">
                <div class="step-dot active" id="dot1"></div>
                <div class="step-dot" id="dot2"></div>
                <div class="step-dot" id="dot3"></div>
                <div class="step-dot" id="dot4"></div>
            </div>
            <div id="booking-alert" class="form-alert"></div>

            <form id="booking-form" novalidate>
                <div class="step active" id="step1">
                    <h3 style="margin-bottom:12px;">Select Service</h3>
                    <div id="b-services"></div>
                    <div class="modal-actions">
                        <button type="button" class="btn btn-primary" onclick="nextStep(1)">Next Step</button>
                    </div>
                </div>

                <div class="step" id="step2">
                    <h3 style="margin-bottom:12px;">Select Specialist</h3>
                    <div id="b-dentists"></div>
                    <div class="modal-actions">
                        <button type="button" class="btn btn-secondary" onclick="prevStep(2)">Back</button>
                        <button type="button" class="btn btn-primary" onclick="nextStep(2)">Next Step</button>
                    </div>
                </div>

                <div class="step" id="step3">
                    <h3 style="margin-bottom:12px;">Select Date &amp; Time</h3>
                    <label for="b-date" style="font-size:0.84rem;font-weight:600;color:var(--ink-soft);">Appointment Date</label>
                    <input type="date" id="b-date" class="input" style="margin-top:6px;" onchange="fetchSlots()">
                    <div id="b-slots-status" style="font-size:0.84rem;color:var(--ink-soft);">Select a date to view available slots.</div>
                    <div class="time-grid" id="b-slots"></div>
                    <input type="hidden" id="b-time">
                    <div class="modal-actions">
                        <button type="button" class="btn btn-secondary" onclick="prevStep(3)">Back</button>
                        <button type="button" class="btn btn-primary" onclick="nextStep(3)">Next Step</button>
                    </div>
                </div>

                <div class="step" id="step4">
                    <h3 style="margin-bottom:10px;">Your Details</h3>
                    <div class="summary-pill" id="b-summary"></div>
                    <input type="text" id="b-name" class="input" placeholder="Full Name *" minlength="2" maxlength="120" required>
                    <input type="email" id="b-email" class="input" placeholder="Email Address *" required>
                    <input type="tel" id="b-phone" class="input" placeholder="Phone / WhatsApp (03xxxxxxxxx) *" minlength="7" maxlength="24" required>
                    <div class="modal-actions">
                        <button type="button" class="btn btn-secondary" onclick="prevStep(4)">Back</button>
                        <button type="submit" class="btn btn-primary" id="b-submit">Request Appointment</button>
                    </div>
                </div>

                <div class="step" id="step5" style="text-align:center;padding:24px 0 10px;">
                    <div style="width:72px;height:72px;border-radius:50%;background:var(--mint-soft);color:var(--mint);display:grid;place-items:center;margin:0 auto 16px;">
                        <i data-lucide="check-circle-2" style="width:40px;height:40px;"></i>
                    </div>
                    <h2 style="margin-bottom:8px;">Request Received!</h2>
                    <p style="color:var(--ink-soft);font-size:0.94rem;margin-bottom:16px;">The clinic will confirm your appointment shortly. Keep your reference number handy:</p>
                    <div style="display:inline-flex;align-items:center;gap:10px;background:#EEF2FF;border:1.5px dashed var(--primary);padding:10px 18px;border-radius:14px;margin-bottom:20px;">
                        <strong id="b-ref" style="font-size:1.25rem;color:var(--primary-dark);letter-spacing:0.05em;"></strong>
                        <button type="button" class="qchip" id="copy-ref-btn" onclick="copyRef()">Copy</button>
                    </div>
                    <div><button type="button" class="btn btn-primary" onclick="closeBooking()">Back to Home</button></div>
                </div>
            </form>
        </div>
    </div>

    <footer>
        <div class="footer-inner">
            <div>
                <h2 id="footer-clinic-name" style="color:#fff;margin-bottom:6px;">SmileCraft Dental Studio</h2>
                <p id="footer-clinic-address" style="color:#CBD5E1;font-size:0.9rem;">Bahria Town Phase 8, Rawalpindi, Pakistan</p>
            </div>
            <div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap;font-size:0.88rem;">
                <a href="#services" style="color:#CBD5E1;text-decoration:none;">Services</a>
                <a href="#dentists" style="color:#CBD5E1;text-decoration:none;">Specialists</a>
                <a href="#contact" style="color:#CBD5E1;text-decoration:none;">Contact</a>
                <a href="/admin" style="color:#93C5FD;text-decoration:none;font-weight:600;">Admin Portal</a>
            </div>
        </div>
        <div class="footer-bottom">
            <span>&copy; 2026 <span id="footer-copyright-name">SmileCraft Dental Studio</span>. All rights reserved.</span>
            <span>Built by Muhammad Asim Saqlain &bull; AI &amp; Full-Stack Engineer</span>
        </div>
    </footer>

    <script>
        // ---------- Utilities ----------
        const escapeHtml = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
        const safeUrl = u => {
            const s = String(u || '').trim();
            return /^(https?:\\/\\/|\\/api\\/images\\/|\\/assets\\/)/i.test(s) ? s : '';
        };
        const isLowResHotlink = u => /encrypted-tbn0|gstatic\\.com|vecteezy\\.com/i.test(String(u || ''));
        const resolveServiceImage = s => {
            const raw = safeUrl(s && s.imageUrl);
            const name = String(s && s.name || '').toLowerCase();
            if (!raw || isLowResHotlink(raw)) {
                if (/whiten|bright|polish|bleach|smile/.test(name)) return '/assets/service_whitening.jpg';
                if (/root|canal|rct|endo|implant|surg/.test(name)) return '/assets/service_root_canal.jpg';
                return '/assets/service_consultation.jpg';
            }
            return raw;
        };
        const resolveDentistImage = d => {
            const raw = safeUrl(d && d.imageUrl);
            const name = String(d && d.name || '').toLowerCase();
            if (/\\basim\\b/.test(name)) return '/assets/dentist_asim.jpg';
            if (/\\bhamza\\b/.test(name)) return '/assets/dentist_hamza.jpg';
            if (/\\bdost\\b/.test(name)) return '/assets/dentist_senior.jpg';
            if (/\\bali\\b/.test(name)) return '/assets/dentist_ali.jpg';
            if (!raw || isLowResHotlink(raw)) return '/assets/dentist_asim.jpg';
            return raw;
        };
        const getLocalToday = () => {
            const d = new Date();
            return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        };
        function showAlert(id, msg, type = 'error') {
            const el = document.getElementById(id);
            if (!el) return;
            el.className = 'form-alert ' + type;
            el.textContent = msg;
        }
        function clearAlert(id) {
            const el = document.getElementById(id);
            if (!el) return;
            el.className = 'form-alert';
            el.textContent = '';
        }

        // ---------- Mobile Nav ----------
        document.getElementById('menu-toggle').onclick = () => {
            document.getElementById('mobile-menu').classList.toggle('open');
        };
        window.closeMobileMenu = () => document.getElementById('mobile-menu').classList.remove('open');

        // ---------- Scroll Reveal & 3D Tilt ----------
        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('visible'); });
        }, { threshold: 0.01 });
        document.querySelectorAll('.reveal').forEach(el => {
            revealObserver.observe(el);
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight + 80) el.classList.add('visible');
        });

        function bindTilt(el) {
            el.addEventListener('mousemove', e => {
                if (window.innerWidth < 768 || e.target.closest('button, a, input, textarea, select')) {
                    el.style.transform = '';
                    return;
                }
                const r = el.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width - 0.5;
                const y = (e.clientY - r.top) / r.height - 0.5;
                el.style.transform = \`perspective(900px) rotateX(\${(-y * 4).toFixed(2)}deg) rotateY(\${(x * 5).toFixed(2)}deg) translateY(-3px)\`;
            });
            el.addEventListener('mouseleave', () => { el.style.transform = ''; });
        }

        // ---------- Before / After Slider ----------
        const range = document.getElementById('compare-range');
        if (range) {
            const updateCompare = val => {
                document.getElementById('compare-before').style.clipPath = \`inset(0 \${100 - val}% 0 0)\`;
                document.getElementById('compare-line').style.left = val + '%';
                document.getElementById('compare-handle').style.left = val + '%';
            };
            range.addEventListener('input', e => updateCompare(e.target.value));
        }

        // ---------- Interactive 3D Sculpted Tooth (Three.js + Graceful Fallback) ----------
        let accentLight = null;
        let ringMat = null;
        window.setAccent = (hex) => {
            if (accentLight) accentLight.color.setHex(hex);
            if (ringMat) ringMat.color.setHex(hex);
        };

        function init3DTooth() {
            const canvas = document.getElementById('tooth-canvas');
            const wrap = document.getElementById('stage-wrap');
            const fallback = document.getElementById('stage-fallback');
            if (!window.THREE || !canvas) {
                if (canvas) canvas.style.display = 'none';
                if (fallback) fallback.style.display = 'flex';
                return;
            }
            try {
                const w = wrap.clientWidth || 460;
                const h = wrap.clientHeight || 460;
                const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
                renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
                renderer.setSize(w, h, false);
                renderer.toneMapping = THREE.ACESFilmicToneMapping;
                renderer.toneMappingExposure = 1.15;

                const scene = new THREE.Scene();
                const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 100);
                camera.position.set(0, 0.1, 7.6);

                // Studio lighting
                scene.add(new THREE.AmbientLight(0xffffff, 0.72));
                const hemi = new THREE.HemisphereLight(0xffffff, 0xCBD5E1, 0.85);
                scene.add(hemi);
                const key = new THREE.DirectionalLight(0xffffff, 2.2);
                key.position.set(4.5, 6.5, 5.5);
                scene.add(key);

                accentLight = new THREE.PointLight(0x6D5DF6, 4.2, 18);
                accentLight.position.set(-3.8, 1.8, 3.2);
                scene.add(accentLight);

                const rim = new THREE.PointLight(0x38BDF8, 3.2, 18);
                rim.position.set(3.8, -1.6, -2.5);
                scene.add(rim);

                const mintFill = new THREE.PointLight(0x10B981, 1.8, 14);
                mintFill.position.set(0, -3.5, 3);
                scene.add(mintFill);

                // Porcelain enamel material
                const enamel = new THREE.MeshPhysicalMaterial({
                    color: 0xffffff,
                    metalness: 0.03,
                    roughness: 0.1,
                    clearcoat: 1.0,
                    clearcoatRoughness: 0.06,
                    reflectivity: 1.0,
                    sheen: 0.55,
                    sheenColor: new THREE.Color(0xDBEAFE),
                });

                const toothGroup = new THREE.Group();

                // Smooth organic crown via Catmull-Rom sampled LatheGeometry (zero facets!)
                const rawPts = [
                    new THREE.Vector2(0.0, 1.12),
                    new THREE.Vector2(0.32, 1.2),
                    new THREE.Vector2(0.68, 1.16),
                    new THREE.Vector2(0.95, 0.94),
                    new THREE.Vector2(1.04, 0.56),
                    new THREE.Vector2(0.94, 0.16),
                    new THREE.Vector2(0.76, -0.14),
                    new THREE.Vector2(0.0, -0.18),
                ];
                const smoothProfile = new THREE.SplineCurve(rawPts).getPoints(40);
                smoothProfile[0].x = 0;
                smoothProfile[smoothProfile.length - 1].x = 0;
                const crownGeo = new THREE.LatheGeometry(smoothProfile, 72);
                const crownPos = crownGeo.attributes.position;
                for (let i = 0; i < crownPos.count; i++) {
                    const vx = crownPos.getX(i);
                    const vy = crownPos.getY(i);
                    const vz = crownPos.getZ(i);
                    const ang = Math.atan2(vz, vx);
                    const rScale = 1 + 0.06 * Math.cos(4 * ang);
                    let nx = vx * rScale * 1.04;
                    let nz = vz * rScale * 0.94;
                    let ny = vy;
                    if (vy > 0.72) {
                        const topBlend = Math.min(1, (vy - 0.72) / 0.48);
                        const r = Math.hypot(vx, vz);
                        const lobe = Math.pow(Math.max(0, Math.cos(2 * (ang - Math.PI / 4))), 2);
                        const groove = Math.exp(-r * r * 6.0) * 0.15;
                        ny += topBlend * (0.09 * Math.sin(Math.min(1, r / 0.95) * Math.PI) * lobe - groove);
                    }
                    crownPos.setXYZ(i, nx, ny, nz);
                }
                crownGeo.computeVertexNormals();
                const crown = new THREE.Mesh(crownGeo, enamel);
                toothGroup.add(crown);

                // Smoothly tapered twin roots overlapping seamlessly into the crown (zero dark seam)
                const makeRoot = (xOff, zTilt) => {
                    const curve = new THREE.CatmullRomCurve3([
                        new THREE.Vector3(xOff * 0.8, 0.24, 0),
                        new THREE.Vector3(xOff * 1.04, -0.58, zTilt * 0.1),
                        new THREE.Vector3(xOff * 0.86, -1.28, zTilt * 0.2),
                    ]);
                    const geo = new THREE.TubeGeometry(curve, 36, 0.36, 32, false);
                    const pos = geo.attributes.position;
                    for (let i = 0; i < pos.count; i++) {
                        const vy = pos.getY(i);
                        const t = Math.max(0, Math.min(1, (0.24 - vy) / 1.52));
                        const center = curve.getPoint(t);
                        const shrink = 1 - Math.pow(t, 0.9) * 0.8;
                        pos.setXYZ(
                            i,
                            center.x + (pos.getX(i) - center.x) * shrink,
                            pos.getY(i),
                            center.z + (pos.getZ(i) - center.z) * shrink
                        );
                    }
                    geo.computeVertexNormals();
                    const root = new THREE.Mesh(geo, enamel);
                    const end = curve.getPoint(1);
                    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.072, 20, 20), enamel);
                    tip.position.copy(end);
                    toothGroup.add(tip);
                    return root;
                };
                toothGroup.add(makeRoot(-0.38, 0.25));
                toothGroup.add(makeRoot(0.38, -0.15));
                toothGroup.scale.setScalar(0.92);
                toothGroup.position.y = 0.18;

                // Subtle glowing orbital rings
                ringMat = new THREE.MeshBasicMaterial({ color: 0x6D5DF6, transparent: true, opacity: 0.32 });
                const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.022, 16, 96), ringMat);
                ring1.rotation.x = Math.PI * 0.43;
                ring1.rotation.y = 0.25;
                scene.add(ring1);

                const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.28, 0.015, 16, 96),
                    new THREE.MeshBasicMaterial({ color: 0x38BDF8, transparent: true, opacity: 0.28 }));
                ring2.rotation.x = Math.PI * 0.56;
                ring2.rotation.y = -0.35;
                scene.add(ring2);

                // Floating micro-sparkles
                const pCount = 48;
                const pPos = new Float32Array(pCount * 3);
                for (let i = 0; i < pCount; i++) {
                    const ang = Math.random() * Math.PI * 2;
                    const rad = 1.6 + Math.random() * 1.4;
                    pPos[i*3] = Math.cos(ang) * rad;
                    pPos[i*3+1] = (Math.random() - 0.5) * 3.2;
                    pPos[i*3+2] = Math.sin(ang) * rad;
                }
                const pGeo = new THREE.BufferGeometry();
                pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
                const sparkles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0x6D5DF6, size: 0.07, transparent: true, opacity: 0.65 }));
                scene.add(sparkles);

                scene.add(toothGroup);

                // Pointer drag + parallax
                let dragging = false, prevX = 0, prevY = 0;
                let targetRotY = -0.35, targetRotX = 0.14;
                wrap.addEventListener('pointerdown', e => { dragging = true; prevX = e.clientX; prevY = e.clientY; });
                window.addEventListener('pointerup', () => { dragging = false; });
                wrap.addEventListener('pointermove', e => {
                    if (dragging) {
                        targetRotY += (e.clientX - prevX) * 0.011;
                        targetRotX = Math.max(-0.55, Math.min(0.55, targetRotX + (e.clientY - prevY) * 0.008));
                        prevX = e.clientX; prevY = e.clientY;
                    } else {
                        const r = wrap.getBoundingClientRect();
                        if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
                            const nx = (e.clientX - r.left) / r.width - 0.5;
                            const ny = (e.clientY - r.top) / r.height - 0.5;
                            targetRotY = nx * 0.9;
                            targetRotX = ny * 0.45;
                        }
                    }
                });

                window.addEventListener('resize', () => {
                    const nw = wrap.clientWidth, nh = wrap.clientHeight;
                    if (!nw || !nh) return;
                    camera.aspect = nw / nh;
                    camera.updateProjectionMatrix();
                    renderer.setSize(nw, nh, false);
                });

                const clock = new THREE.Clock();
                const animate = () => {
                    requestAnimationFrame(animate);
                    const t = clock.getElapsedTime();
                    if (!dragging) targetRotY += 0.0032;
                    toothGroup.rotation.y += (targetRotY - toothGroup.rotation.y) * 0.06;
                    toothGroup.rotation.x += (targetRotX - toothGroup.rotation.x) * 0.06;
                    toothGroup.position.y = Math.sin(t * 1.3) * 0.14 + 0.08;
                    ring1.rotation.z = t * 0.18;
                    ring2.rotation.z = -t * 0.14;
                    sparkles.rotation.y = t * 0.09;
                    renderer.render(scene, camera);
                };
                animate();
            } catch (err) {
                console.warn('3D fallback enabled:', err);
                canvas.style.display = 'none';
                if (fallback) fallback.style.display = 'flex';
            }
        }

        // ---------- Clinic Settings & Data Loading ----------
        let servicesCache = [];
        let dentistsCache = [];
        let selectedService = '';
        let selectedDentist = '';
        let selectedTime = '';

        async function loadClinicSettings() {
            try {
                const r = await fetch('/api/settings').then(x => x.json());
                if (!r.success) return;
                const c = r.data || {};
                const name = c.clinicName || 'SmileCraft Dental Studio';
                document.title = name + ' | Modern 3D Dental Care & Booking';
                document.getElementById('clinic-brand-name').textContent = name;
                document.getElementById('footer-clinic-name').textContent = name;
                document.getElementById('footer-copyright-name').textContent = name;
                const logo = safeUrl(c.logoUrl);
                if (logo && !isLowResHotlink(logo)) {
                    document.getElementById('clinic-brand').innerHTML =
                        '<img src="' + escapeHtml(logo) + '" alt="" style="height:36px;max-width:130px;object-fit:contain;border-radius:8px;" onerror="this.remove()">' +
                        '<span id="clinic-brand-name">' + escapeHtml(name) + '</span>';
                }
                document.getElementById('clinic-about-text').textContent = c.about || 'Compassionate, modern dental care for the whole family.';
                document.getElementById('clinic-address').textContent = c.address || 'Bahria Town Phase 8, Rawalpindi, Pakistan';
                document.getElementById('footer-clinic-address').textContent = c.address || 'Bahria Town Phase 8, Rawalpindi, Pakistan';
                document.getElementById('clinic-phone').textContent = c.phone || 'Please contact us';
                document.getElementById('clinic-email').textContent = c.email || 'Please contact us';
                document.getElementById('clinic-hours').textContent = c.hours || 'Monday-Saturday, 9:00 AM-8:00 PM';
            } catch (e) { console.warn('Clinic settings unavailable'); }
        }

        async function init() {
            try {
                const sRes = await fetch('/api/services').then(r => r.json());
                if (sRes.success && Array.isArray(sRes.data)) {
                    servicesCache = sRes.data;
                    document.getElementById('services-grid').innerHTML = servicesCache.length ? servicesCache.map(s => {
                        const img = resolveServiceImage(s);
                        return \`<div class="card-3d service-card">
                            <div class="service-media">
                                \${img ? \`<img src="\${escapeHtml(img)}" alt="\${escapeHtml(s.name)}" loading="lazy" style="width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none'">\`
                                      : \`<i data-lucide="sparkles" style="width:40px;height:40px;color:var(--primary);"></i>\`}
                            </div>
                            <h3 style="font-size:1.15rem;margin-bottom:6px;">\${escapeHtml(s.name)}</h3>
                            <p style="color:var(--ink-soft);font-size:0.9rem;flex:1;">\${escapeHtml(s.description || 'Personalized modern dental treatment.')}</p>
                            <div class="service-meta">
                                <span class="price-tag">PKR \${Number(s.price || 0).toLocaleString('en-PK')}</span>
                                <span class="duration-tag">\${Number(s.duration || 30)} min</span>
                            </div>
                            <button type="button" class="btn btn-primary btn-sm" style="width:100%;" onclick="openBooking('\${escapeHtml(s._id)}')">Book This Treatment</button>
                        </div>\`;
                    }).join('') : '<div class="card-3d"><p>No services available right now.</p></div>';

                    document.getElementById('b-services').innerHTML = servicesCache.map(s =>
                        \`<label>
                            <input type="radio" name="service" value="\${escapeHtml(s._id)}">
                            <div class="radio-card">
                                <span><strong>\${escapeHtml(s.name)}</strong><br><small style="color:var(--ink-soft);">\${Number(s.duration || 30)} minutes</small></span>
                                <strong style="color:var(--primary-dark);">PKR \${Number(s.price || 0).toLocaleString('en-PK')}</strong>
                            </div>
                        </label>\`
                    ).join('');
                } else {
                    throw new Error(sRes.message || 'Services unavailable');
                }
            } catch (e) {
                const msg = escapeHtml(e.message || 'Services are temporarily unavailable.');
                document.getElementById('services-grid').innerHTML = \`<div class="card-3d" role="status"><h3>Services temporarily unavailable</h3><p style="color:var(--ink-soft);margin:8px 0 14px;">\${msg}</p><button type="button" class="btn btn-primary btn-sm" onclick="init()">Try again</button></div>\`;
                document.getElementById('b-services').innerHTML = \`<p style="color:var(--ink-soft);">\${msg}</p>\`;
            }

            try {
                const dRes = await fetch('/api/dentists').then(r => r.json());
                if (dRes.success && Array.isArray(dRes.data)) {
                    dentistsCache = dRes.data;
                    document.getElementById('dentists-grid').innerHTML = dentistsCache.length ? dentistsCache.map(d => {
                        const img = resolveDentistImage(d);
                        return \`<div class="card-3d dentist-card" style="text-align:center;">
                            <div class="dentist-avatar">
                                \${img ? \`<img src="\${escapeHtml(img)}" alt="\${escapeHtml(d.name)}" loading="lazy" style="width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none'">\`
                                      : \`<i data-lucide="user" style="width:46px;height:46px;"></i>\`}
                            </div>
                            <h3 style="font-size:1.12rem;">\${escapeHtml(d.name)}</h3>
                            <span class="specialty-pill">\${escapeHtml(d.specialty)}</span>
                            \${d.qualifications ? \`<p style="font-size:0.84rem;font-weight:600;color:var(--ink-soft);">\${escapeHtml(d.qualifications)}</p>\` : ''}
                            \${d.experience ? \`<p style="font-size:0.82rem;color:var(--ink-soft);">\${escapeHtml(d.experience)}</p>\` : ''}
                            \${d.description ? \`<p style="font-size:0.86rem;color:var(--ink-soft);margin-top:8px;">\${escapeHtml(d.description)}</p>\` : ''}
                            <div style="height:16px;"></div>
                            <button type="button" class="btn btn-secondary btn-sm dentist-btn" style="width:100%;" onclick="openBooking(null,'\${escapeHtml(d._id)}')">Book With Specialist</button>
                        </div>\`;
                    }).join('') : '<div class="card-3d"><p>No specialists available right now.</p></div>';

                    document.getElementById('b-dentists').innerHTML = dentistsCache.map(d =>
                        \`<label>
                            <input type="radio" name="dentist" value="\${escapeHtml(d._id)}">
                            <div class="radio-card">
                                <span><strong>\${escapeHtml(d.name)}</strong><br><small style="color:var(--ink-soft);">\${escapeHtml(d.specialty)}</small></span>
                                <i data-lucide="chevron-right" style="width:18px;height:18px;color:var(--primary);"></i>
                            </div>
                        </label>\`
                    ).join('');
                } else {
                    throw new Error(dRes.message || 'Dentists unavailable');
                }
            } catch (e) {
                const msg = escapeHtml(e.message || 'Specialists are temporarily unavailable.');
                document.getElementById('dentists-grid').innerHTML = \`<div class="card-3d" role="status"><h3>Specialists temporarily unavailable</h3><p style="color:var(--ink-soft);margin:8px 0 14px;">\${msg}</p><button type="button" class="btn btn-primary btn-sm" onclick="init()">Try again</button></div>\`;
                document.getElementById('b-dentists').innerHTML = \`<p style="color:var(--ink-soft);">\${msg}</p>\`;
            }

            document.querySelectorAll('.card-3d').forEach(bindTilt);
            if (window.lucide) lucide.createIcons();
        }

        // ---------- Chat Widget ----------
        function addChatMessage(text, who) {
            const box = document.getElementById('clinic-chat-messages');
            const div = document.createElement('div');
            div.className = 'chat-msg ' + who;
            div.textContent = text;
            box.appendChild(div);
            box.scrollTop = box.scrollHeight;
        }
        window.openChat = () => {
            document.getElementById('clinic-chat-panel').style.display = 'block';
            document.getElementById('chat-open').style.display = 'none';
            document.getElementById('clinic-chat-input').focus();
        };
        document.getElementById('chat-open').onclick = window.openChat;
        document.getElementById('chat-close').onclick = () => {
            document.getElementById('clinic-chat-panel').style.display = 'none';
            document.getElementById('chat-open').style.display = 'inline-flex';
        };
        async function sendChat(message) {
            if (!message) return;
            addChatMessage(message, 'user');
            try {
                const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message }) }).then(x => x.json());
                addChatMessage(r.reply || r.message || 'Sorry, chat is temporarily unavailable.', 'bot');
            } catch {
                addChatMessage('Sorry, chat is temporarily unavailable. Please contact the clinic directly.', 'bot');
            }
        }
        document.getElementById('clinic-chat-form').onsubmit = e => {
            e.preventDefault();
            const input = document.getElementById('clinic-chat-input');
            const msg = input.value.trim();
            input.value = '';
            sendChat(msg);
        };
        document.querySelectorAll('.qchip[data-q]').forEach(btn => {
            btn.onclick = () => sendChat(btn.dataset.q);
        });

        // ---------- Booking Modal ----------
        const stepLabels = {
            1: 'Step 1 of 4 — Choose a treatment',
            2: 'Step 2 of 4 — Choose a specialist',
            3: 'Step 3 of 4 — Pick date & available time slot',
            4: 'Step 4 of 4 — Enter your contact details',
            5: 'Confirmed — Appointment request received'
        };
        function showStep(n) {
            document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
            document.getElementById('step' + n).classList.add('active');
            document.getElementById('booking-step-label').textContent = stepLabels[n] || '';
            for (let i = 1; i <= 4; i++) {
                document.getElementById('dot' + i).classList.toggle('active', i <= Math.min(n, 4));
            }
            clearAlert('booking-alert');
            if (window.lucide) lucide.createIcons();
        }
        document.getElementById('b-date').min = getLocalToday();

        window.openBooking = (preService = null, preDentist = null) => {
            document.getElementById('b-date').min = getLocalToday();
            document.getElementById('booking-modal').classList.add('active');
            if (preService) {
                const r = document.querySelector('input[name="service"][value="' + CSS.escape(preService) + '"]');
                if (r) { r.checked = true; selectedService = preService; }
            }
            if (preDentist) {
                const r = document.querySelector('input[name="dentist"][value="' + CSS.escape(preDentist) + '"]');
                if (r) { r.checked = true; selectedDentist = preDentist; }
            }
        };
        window.closeBooking = () => {
            document.getElementById('booking-modal').classList.remove('active');
            setTimeout(() => {
                document.getElementById('booking-form').reset();
                selectedService = ''; selectedDentist = ''; selectedTime = '';
                document.getElementById('b-time').value = '';
                document.getElementById('b-slots').innerHTML = '';
                document.getElementById('b-slots-status').textContent = 'Select a date to view available slots.';
                showStep(1);
            }, 250);
        };
        document.getElementById('booking-modal').addEventListener('click', e => {
            if (e.target.id === 'booking-modal') window.closeBooking();
        });

        window.nextStep = (current) => {
            if (current === 1) {
                const s = document.querySelector('input[name="service"]:checked');
                if (!s) return showAlert('booking-alert', 'Please select a service to continue.');
                selectedService = s.value;
            }
            if (current === 2) {
                const d = document.querySelector('input[name="dentist"]:checked');
                if (!d) return showAlert('booking-alert', 'Please select a specialist to continue.');
                if (selectedDentist !== d.value) {
                    selectedDentist = d.value;
                    selectedTime = '';
                    document.getElementById('b-time').value = '';
                    document.getElementById('b-slots').innerHTML = '';
                    if (document.getElementById('b-date').value) fetchSlots();
                }
            }
            if (current === 3) {
                const dateVal = document.getElementById('b-date').value;
                const timeVal = document.getElementById('b-time').value;
                if (!dateVal || !timeVal) return showAlert('booking-alert', 'Please select both a date and an available time slot.');
                const svc = servicesCache.find(x => x._id === selectedService);
                const doc = dentistsCache.find(x => x._id === selectedDentist);
                document.getElementById('b-summary').innerHTML =
                    '<strong>' + escapeHtml(svc ? svc.name : 'Service') + '</strong> with <strong>' + escapeHtml(doc ? doc.name : 'Specialist') +
                    '</strong><br>' + escapeHtml(dateVal) + ' at <strong>' + escapeHtml(timeVal) + '</strong>' +
                    (svc ? ' &bull; PKR ' + Number(svc.price || 0).toLocaleString('en-PK') : '');
            }
            showStep(current + 1);
        };
        window.prevStep = (current) => showStep(current - 1);

        window.fetchSlots = async () => {
            const date = document.getElementById('b-date').value;
            const status = document.getElementById('b-slots-status');
            const container = document.getElementById('b-slots');
            selectedTime = '';
            document.getElementById('b-time').value = '';
            if (!date || !selectedDentist) return;
            status.textContent = 'Checking available slots...';
            container.innerHTML = '';
            try {
                const res = await fetch('/api/availability?date=' + encodeURIComponent(date) + '&dentistId=' + encodeURIComponent(selectedDentist)).then(r => r.json());
                if (res.success && Array.isArray(res.data)) {
                    status.textContent = res.data.length ? res.data.length + ' slots available:' : 'No slots available on this date. Please pick another day.';
                    container.innerHTML = res.data.map(t => \`<button type="button" class="time-slot" onclick="selectTime(this, '\${escapeHtml(t)}')">\${escapeHtml(t)}</button>\`).join('');
                } else {
                    status.textContent = res.message || 'Could not load slots. Please try again.';
                }
            } catch {
                status.textContent = 'Network error checking slots. Please try again.';
            }
        };
        window.selectTime = (el, time) => {
            document.querySelectorAll('.time-slot').forEach(n => n.classList.remove('selected'));
            el.classList.add('selected');
            selectedTime = time;
            document.getElementById('b-time').value = time;
            clearAlert('booking-alert');
        };
        window.copyRef = () => {
            const ref = document.getElementById('b-ref').textContent;
            navigator.clipboard?.writeText(ref).then(() => {
                document.getElementById('copy-ref-btn').textContent = 'Copied!';
                setTimeout(() => document.getElementById('copy-ref-btn').textContent = 'Copy', 1800);
            }).catch(() => {});
        };

        document.getElementById('booking-form').onsubmit = async (e) => {
            e.preventDefault();
            clearAlert('booking-alert');
            const name = document.getElementById('b-name').value.trim();
            const email = document.getElementById('b-email').value.trim();
            const phone = document.getElementById('b-phone').value.trim();
            if (name.length < 2 || !/^\\S+@\\S+\\.\\S+$/.test(email) || phone.length < 7) {
                return showAlert('booking-alert', 'Please enter a valid name, email address, and phone number.');
            }
            const btn = document.getElementById('b-submit');
            btn.textContent = 'Submitting...';
            btn.disabled = true;
            try {
                const payload = {
                    serviceId: selectedService,
                    dentistId: selectedDentist,
                    date: document.getElementById('b-date').value,
                    time: document.getElementById('b-time').value,
                    patientName: name,
                    email,
                    phone
                };
                const res = await fetch('/api/appointments', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                }).then(r => r.json());
                if (res.success && res.data?.reference) {
                    document.getElementById('b-ref').textContent = res.data.reference;
                    showStep(5);
                } else {
                    showAlert('booking-alert', res.message || 'Could not complete booking. Please try again.');
                }
            } catch {
                showAlert('booking-alert', 'Network error while booking. Please try again.');
            } finally {
                btn.textContent = 'Request Appointment';
                btn.disabled = false;
            }
        };

        // ---------- Contact Form ----------
        document.getElementById('contact-form').onsubmit = async (e) => {
            e.preventDefault();
            clearAlert('contact-alert');
            const btn = document.getElementById('c-submit');
            btn.disabled = true;
            btn.textContent = 'Sending...';
            try {
                const payload = {
                    name: document.getElementById('c-name').value.trim(),
                    email: document.getElementById('c-email').value.trim(),
                    phone: document.getElementById('c-phone').value.trim(),
                    message: document.getElementById('c-message').value.trim()
                };
                const r = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                }).then(x => x.json());
                if (r.success) {
                    showAlert('contact-alert', 'Thank you! Your message has been received. Our team will reach out soon.', 'success');
                    e.target.reset();
                } else {
                    showAlert('contact-alert', r.message || 'Could not send message. Please check your details.');
                }
            } catch {
                showAlert('contact-alert', 'Network error sending message. Please try again.');
            } finally {
                btn.disabled = false;
                btn.innerHTML = '<i data-lucide="send" style="width:16px;height:16px;"></i> Send Message';
                if (window.lucide) lucide.createIcons();
            }
        };

        // Boot
        window.addEventListener('DOMContentLoaded', () => {
            if (window.lucide) lucide.createIcons();
            loadClinicSettings();
            init();
            setTimeout(init3DTooth, 80);
        });
    </script>
</body>
</html>`;
