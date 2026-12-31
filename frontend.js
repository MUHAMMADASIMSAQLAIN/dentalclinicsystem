module.exports = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SmileCraft Dental Studio | Luxury Cosmetic Dentistry &amp; Online Booking</title>
    <meta name="description" content="A bespoke cosmetic and family dental studio with cinematic scroll storytelling, transparent PKR pricing, real-time online booking, and a 24/7 AI concierge.">
    <script src="https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js" defer></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
    <style>
        :root {
            --bg-deep: #050505;
            --bg-soft: #0B0908;
            --bg-burgundy: #160B0D;
            --bg-card: #0F0D0B;
            --ivory: #EFE6D7;
            --ivory-soft: #C6B9A6;
            --ivory-muted: #8E8272;
            --gold: #C8A464;
            --gold-bright: #E4C992;
            --gold-deep: #8F6D39;
            --amber: #B36A32;
            --line: rgba(200, 164, 100, 0.22);
            --line-soft: rgba(239, 230, 215, 0.1);
            --serif: 'Cormorant Garamond', Georgia, serif;
            --sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            --ease-lux: cubic-bezier(0.22, 1, 0.36, 1);
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; background: var(--bg-deep); }
        body {
            font-family: var(--sans);
            background: var(--bg-deep);
            color: var(--ivory);
            overflow-x: clip;
            line-height: 1.65;
            font-weight: 300;
            -webkit-font-smoothing: antialiased;
        }
        img { max-width: 100%; display: block; }
        a { color: inherit; text-decoration: none; }
        button { font-family: inherit; }

        /* Subtle editorial film grain */
        .film-grain {
            position: fixed;
            inset: 0;
            z-index: 950;
            pointer-events: none;
            opacity: 0.032;
            background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }

        /* Typography helpers */
        .eyebrow {
            font-family: var(--sans);
            font-size: 0.72rem;
            font-weight: 500;
            letter-spacing: 0.28em;
            text-transform: uppercase;
            color: var(--gold);
            display: inline-block;
            margin-bottom: 14px;
        }
        h1, h2, h3, .serif { font-family: var(--serif); font-weight: 400; color: var(--ivory); }
        .section-title {
            font-size: clamp(2.4rem, 4.4vw, 3.8rem);
            line-height: 1.06;
            letter-spacing: -0.01em;
            margin-bottom: 14px;
        }
        .section-sub {
            color: var(--ivory-soft);
            font-size: 0.96rem;
            max-width: 560px;
            font-weight: 300;
        }

        /* Minimal Luxury Buttons */
        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            cursor: pointer;
            font-size: 0.76rem;
            font-weight: 500;
            letter-spacing: 0.2em;
            text-transform: uppercase;
            padding: 15px 28px;
            border-radius: 999px;
            border: 1px solid var(--gold);
            transition: background 0.35s var(--ease-lux), color 0.35s var(--ease-lux), border-color 0.35s var(--ease-lux), transform 0.35s var(--ease-lux);
        }
        .btn-gold {
            background: var(--gold);
            color: #080706;
            border-color: var(--gold);
        }
        .btn-gold:hover {
            background: var(--gold-bright);
            border-color: var(--gold-bright);
            transform: translateY(-2px);
        }
        .btn-outline {
            background: rgba(11, 9, 8, 0.38);
            color: var(--ivory);
            border-color: rgba(200, 164, 100, 0.45);
            backdrop-filter: blur(8px);
        }
        .btn-outline:hover {
            background: rgba(200, 164, 100, 0.14);
            border-color: var(--gold-bright);
            color: var(--gold-bright);
            transform: translateY(-2px);
        }
        .btn-sm { padding: 11px 20px; font-size: 0.7rem; letter-spacing: 0.18em; }
        .text-link {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font-size: 0.73rem;
            letter-spacing: 0.2em;
            text-transform: uppercase;
            color: var(--gold);
            border-bottom: 1px solid rgba(200, 164, 100, 0.35);
            padding-bottom: 4px;
            cursor: pointer;
            background: transparent;
            border-top: 0; border-left: 0; border-right: 0;
            transition: color 0.25s, border-color 0.25s, gap 0.25s;
        }
        .text-link:hover { color: var(--gold-bright); border-color: var(--gold-bright); gap: 12px; }

        /* Minimal Fixed Header */
        header.site-header {
            position: fixed;
            top: 0; left: 0; right: 0;
            z-index: 400;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 18px 5%;
            background: linear-gradient(180deg, rgba(5,5,5,0.72) 0%, rgba(5,5,5,0) 100%);
            border-bottom: 1px solid transparent;
            transition: background 0.4s var(--ease-lux), border-color 0.4s var(--ease-lux), padding 0.4s var(--ease-lux), backdrop-filter 0.4s var(--ease-lux);
        }
        header.site-header.scrolled {
            padding: 13px 5%;
            background: rgba(5, 5, 5, 0.78);
            backdrop-filter: blur(18px);
            -webkit-backdrop-filter: blur(18px);
            border-bottom-color: var(--line);
        }
        .brand {
            display: flex;
            align-items: center;
            gap: 12px;
            white-space: nowrap;
            flex-shrink: 0;
        }
        .brand-mark {
            width: 30px;
            height: 30px;
            border: 1px solid rgba(200, 164, 100, 0.65);
            border-radius: 50%;
            display: grid;
            place-items: center;
            color: var(--gold);
            font-family: var(--serif);
            font-size: 0.95rem;
            letter-spacing: 0.04em;
        }
        .brand-name {
            font-family: var(--serif);
            font-size: 1.24rem;
            font-weight: 500;
            letter-spacing: 0.16em;
            text-transform: uppercase;
            color: var(--ivory);
        }
        .nav-links {
            display: flex;
            align-items: center;
            gap: 28px;
        }
        .nav-links a {
            font-size: 0.72rem;
            font-weight: 400;
            letter-spacing: 0.2em;
            text-transform: uppercase;
            color: var(--ivory-soft);
            white-space: nowrap;
            transition: color 0.25s;
        }
        .nav-links a:hover, .nav-links a:focus-visible { color: var(--gold-bright); outline: none; }
        .nav-right { display: flex; align-items: center; gap: 12px; }
        .menu-btn {
            display: none;
            width: 40px; height: 40px;
            border-radius: 50%;
            background: rgba(11,9,8,0.6);
            border: 1px solid var(--line);
            color: var(--ivory);
            cursor: pointer;
            place-items: center;
        }
        .mobile-drawer {
            position: fixed;
            inset: 0;
            z-index: 450;
            background: rgba(5, 5, 5, 0.97);
            backdrop-filter: blur(22px);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 24px;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.35s var(--ease-lux);
        }
        .mobile-drawer.open { opacity: 1; pointer-events: auto; }
        .mobile-drawer a {
            font-family: var(--serif);
            font-size: 2rem;
            letter-spacing: 0.08em;
            color: var(--ivory);
        }
        .mobile-drawer .close-drawer {
            position: absolute;
            top: 22px; right: 5%;
            width: 42px; height: 42px;
            border-radius: 50%;
            background: transparent;
            border: 1px solid var(--line);
            color: var(--ivory);
            cursor: pointer;
            display: grid;
            place-items: center;
        }

        /* ==========================================
           SCROLL-CONTROLLED CINEMATIC HERO (620vh)
           ========================================== */
        .cinema-track {
            position: relative;
            height: 620vh;
            background: var(--bg-deep);
        }
        .cinema-sticky {
            position: sticky;
            top: 0;
            width: 100%;
            height: 100vh;
            height: 100svh;
            overflow: hidden;
            background: var(--bg-deep);
        }
        #cinema-canvas, #cinema-video {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            display: block;
            object-fit: cover;
        }
        #cinema-video { opacity: 0; pointer-events: none; transition: opacity 0.5s ease; }
        #cinema-video.active { opacity: 1; }

        /* Vignette & Seamless Ending Veil */
        .cinema-vignette {
            position: absolute;
            inset: 0;
            pointer-events: none;
            background:
                radial-gradient(ellipse at 50% 48%, rgba(5,5,5,0) 28%, rgba(5,5,5,0.68) 88%, rgba(5,5,5,0.92) 100%),
                linear-gradient(180deg, rgba(5,5,5,0.45) 0%, rgba(5,5,5,0) 16%, rgba(5,5,5,0) 78%, rgba(5,5,5,0.92) 100%);
            z-index: 2;
        }
        .cinema-ending-veil {
            position: absolute;
            inset: 0;
            pointer-events: none;
            z-index: 3;
            background: linear-gradient(180deg, #050505 0%, #12090B 55%, #050505 100%);
            opacity: 0;
            will-change: opacity;
        }

        /* Alternating Scene Text Overlays */
        .scene-layer {
            position: absolute;
            inset: 0;
            z-index: 5;
            pointer-events: none;
        }
        .scene {
            position: absolute;
            max-width: 380px;
            opacity: 0;
            transform: translate3d(0, 26px, 0);
            will-change: opacity, transform;
            pointer-events: none;
        }
        .scene.interactive { pointer-events: auto; }
        .scene-left { left: 6%; top: 50%; margin-top: -115px; text-align: left; }
        .scene-right { right: 6%; top: 44%; margin-top: -115px; text-align: right; }
        .scene-right-mid { right: 6%; top: 50%; margin-top: -110px; text-align: right; }
        .scene-left-low { left: 6%; top: 56%; margin-top: -110px; text-align: left; }
        .scene h1, .scene h2 {
            font-family: var(--serif);
            font-size: clamp(2.15rem, 3.8vw, 3.55rem);
            line-height: 1.04;
            font-weight: 400;
            color: var(--ivory);
            text-shadow: 0 10px 40px rgba(0, 0, 0, 0.85);
            margin-bottom: 14px;
        }
        .scene h1 em, .scene h2 em { font-style: italic; color: var(--gold-bright); }
        .scene p {
            color: var(--ivory-soft);
            font-size: 0.94rem;
            line-height: 1.68;
            text-shadow: 0 6px 24px rgba(0, 0, 0, 0.9);
            font-weight: 300;
        }
        .scene-cta { margin-top: 22px; display: flex; gap: 12px; flex-wrap: wrap; }

        /* Chapter Rail & Bottom Progress Bar */
        .chapter-rail {
            position: absolute;
            right: 26px;
            top: 50%;
            transform: translateY(-50%);
            z-index: 6;
            display: flex;
            flex-direction: column;
            gap: 14px;
            align-items: center;
        }
        .chapter-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: rgba(239, 230, 215, 0.25);
            border: 1px solid rgba(200, 164, 100, 0.3);
            transition: transform 0.3s, background 0.3s, border-color 0.3s;
            cursor: pointer;
            padding: 0;
        }
        .chapter-dot.active {
            transform: scale(1.45);
            background: var(--gold);
            border-color: var(--gold-bright);
        }
        .cinema-progress-bar {
            position: absolute;
            left: 0;
            bottom: 0;
            height: 2px;
            width: 0%;
            background: linear-gradient(90deg, var(--gold-deep), var(--gold), var(--gold-bright));
            z-index: 7;
            will-change: width;
        }
        .scroll-cue {
            position: absolute;
            bottom: 28px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 6;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 10px;
            color: var(--ivory-soft);
            font-size: 0.65rem;
            letter-spacing: 0.28em;
            text-transform: uppercase;
            transition: opacity 0.4s;
        }
        .scroll-cue-line {
            width: 1px;
            height: 36px;
            background: linear-gradient(180deg, var(--gold) 0%, transparent 100%);
            animation: cuePulse 2.2s ease-in-out infinite;
        }
        @keyframes cuePulse {
            0%, 100% { opacity: 0.35; transform: scaleY(0.7); transform-origin: top; }
            50% { opacity: 1; transform: scaleY(1); transform-origin: top; }
        }

        /* ==========================================
           BELOW-THE-FOLD EDITORIAL SECTIONS
           ========================================== */
        section {
            position: relative;
            z-index: 10;
            padding: 104px 5%;
            background: var(--bg-deep);
        }
        section.bg-soft { background: linear-gradient(180deg, #050505 0%, #0D0908 50%, #050505 100%); }
        section.bg-burgundy { background: linear-gradient(180deg, #050505 0%, #150A0C 52%, #050505 100%); }
        .container { max-width: 1240px; margin: 0 auto; }
        .section-head {
            text-align: center;
            max-width: 640px;
            margin: 0 auto 60px;
        }
        .section-head .section-sub { margin: 0 auto; }

        /* Reveal animation */
        .reveal {
            opacity: 0;
            transform: translateY(24px);
            transition: opacity 0.75s var(--ease-lux), transform 0.75s var(--ease-lux);
        }
        .reveal.visible { opacity: 1; transform: translateY(0); }

        /* Treatment Collection Cards (echoes PDF's Ruby / Amber / Emerald editorial trio) */
        .collection-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 28px;
        }
        .editorial-card {
            position: relative;
            display: flex;
            flex-direction: column;
            border-radius: 26px;
            overflow: hidden;
            background: #0B0908;
            border: 1px solid var(--line);
            transition: transform 0.5s var(--ease-lux), border-color 0.5s var(--ease-lux), box-shadow 0.5s var(--ease-lux);
        }
        .editorial-card:hover {
            transform: translateY(-6px);
            border-color: rgba(228, 201, 146, 0.55);
            box-shadow: 0 32px 70px rgba(0, 0, 0, 0.65);
        }
        .editorial-card[data-tone="0"] .card-foot { background: linear-gradient(135deg, #241214 0%, #12090B 100%); }
        .editorial-card[data-tone="1"] .card-foot { background: linear-gradient(135deg, #101A24 0%, #090C11 100%); }
        .editorial-card[data-tone="2"] .card-foot { background: linear-gradient(135deg, #111F1A 0%, #090E0C 100%); }
        .card-media {
            position: relative;
            height: 290px;
            overflow: hidden;
            background: #070606;
        }
        .card-media img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.9s var(--ease-lux), filter 0.6s;
            filter: brightness(0.92) contrast(1.04);
        }
        .editorial-card:hover .card-media img { transform: scale(1.07); filter: brightness(1); }
        .card-media::after {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, transparent 50%, rgba(11,9,8,0.88) 100%);
            pointer-events: none;
        }
        .card-foot {
            padding: 26px 26px 28px;
            display: flex;
            flex-direction: column;
            flex: 1;
            border-top: 1px solid rgba(200, 164, 100, 0.16);
        }
        .card-kicker {
            font-size: 0.66rem;
            letter-spacing: 0.24em;
            text-transform: uppercase;
            color: var(--gold);
            margin-bottom: 8px;
        }
        .card-foot h3 { font-size: 1.78rem; line-height: 1.15; margin-bottom: 8px; }
        .card-foot p { font-size: 0.88rem; color: var(--ivory-soft); margin-bottom: 22px; flex: 1; }
        .card-meta {
            display: flex;
            align-items: flex-end;
            justify-content: space-between;
            gap: 12px;
            padding-top: 16px;
            border-top: 1px solid var(--line-soft);
        }
        .card-price-stack { display: flex; flex-direction: column; line-height: 1.2; }
        .card-price { font-family: var(--serif); font-size: 1.42rem; color: var(--gold-bright); letter-spacing: 0.02em; }
        .card-dur { font-size: 0.66rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--ivory-muted); margin-top: 3px; }

        /* Split Before/After Smile Showcase */
        .split-grid {
            display: grid;
            grid-template-columns: 0.92fr 1.08fr;
            gap: 56px;
            align-items: center;
        }
        .compare-frame {
            position: relative;
            width: 100%;
            height: 410px;
            border-radius: 28px;
            overflow: hidden;
            border: 1px solid var(--line);
            box-shadow: 0 36px 90px rgba(0, 0, 0, 0.75);
            background: #070606;
            user-select: none;
        }
        .compare-img {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        .compare-before {
            filter: sepia(0.46) saturate(0.85) brightness(0.84) contrast(0.95);
            clip-path: inset(0 50% 0 0);
        }
        .compare-label {
            position: absolute;
            top: 18px;
            font-size: 0.65rem;
            letter-spacing: 0.22em;
            text-transform: uppercase;
            padding: 6px 13px;
            border-radius: 999px;
            background: rgba(5,5,5,0.72);
            border: 1px solid var(--line);
            color: var(--ivory);
            backdrop-filter: blur(8px);
            z-index: 3;
        }
        .compare-label.left { left: 18px; }
        .compare-label.right { right: 18px; border-color: rgba(200,164,100,0.6); color: var(--gold-bright); }
        .compare-divider {
            position: absolute;
            top: 0; bottom: 0; left: 50%;
            width: 2px;
            background: var(--gold-bright);
            box-shadow: 0 0 18px rgba(200, 164, 100, 0.6);
            z-index: 4;
            pointer-events: none;
        }
        .compare-knob {
            position: absolute;
            top: 50%; left: 50%;
            transform: translate(-50%, -50%);
            width: 44px; height: 44px;
            border-radius: 50%;
            background: #0B0908;
            border: 1px solid var(--gold-bright);
            color: var(--gold-bright);
            display: grid;
            place-items: center;
            z-index: 5;
            pointer-events: none;
        }
        #compare-range {
            position: absolute;
            inset: 0;
            width: 100%; height: 100%;
            opacity: 0;
            cursor: ew-resize;
            z-index: 6;
        }
        .bullet-list {
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 12px;
            margin: 24px 0 32px;
            color: var(--ivory-soft);
            font-size: 0.92rem;
        }
        .bullet-list li { display: flex; align-items: center; gap: 12px; }
        .bullet-list i { color: var(--gold); flex-shrink: 0; }

        /* Specialists 2x2 / 4-col Grid */
        .specialists-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 22px;
        }
        .specialist-card {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            padding: 32px 22px 26px;
            border-radius: 24px;
            background: linear-gradient(180deg, #100D0B 0%, #090807 100%);
            border: 1px solid var(--line);
            transition: transform 0.45s var(--ease-lux), border-color 0.45s var(--ease-lux);
        }
        .specialist-card:hover { transform: translateY(-5px); border-color: rgba(228, 201, 146, 0.52); }
        .avatar-ring {
            width: 112px; height: 112px;
            border-radius: 50%;
            padding: 4px;
            border: 1px solid rgba(200, 164, 100, 0.55);
            margin-bottom: 18px;
            overflow: hidden;
        }
        .avatar-ring img {
            width: 100%; height: 100%;
            border-radius: 50%;
            object-fit: cover;
            object-position: center top;
        }
        .specialist-card h3 { font-size: 1.55rem; margin-bottom: 8px; }
        .role-pill {
            display: inline-block;
            align-self: center;
            font-size: 0.65rem;
            letter-spacing: 0.18em;
            text-transform: uppercase;
            color: var(--gold-bright);
            border: 1px solid rgba(200, 164, 100, 0.35);
            padding: 5px 12px;
            border-radius: 999px;
            margin-bottom: 12px;
        }
        .specialist-meta { font-size: 0.82rem; color: var(--ivory-muted); margin-bottom: 4px; }
        .specialist-desc { font-size: 0.84rem; color: var(--ivory-soft); margin-top: 8px; }
        .specialist-card .btn-spacer { flex: 1; min-height: 18px; }

        /* Philosophy Layers (echoes PDF Fragrance Notes split) */
        .layers-list { display: flex; flex-direction: column; margin-top: 28px; }
        .layer-item {
            padding: 24px 0;
            border-top: 1px solid var(--line);
            display: grid;
            grid-template-columns: 56px 1fr;
            gap: 16px;
        }
        .layer-item:last-child { border-bottom: 1px solid var(--line); }
        .layer-num { font-family: var(--serif); font-size: 1.35rem; color: var(--gold); }
        .layer-item h3 { font-size: 1.6rem; margin-bottom: 4px; }
        .layer-item p { font-size: 0.9rem; color: var(--ivory-soft); }
        .sanctuary-frame {
            position: relative;
            border-radius: 28px;
            overflow: hidden;
            border: 1px solid var(--line);
            box-shadow: 0 36px 90px rgba(0,0,0,0.75);
        }
        .sanctuary-frame img { width: 100%; height: 470px; object-fit: cover; }

        /* Contact Section */
        .contact-grid {
            display: grid;
            grid-template-columns: 0.88fr 1.12fr;
            gap: 44px;
            align-items: start;
        }
        .info-panel, .form-panel {
            border-radius: 26px;
            padding: 36px;
            background: linear-gradient(180deg, #0E0B0A 0%, #080707 100%);
            border: 1px solid var(--line);
        }
        .info-row {
            display: flex;
            gap: 16px;
            align-items: flex-start;
            padding: 16px 0;
            border-bottom: 1px solid var(--line-soft);
        }
        .info-row:last-child { border-bottom: 0; padding-bottom: 0; }
        .info-icon {
            width: 38px; height: 38px;
            border-radius: 50%;
            border: 1px solid rgba(200, 164, 100, 0.4);
            color: var(--gold);
            display: grid; place-items: center;
            flex-shrink: 0;
        }
        .info-row strong { display: block; font-size: 0.72rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gold); margin-bottom: 3px; }
        .info-row p { color: var(--ivory-soft); font-size: 0.92rem; }
        .input {
            width: 100%;
            padding: 14px 16px;
            border: 1px solid rgba(239, 230, 215, 0.16);
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.03);
            color: var(--ivory);
            font-size: 0.92rem;
            font-family: inherit;
            outline: none;
            margin-bottom: 14px;
            transition: border-color 0.25s, background 0.25s;
        }
        .input::placeholder { color: var(--ivory-muted); }
        .input:focus { border-color: var(--gold); background: rgba(200, 164, 100, 0.05); }
        .input-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .form-alert {
            padding: 12px 14px;
            border-radius: 12px;
            font-size: 0.86rem;
            margin-bottom: 14px;
            display: none;
        }
        .form-alert.error { display: block; background: rgba(185, 28, 28, 0.16); color: #FCA5A5; border: 1px solid rgba(248, 113, 113, 0.35); }
        .form-alert.success { display: block; background: rgba(16, 185, 129, 0.14); color: #6EE7B7; border: 1px solid rgba(52, 211, 153, 0.35); }

        /* Minimal Luxury Footer */
        footer {
            position: relative;
            z-index: 10;
            background: #040404;
            border-top: 1px solid var(--line);
            padding: 84px 5% 34px;
            text-align: center;
        }
        .footer-wordmark {
            font-family: var(--serif);
            font-size: clamp(2.4rem, 6vw, 4.8rem);
            letter-spacing: 0.2em;
            text-transform: uppercase;
            color: var(--ivory);
            margin-bottom: 10px;
        }
        .footer-tagline {
            font-size: 0.72rem;
            letter-spacing: 0.3em;
            text-transform: uppercase;
            color: var(--gold);
            margin-bottom: 34px;
        }
        .footer-links {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 28px;
            margin-bottom: 38px;
            font-size: 0.73rem;
            letter-spacing: 0.2em;
            text-transform: uppercase;
            color: var(--ivory-soft);
        }
        .footer-links a:hover { color: var(--gold-bright); }
        .footer-bottom {
            max-width: 1180px;
            margin: 0 auto;
            padding-top: 24px;
            border-top: 1px solid var(--line-soft);
            display: flex;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 12px;
            font-size: 0.78rem;
            color: var(--ivory-muted);
        }

        /* AI Concierge Chat Widget */
        #clinic-chat {
            position: fixed;
            right: 22px;
            bottom: 22px;
            z-index: 600;
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            gap: 10px;
        }
        #clinic-chat-panel {
            display: none;
            width: min(370px, calc(100vw - 32px));
            background: #0B0908;
            border-radius: 22px;
            border: 1px solid var(--line);
            box-shadow: 0 30px 70px rgba(0, 0, 0, 0.8);
            overflow: hidden;
        }
        .chat-head {
            padding: 16px 18px;
            border-bottom: 1px solid var(--line);
            background: linear-gradient(135deg, #160C0E 0%, #0B0908 100%);
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .chat-head strong { font-family: var(--serif); font-size: 1.25rem; letter-spacing: 0.04em; color: var(--ivory); font-weight: 500; }
        .chat-head small { display: block; font-size: 0.68rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold); }
        .chat-body {
            height: 265px;
            overflow-y: auto;
            padding: 14px;
            background: #070606;
            display: flex;
            flex-direction: column;
            gap: 9px;
        }
        .chat-msg {
            padding: 10px 13px;
            border-radius: 14px;
            font-size: 0.85rem;
            line-height: 1.48;
            max-width: 88%;
            white-space: pre-wrap;
            overflow-wrap: anywhere;
        }
        .chat-msg.bot { background: #141110; border: 1px solid var(--line-soft); color: var(--ivory); align-self: flex-start; border-bottom-left-radius: 4px; }
        .chat-msg.user { background: var(--gold); color: #080706; font-weight: 500; align-self: flex-end; border-bottom-right-radius: 4px; }
        .quick-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            padding: 9px 12px;
            background: #0B0908;
            border-top: 1px solid var(--line-soft);
        }
        .qchip {
            border: 1px solid var(--line);
            background: transparent;
            color: var(--ivory-soft);
            border-radius: 999px;
            padding: 5px 11px;
            font-size: 0.68rem;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            cursor: pointer;
            transition: border-color 0.2s, color 0.2s;
        }
        .qchip:hover { border-color: var(--gold-bright); color: var(--gold-bright); }
        .chat-form {
            display: flex;
            gap: 8px;
            padding: 10px 12px;
            background: #0B0908;
            border-top: 1px solid var(--line-soft);
        }
        .chat-form .input { margin: 0; padding: 10px 12px; font-size: 0.85rem; }

        /* Booking Modal */
        #booking-modal {
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.78);
            backdrop-filter: blur(12px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 800;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.28s var(--ease-lux);
            padding: 16px;
        }
        #booking-modal.active { opacity: 1; pointer-events: auto; }
        .modal-card {
            background: #0C0A09;
            border: 1px solid var(--line);
            border-radius: 28px;
            padding: 36px;
            width: 100%;
            max-width: 580px;
            max-height: 92vh;
            overflow-y: auto;
            box-shadow: 0 40px 100px rgba(0, 0, 0, 0.85);
            position: relative;
        }
        .close-modal {
            position: absolute;
            top: 20px; right: 20px;
            width: 36px; height: 36px;
            border-radius: 50%;
            background: transparent;
            border: 1px solid var(--line);
            color: var(--ivory);
            cursor: pointer;
            display: grid; place-items: center;
        }
        .close-modal:hover { border-color: var(--gold-bright); color: var(--gold-bright); }
        .stepper { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin: 16px 0 24px; }
        .step-dot { height: 2px; background: rgba(239, 230, 215, 0.16); transition: background 0.3s; }
        .step-dot.active { background: var(--gold); }
        .step { display: none; animation: stepFade 0.3s var(--ease-lux); }
        .step.active { display: block; }
        @keyframes stepFade { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .radio-card {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 12px;
            padding: 15px 18px;
            border-radius: 14px;
            background: rgba(255,255,255,0.025);
            border: 1px solid var(--line-soft);
            margin-bottom: 10px;
            cursor: pointer;
            transition: border-color 0.2s, background 0.2s;
        }
        .radio-card:hover { border-color: rgba(200, 164, 100, 0.45); }
        input[type="radio"] { display: none; }
        input[type="radio"]:checked + .radio-card {
            border-color: var(--gold);
            background: rgba(200, 164, 100, 0.1);
        }
        .time-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(84px, 1fr)); gap: 8px; margin-top: 12px; }
        .time-slot {
            text-align: center;
            padding: 10px 6px;
            background: rgba(255,255,255,0.03);
            border: 1px solid var(--line-soft);
            border-radius: 10px;
            color: var(--ivory);
            cursor: pointer;
            font-size: 0.84rem;
            transition: 0.2s;
        }
        .time-slot:hover { border-color: var(--gold); }
        .time-slot.selected { background: var(--gold); border-color: var(--gold); color: #080706; font-weight: 600; }
        .summary-box {
            padding: 14px 16px;
            border-radius: 14px;
            border: 1px solid var(--line);
            background: rgba(200, 164, 100, 0.06);
            font-size: 0.86rem;
            color: var(--ivory-soft);
            margin-bottom: 16px;
        }
        .summary-box strong { color: var(--ivory); }
        .modal-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px; }

        /* Responsive */
        @media (max-width: 1120px) {
            .specialists-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            .scene { max-width: 320px; }
        }
        @media (max-width: 960px) {
            .nav-links, .nav-right .btn { display: none; }
            .menu-btn { display: grid; }
            .collection-grid { grid-template-columns: 1fr; max-width: 520px; margin: 0 auto; }
            .split-grid, .contact-grid { grid-template-columns: 1fr; gap: 36px; }
            .chapter-rail { right: 14px; }
            .scene { left: 6% !important; right: 6% !important; top: auto !important; bottom: 96px !important; margin-top: 0 !important; max-width: 520px; text-align: left !important; }
            .scene h1, .scene h2 { font-size: clamp(1.9rem, 6vw, 2.7rem); }
            .scroll-cue { display: none; }
        }
        @media (max-width: 640px) {
            .cinema-track { height: 500vh; }
            section { padding: 76px 5%; }
            .specialists-grid { grid-template-columns: 1fr; max-width: 380px; margin: 0 auto; }
            .input-pair { grid-template-columns: 1fr; }
            .compare-frame { height: 320px; }
            .sanctuary-frame img { height: 320px; }
            .modal-card { padding: 24px; }
            .chapter-rail { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
            html { scroll-behavior: auto; }
            .scroll-cue-line { animation: none; }
            .reveal { transition: none; opacity: 1; transform: none; }
        }
    </style>
</head>
<body>
    <div class="film-grain" aria-hidden="true"></div>

    <!-- Minimal Fixed Header -->
    <header class="site-header" id="site-header">
        <a href="#" class="brand" id="clinic-brand">
            <span class="brand-mark" aria-hidden="true">S</span>
            <span class="brand-name" id="clinic-brand-name">SmileCraft</span>
        </a>
        <nav class="nav-links" aria-label="Primary navigation">
            <a href="#services">Collection</a>
            <a href="#transform">Smile Studio</a>
            <a href="#dentists">Specialists</a>
            <a href="#philosophy">Philosophy</a>
            <a href="#contact">Contact</a>
        </nav>
        <div class="nav-right">
            <button type="button" class="btn btn-outline btn-sm" onclick="openBooking()">Book</button>
            <button type="button" class="menu-btn" id="menu-open" aria-label="Open navigation menu">
                <i data-lucide="menu" style="width:18px;height:18px;"></i>
            </button>
        </div>
    </header>

    <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
        <button type="button" class="close-drawer" id="menu-close" aria-label="Close navigation menu">
            <i data-lucide="x" style="width:20px;height:20px;"></i>
        </button>
        <a href="#services" onclick="closeDrawer()">Collection</a>
        <a href="#transform" onclick="closeDrawer()">Smile Studio</a>
        <a href="#dentists" onclick="closeDrawer()">Specialists</a>
        <a href="#philosophy" onclick="closeDrawer()">Philosophy</a>
        <a href="#contact" onclick="closeDrawer()">Contact</a>
        <button type="button" class="btn btn-gold" onclick="closeDrawer(); openBooking();">Reserve Appointment</button>
    </div>

    <!-- SCROLL-DRIVEN CINEMATIC HERO -->
    <section class="cinema-track" id="cinema-track" aria-label="Interactive scroll-driven dental story" style="padding:0;">
        <div class="cinema-sticky">
            <!-- Canvas keyframe & particle engine (always instant) -->
            <canvas id="cinema-canvas" aria-hidden="true"></canvas>
            <!-- Optional real MP4 scroll-scrubbing drop-in slot -->
            <video id="cinema-video" muted playsinline preload="metadata" aria-hidden="true"></video>
            <div class="cinema-vignette" aria-hidden="true"></div>
            <div class="cinema-ending-veil" id="cinema-ending-veil" aria-hidden="true"></div>

            <!-- 5 Alternating Narrative Scenes -->
            <div class="scene-layer">
                <article class="scene scene-left" data-scene="0">
                    <span class="eyebrow">SmileCraft Atelier</span>
                    <h1>Precision begins<br>in <em>silence</em>.</h1>
                    <p>Cosmetic and restorative dentistry composed for the quiet details that make a smile unforgettable.</p>
                </article>

                <article class="scene scene-right" data-scene="1">
                    <span class="eyebrow">Digital Diagnostics</span>
                    <h2>Every contour<br><em>mapped</em> in light.</h2>
                    <p>Optical 3D imaging and gentle laser scanning reveal the natural harmony beneath every arch before care begins.</p>
                </article>

                <article class="scene scene-left-low" data-scene="2">
                    <span class="eyebrow">Invisible Alignment</span>
                    <h2>Form refined<br>without <em>effort</em>.</h2>
                    <p>Crystal-clear custom aligners sculpted for quiet confidence, effortless wear, and exact progression.</p>
                </article>

                <article class="scene scene-right-mid" data-scene="3">
                    <span class="eyebrow">Studio Radiance</span>
                    <h2>Light becomes<br><em>confidence</em>.</h2>
                    <p>Calibrated whitening and ceramic artistry designed to illuminate enamel while preserving natural warmth.</p>
                </article>

                <article class="scene scene-left interactive" data-scene="4">
                    <span class="eyebrow">The Sanctuary</span>
                    <h2>Calm care,<br>built <em>around you</em>.</h2>
                    <p>Private modern suites, experienced clinicians, and conflict-free online booking whenever you are ready.</p>
                    <div class="scene-cta">
                        <button type="button" class="btn btn-gold btn-sm" onclick="openBooking()">Reserve Consultation</button>
                        <a href="#services" class="btn btn-outline btn-sm">Explore Treatments</a>
                    </div>
                </article>
            </div>

            <!-- Chapter Dots -->
            <div class="chapter-rail" aria-label="Story chapters">
                <button type="button" class="chapter-dot active" data-jump="0.06" aria-label="Scene 1: Atelier"></button>
                <button type="button" class="chapter-dot" data-jump="0.29" aria-label="Scene 2: Diagnostics"></button>
                <button type="button" class="chapter-dot" data-jump="0.5" aria-label="Scene 3: Aligners"></button>
                <button type="button" class="chapter-dot" data-jump="0.7" aria-label="Scene 4: Radiance"></button>
                <button type="button" class="chapter-dot" data-jump="0.9" aria-label="Scene 5: Sanctuary"></button>
            </div>

            <div class="scroll-cue" id="scroll-cue">
                <span>Scroll to explore</span>
                <div class="scroll-cue-line"></div>
            </div>
            <div class="cinema-progress-bar" id="cinema-progress"></div>
        </div>
    </section>

    <!-- SECTION 1: THE COLLECTION (TREATMENTS) -->
    <section id="services" class="bg-soft">
        <div class="container">
            <div class="section-head reveal">
                <span class="eyebrow">The Collection</span>
                <h2 class="section-title">Signature Treatments</h2>
                <p class="section-sub">Three foundational disciplines crafted with transparent PKR pricing and instant online slot selection.</p>
            </div>
            <div class="collection-grid" id="services-grid">
                <div class="editorial-card" style="padding:28px;color:var(--ivory-muted);">Loading treatments...</div>
            </div>
        </div>
    </section>

    <!-- SECTION 2: VISUAL SMILE PREVIEW (BEFORE / AFTER) -->
    <section id="transform" class="bg-burgundy">
        <div class="container split-grid reveal">
            <div>
                <span class="eyebrow">Visual Smile Preview</span>
                <h2 class="section-title">See the <em>quiet</em><br>difference.</h2>
                <p class="section-sub">Drag across the frame to compare natural tone against calibrated studio brightening. Every treatment honors your natural enamel and facial harmony.</p>
                <ul class="bullet-list">
                    <li><i data-lucide="sparkles" style="width:16px;height:16px;"></i> Digital shade matching &amp; transparent estimates</li>
                    <li><i data-lucide="shield-check" style="width:16px;height:16px;"></i> Gentle, pain-minimized clinical protocols</li>
                    <li><i data-lucide="calendar-check" style="width:16px;height:16px;"></i> Live database-synced follow-up scheduling</li>
                </ul>
                <button type="button" class="btn btn-gold" onclick="openBooking()">Book a Smile Consultation</button>
            </div>
            <div class="compare-frame">
                <img class="compare-img" src="/assets/smile_showcase.jpg" alt="Studio brightened smile preview" loading="lazy">
                <img class="compare-img compare-before" id="compare-before" src="/assets/smile_showcase.jpg" alt="Before brightening natural tone preview" loading="lazy">
                <span class="compare-label left">Natural Tone</span>
                <span class="compare-label right">Studio Glow</span>
                <div class="compare-divider" id="compare-line"></div>
                <div class="compare-knob" id="compare-handle"><i data-lucide="move-horizontal" style="width:18px;height:18px;"></i></div>
                <input type="range" id="compare-range" min="10" max="90" value="50" aria-label="Before and after smile comparison slider">
            </div>
        </div>
    </section>

    <!-- SECTION 3: SPECIALISTS -->
    <section id="dentists">
        <div class="container">
            <div class="section-head reveal">
                <span class="eyebrow">The Clinicians</span>
                <h2 class="section-title">Meet Our Specialists</h2>
                <p class="section-sub">Experienced dental minds united by precision craft, unhurried care, and clear communication.</p>
            </div>
            <div class="specialists-grid" id="dentists-grid">
                <div class="specialist-card" style="color:var(--ivory-muted);">Loading specialists...</div>
            </div>
        </div>
    </section>

    <!-- SECTION 4: PHILOSOPHY LAYERS -->
    <section id="philosophy" class="bg-soft">
        <div class="container split-grid reveal">
            <div>
                <span class="eyebrow">The Composition</span>
                <h2 class="section-title">Crafted in layers.</h2>
                <p class="section-sub" id="clinic-about-text">Compassionate, modern dental care tailored calmly around the whole family.</p>
                <div class="layers-list">
                    <div class="layer-item">
                        <span class="layer-num">01</span>
                        <div>
                            <h3>Observation &amp; Imaging</h3>
                            <p>Digital consultation, honest pricing, and zero-rush diagnostic clarity before any step.</p>
                        </div>
                    </div>
                    <div class="layer-item">
                        <span class="layer-num">02</span>
                        <div>
                            <h3>Precision Treatment</h3>
                            <p>Conflict-free slot reservation paired with refined, gentle clinical technique.</p>
                        </div>
                    </div>
                    <div class="layer-item">
                        <span class="layer-num">03</span>
                        <div>
                            <h3>Lasting Radiance</h3>
                            <p>Unique booking reference, calm follow-ups, and 24/7 AI concierge assistance.</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="sanctuary-frame">
                <img src="/assets/cinema_04_sanctuary.jpg" alt="SmileCraft dark marble dental sanctuary interior" loading="lazy">
            </div>
        </div>
    </section>

    <!-- SECTION 5: CONTACT -->
    <section id="contact" class="bg-burgundy">
        <div class="container">
            <div class="section-head reveal">
                <span class="eyebrow">Private Inquiry</span>
                <h2 class="section-title">Visit the Studio</h2>
                <p class="section-sub">Reach our team directly for consultations, pricing inquiries, or personalized care guidance.</p>
            </div>
            <div class="contact-grid reveal">
                <div class="info-panel">
                    <h3 style="font-size:1.75rem;margin-bottom:14px;">Studio Details</h3>
                    <div class="info-row">
                        <div class="info-icon"><i data-lucide="map-pin" style="width:17px;height:17px;"></i></div>
                        <div><strong>Address</strong><p id="clinic-address">Bahria Town Phase 8, Rawalpindi, Pakistan</p></div>
                    </div>
                    <div class="info-row">
                        <div class="info-icon"><i data-lucide="phone" style="width:17px;height:17px;"></i></div>
                        <div><strong>Phone / WhatsApp</strong><p id="clinic-phone">Please contact us</p></div>
                    </div>
                    <div class="info-row">
                        <div class="info-icon"><i data-lucide="mail" style="width:17px;height:17px;"></i></div>
                        <div><strong>Email</strong><p id="clinic-email">Please contact us</p></div>
                    </div>
                    <div class="info-row">
                        <div class="info-icon"><i data-lucide="clock" style="width:17px;height:17px;"></i></div>
                        <div><strong>Hours</strong><p id="clinic-hours">Monday-Saturday, 9:00 AM-8:00 PM</p></div>
                    </div>
                </div>
                <div class="form-panel">
                    <h3 style="font-size:1.75rem;margin-bottom:16px;">Request a Callback</h3>
                    <div id="contact-alert" class="form-alert"></div>
                    <form id="contact-form">
                        <input type="text" id="c-name" class="input" placeholder="Full Name *" minlength="2" maxlength="120" required>
                        <div class="input-pair">
                            <input type="email" id="c-email" class="input" placeholder="Email Address *" required>
                            <input type="tel" id="c-phone" class="input" placeholder="Phone / WhatsApp *" minlength="7" maxlength="24" required>
                        </div>
                        <textarea id="c-message" class="input" rows="4" placeholder="Tell us how we can care for your smile *" minlength="5" maxlength="1500" required></textarea>
                        <button type="submit" class="btn btn-gold" id="c-submit" style="width:100%;">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    </section>

    <!-- LUXURY FOOTER -->
    <footer>
        <div class="footer-wordmark" id="footer-clinic-name">SmileCraft</div>
        <div class="footer-tagline">Cosmetic Dentistry After Dark</div>
        <div class="footer-links">
            <a href="#services">Collection</a>
            <a href="#transform">Smile Studio</a>
            <a href="#dentists">Specialists</a>
            <a href="#philosophy">Philosophy</a>
            <a href="#contact">Contact</a>
            <a href="/admin" style="color:var(--gold);">Admin Portal</a>
        </div>
        <div class="footer-bottom">
            <span>&copy; 2026 <span id="footer-copyright-name">SmileCraft Dental Studio</span> &mdash; <span id="footer-clinic-address">Bahria Town Phase 8, Rawalpindi</span></span>
            <span>Crafted by Muhammad Asim Saqlain</span>
        </div>
    </footer>

    <!-- AI CONCIERGE -->
    <div id="clinic-chat">
        <div id="clinic-chat-panel" role="dialog" aria-label="SmileCraft AI Concierge">
            <div class="chat-head">
                <div><strong>AI Concierge</strong><small>Prices &bull; Hours &bull; Bookings</small></div>
                <button type="button" id="chat-close" aria-label="Close chat" style="background:transparent;border:1px solid var(--line);color:var(--ivory);width:30px;height:30px;border-radius:50%;cursor:pointer;font-size:18px;display:grid;place-items:center;">&times;</button>
            </div>
            <div class="chat-body" id="clinic-chat-messages" role="log" aria-live="polite">
                <div class="chat-msg bot">Welcome to SmileCraft Dental Studio. Ask me about treatments, PKR pricing, specialists, hours, location, or appointments.</div>
            </div>
            <div class="quick-chips">
                <button type="button" class="qchip" data-q="What are your services and prices?">Prices</button>
                <button type="button" class="qchip" data-q="What are your opening hours?">Hours</button>
                <button type="button" class="qchip" data-q="Who are your specialists?">Dentists</button>
                <button type="button" class="qchip" data-q="Where is the clinic located?">Location</button>
                <button type="button" class="qchip" data-q="How do I book an appointment?">Book</button>
            </div>
            <form class="chat-form" id="clinic-chat-form">
                <input id="clinic-chat-input" aria-label="Message" class="input" maxlength="500" placeholder="Ask our concierge..." required>
                <button class="btn btn-gold btn-sm" type="submit">Send</button>
            </form>
        </div>
        <button type="button" id="chat-open" class="btn btn-outline" style="background:rgba(11,9,8,0.88);border-color:var(--gold);color:var(--gold-bright);box-shadow:0 16px 40px rgba(0,0,0,0.65);">
            <i data-lucide="message-circle" style="width:16px;height:16px;"></i> AI Concierge
        </button>
    </div>

    <!-- 4-STEP BOOKING MODAL -->
    <div id="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-modal-title">
        <div class="modal-card">
            <button type="button" class="close-modal" onclick="closeBooking()" aria-label="Close booking modal"><i data-lucide="x" style="width:18px;height:18px;"></i></button>
            <span class="eyebrow" style="margin-bottom:4px;">Private Reservation</span>
            <h2 id="booking-modal-title" style="font-size:2.1rem;line-height:1.1;">Book Appointment</h2>
            <p id="booking-step-label" style="color:var(--ivory-muted);font-size:0.84rem;margin-top:4px;">Step 1 of 4 &mdash; Choose a treatment</p>
            <div class="stepper" aria-hidden="true">
                <div class="step-dot active" id="dot1"></div>
                <div class="step-dot" id="dot2"></div>
                <div class="step-dot" id="dot3"></div>
                <div class="step-dot" id="dot4"></div>
            </div>
            <div id="booking-alert" class="form-alert"></div>

            <form id="booking-form" novalidate>
                <div class="step active" id="step1">
                    <h3 style="font-size:1.35rem;margin-bottom:14px;">Select Treatment</h3>
                    <div id="b-services"></div>
                    <div class="modal-actions">
                        <button type="button" class="btn btn-gold btn-sm" onclick="nextStep(1)">Continue</button>
                    </div>
                </div>

                <div class="step" id="step2">
                    <h3 style="font-size:1.35rem;margin-bottom:14px;">Select Specialist</h3>
                    <div id="b-dentists"></div>
                    <div class="modal-actions">
                        <button type="button" class="btn btn-outline btn-sm" onclick="prevStep(2)">Back</button>
                        <button type="button" class="btn btn-gold btn-sm" onclick="nextStep(2)">Continue</button>
                    </div>
                </div>

                <div class="step" id="step3">
                    <h3 style="font-size:1.35rem;margin-bottom:12px;">Select Date &amp; Time</h3>
                    <label for="b-date" style="font-size:0.75rem;letter-spacing:0.14em;text-transform:uppercase;color:var(--gold);">Appointment Date</label>
                    <input type="date" id="b-date" class="input" style="margin-top:8px;color-scheme:dark;" onchange="fetchSlots()">
                    <div id="b-slots-status" style="font-size:0.84rem;color:var(--ivory-muted);">Choose a date to inspect available slots.</div>
                    <div class="time-grid" id="b-slots"></div>
                    <input type="hidden" id="b-time">
                    <div class="modal-actions">
                        <button type="button" class="btn btn-outline btn-sm" onclick="prevStep(3)">Back</button>
                        <button type="button" class="btn btn-gold btn-sm" onclick="nextStep(3)">Continue</button>
                    </div>
                </div>

                <div class="step" id="step4">
                    <h3 style="font-size:1.35rem;margin-bottom:12px;">Your Details</h3>
                    <div class="summary-box" id="b-summary"></div>
                    <input type="text" id="b-name" class="input" placeholder="Full Name *" minlength="2" maxlength="120" required>
                    <input type="email" id="b-email" class="input" placeholder="Email Address *" required>
                    <input type="tel" id="b-phone" class="input" placeholder="Phone / WhatsApp (03xxxxxxxxx) *" minlength="7" maxlength="24" required>
                    <div class="modal-actions">
                        <button type="button" class="btn btn-outline btn-sm" onclick="prevStep(4)">Back</button>
                        <button type="submit" class="btn btn-gold btn-sm" id="b-submit">Confirm Request</button>
                    </div>
                </div>

                <div class="step" id="step5" style="text-align:center;padding:24px 0 8px;">
                    <i data-lucide="check-circle-2" style="width:48px;height:48px;color:var(--gold);margin:0 auto 14px;"></i>
                    <h2 style="font-size:2rem;margin-bottom:8px;">Request Received</h2>
                    <p style="color:var(--ivory-soft);font-size:0.9rem;margin-bottom:18px;">Our clinic will confirm your appointment shortly. Save your reference:</p>
                    <div style="display:inline-flex;align-items:center;gap:12px;border:1px dashed var(--gold);padding:10px 20px;border-radius:12px;margin-bottom:24px;background:rgba(200,164,100,0.06);">
                        <strong id="b-ref" style="font-family:var(--serif);font-size:1.6rem;color:var(--gold-bright);letter-spacing:0.08em;"></strong>
                        <button type="button" class="qchip" id="copy-ref-btn" onclick="copyRef()">Copy</button>
                    </div>
                    <div><button type="button" class="btn btn-gold btn-sm" onclick="closeBooking()">Return to Studio</button></div>
                </div>
            </form>
        </div>
    </div>

    <script>
        // ---------- Helpers ----------
        const escapeHtml = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
        const stripEmoji = s => String(s || '').replace(/[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}]/gu, '').trim();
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
        const showAlert = (id, msg, type = 'error') => {
            const el = document.getElementById(id);
            if (!el) return;
            el.className = 'form-alert ' + type;
            el.textContent = msg;
        };
        const clearAlert = id => {
            const el = document.getElementById(id);
            if (!el) return;
            el.className = 'form-alert';
            el.textContent = '';
        };
        const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

        // ---------- Header & Mobile Drawer ----------
        const header = document.getElementById('site-header');
        const drawer = document.getElementById('mobile-drawer');
        window.closeDrawer = () => { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); };
        document.getElementById('menu-open').onclick = () => { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); };
        document.getElementById('menu-close').onclick = window.closeDrawer;

        // ---------- Scroll Reveal ----------
        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('visible'); });
        }, { threshold: 0.08 });
        document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

        // ---------- Before/After Smile Slider ----------
        const range = document.getElementById('compare-range');
        if (range) {
            range.addEventListener('input', e => {
                const v = e.target.value;
                document.getElementById('compare-before').style.clipPath = \`inset(0 \${100 - v}% 0 0)\`;
                document.getElementById('compare-line').style.left = v + '%';
                document.getElementById('compare-handle').style.left = v + '%';
            });
        }

        // ==========================================
        // SCROLL-DRIVEN CINEMATIC HERO ENGINE
        // (Smooth Canvas Sequence + Drop-in MP4 Hook)
        // ==========================================
        function initCinemaEngine() {
            const track = document.getElementById('cinema-track');
            const canvas = document.getElementById('cinema-canvas');
            const ctx = canvas.getContext('2d');
            const video = document.getElementById('cinema-video');
            const endingVeil = document.getElementById('cinema-ending-veil');
            const progressBar = document.getElementById('cinema-progress');
            const scrollCue = document.getElementById('scroll-cue');
            const scenes = Array.from(document.querySelectorAll('.scene'));
            const dots = Array.from(document.querySelectorAll('.chapter-dot'));
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            const frameUrls = [
                '/assets/cinema_01_spotlight.jpg',
                '/assets/cinema_01_spotlight.jpg', // Act 2: zoomed precision scan pass
                '/assets/cinema_02_aligner.jpg',
                '/assets/cinema_03_radiance.jpg',
                '/assets/cinema_04_sanctuary.jpg'
            ];
            const frames = frameUrls.map(url => {
                const img = new Image();
                img.src = url;
                return img;
            });

            // Volumetric champagne-gold ambient dust particles
            const dust = Array.from({ length: 42 }, () => ({
                x: Math.random(),
                y: Math.random(),
                r: 0.7 + Math.random() * 1.9,
                speedY: 0.008 + Math.random() * 0.018,
                drift: (Math.random() - 0.5) * 0.015,
                alpha: 0.14 + Math.random() * 0.36,
                phase: Math.random() * Math.PI * 2
            }));

            let useVideo = false;
            let videoReady = false;
            // Drop-in MP4 hook: set data-video-src="/assets/hero-dental-ritual.mp4" on #cinema-video once generated
            const videoSrc = video.getAttribute('data-video-src');
            if (videoSrc) {
                video.src = videoSrc;
                video.addEventListener('loadedmetadata', () => {
                    videoReady = Number.isFinite(video.duration) && video.duration > 0;
                    if (videoReady) { useVideo = true; video.classList.add('active'); }
                }, { once: true });
            }

            // Chapter jump clicks
            dots.forEach(dot => {
                dot.addEventListener('click', () => {
                    const p = parseFloat(dot.dataset.jump || '0');
                    const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
                    window.scrollTo({ top: track.offsetTop + maxScroll * p, behavior: 'smooth' });
                });
            });

            const resizeCanvas = () => {
                const dpr = Math.min(window.devicePixelRatio || 1, 2);
                const w = window.innerWidth;
                const h = window.innerHeight;
                canvas.width = Math.round(w * dpr);
                canvas.height = Math.round(h * dpr);
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            };
            resizeCanvas();
            window.addEventListener('resize', resizeCanvas, { passive: true });

            const drawCover = (img, zoom, offsetX, offsetY, alpha) => {
                if (!img.complete || !img.naturalWidth || alpha <= 0.005) return;
                const cw = window.innerWidth;
                const ch = window.innerHeight;
                const iw = img.naturalWidth;
                const ih = img.naturalHeight;
                const baseScale = Math.max(cw / iw, ch / ih) * zoom;
                const dw = iw * baseScale;
                const dh = ih * baseScale;
                const dx = (cw - dw) * 0.5 + offsetX;
                const dy = (ch - dh) * 0.5 + offsetY;
                ctx.save();
                ctx.globalAlpha = clamp(alpha, 0, 1);
                ctx.drawImage(img, dx, dy, dw, dh);
                ctx.restore();
            };

            let targetProgress = 0;
            let smoothProgress = 0;

            const updateTarget = () => {
                const rect = track.getBoundingClientRect();
                const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
                targetProgress = clamp(-rect.top / maxScroll, 0, 1);
                header.classList.toggle('scrolled', window.scrollY > 40);
            };
            window.addEventListener('scroll', updateTarget, { passive: true });
            updateTarget();

            // Scene fade windows [startIn, fullStart, fullEnd, endOut]
            const windows = [
                [-0.08, 0.0, 0.14, 0.21],
                [0.19, 0.25, 0.35, 0.42],
                [0.40, 0.46, 0.55, 0.62],
                [0.60, 0.66, 0.75, 0.82],
                [0.80, 0.86, 0.94, 1.02]
            ];

            let lastTime = performance.now();
            const tick = now => {
                const dt = Math.min(0.05, (now - lastTime) * 0.001);
                lastTime = now;

                smoothProgress += (targetProgress - smoothProgress) * (reduceMotion ? 1 : 0.09);
                const p = clamp(smoothProgress, 0, 1);

                // Optional video scrubbing mode
                if (useVideo && videoReady) {
                    const desired = p * Math.max(0, video.duration - 0.05);
                    if (Math.abs(video.currentTime - desired) > 0.015) {
                        video.currentTime = video.currentTime + (desired - video.currentTime) * 0.18;
                    }
                } else {
                    const cw = window.innerWidth;
                    const ch = window.innerHeight;
                    ctx.fillStyle = '#050505';
                    ctx.fillRect(0, 0, cw, ch);

                    // Continuous 5-act keyframe cross-dissolve + gentle Ken Burns zoom
                    const segCount = 4; // 5 scenes -> 4 transitions
                    const scaled = p * segCount;
                    const idx = Math.min(segCount - 1, Math.floor(scaled));
                    const localT = clamp(scaled - idx, 0, 1);
                    const eased = localT * localT * (3 - 2 * localT); // smoothstep

                    const zoomFor = (i, progress) => {
                        if (i === 0) return 1.02 + progress * 0.18;
                        if (i === 1) return 1.24 + progress * 0.16; // close-up molar scan
                        if (i === 2) return 1.04 + progress * 0.14;
                        if (i === 3) return 1.06 + progress * 0.12;
                        return 1.02 + progress * 0.1;
                    };

                    drawCover(frames[idx], zoomFor(idx, p), (p - 0.5) * -18, 0, 1 - eased);
                    drawCover(frames[idx + 1], zoomFor(idx + 1, p), (p - 0.5) * 14, 0, eased);

                    // Act 2 refined champagne-gold precision scan beam over the porcelain molar
                    const scanStrength = Math.max(0, 1 - Math.abs(p - 0.28) / 0.13);
                    if (scanStrength > 0.02) {
                        const scanY = ch * (0.28 + ((p - 0.15) / 0.26) * 0.44);
                        const grad = ctx.createLinearGradient(0, scanY - 46, 0, scanY + 46);
                        grad.addColorStop(0, 'rgba(200,164,100,0)');
                        grad.addColorStop(0.5, \`rgba(228,201,146,\${(0.28 * scanStrength).toFixed(3)})\`);
                        grad.addColorStop(1, 'rgba(200,164,100,0)');
                        ctx.fillStyle = grad;
                        ctx.fillRect(0, scanY - 46, cw, 92);

                        ctx.strokeStyle = \`rgba(228,201,146,\${(0.52 * scanStrength).toFixed(3)})\`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(cw * 0.34, scanY);
                        ctx.lineTo(cw * 0.66, scanY);
                        ctx.stroke();
                    }

                    // Volumetric champagne-gold dust motes
                    if (!reduceMotion) {
                        const tSec = now * 0.001;
                        for (let i = 0; i < dust.length; i++) {
                            const d = dust[i];
                            const py = ((d.y - tSec * d.speedY - p * 0.35) % 1 + 1) % 1;
                            const px = ((d.x + Math.sin(tSec * 0.4 + d.phase) * 0.015) % 1 + 1) % 1;
                            ctx.fillStyle = \`rgba(228,201,146,\${(d.alpha * (0.65 + 0.35 * Math.sin(tSec + d.phase))).toFixed(3)})\`;
                            ctx.beginPath();
                            ctx.arc(px * cw, py * ch, d.r, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    }
                }

                // Update 5 alternating scene text blocks
                let activeIdx = 0;
                scenes.forEach((el, i) => {
                    const [a, b, c, d] = windows[i];
                    let op = 0;
                    if (p >= a && p <= b) op = clamp((p - a) / Math.max(0.001, b - a), 0, 1);
                    else if (p > b && p < c) op = 1;
                    else if (p >= c && p <= d) op = clamp(1 - (p - c) / Math.max(0.001, d - c), 0, 1);
                    const yOff = (1 - op) * (p < b ? 24 : -18);
                    el.style.opacity = op.toFixed(3);
                    el.style.transform = \`translate3d(0, \${yOff.toFixed(1)}px, 0)\`;
                    if (op > 0.45) activeIdx = i;
                });

                dots.forEach((dot, i) => dot.classList.toggle('active', i === activeIdx));
                progressBar.style.width = (p * 100).toFixed(2) + '%';
                scrollCue.style.opacity = p < 0.08 ? String(clamp(1 - p / 0.08, 0, 1)) : '0';

                // Smooth black-burgundy ending veil blending into #services
                endingVeil.style.opacity = p > 0.90 ? clamp((p - 0.90) / 0.10, 0, 0.96).toFixed(3) : '0';

                requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        }

        // ---------- Data Loading (Services, Dentists, Settings) ----------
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
                const fullName = c.clinicName || 'SmileCraft Dental Studio';
                const shortBrand = fullName.replace(/\\s+Dental\\s+Studio$/i, '') || fullName;
                document.title = fullName + ' | Luxury Cosmetic Dentistry & Booking';
                document.getElementById('clinic-brand-name').textContent = shortBrand;
                document.getElementById('footer-clinic-name').textContent = shortBrand;
                document.getElementById('footer-copyright-name').textContent = fullName;
                document.getElementById('clinic-about-text').textContent = stripEmoji(c.about) || 'Compassionate, modern dental care tailored calmly around the whole family.';
                document.getElementById('clinic-address').textContent = c.address || 'Bahria Town Phase 8, Rawalpindi, Pakistan';
                document.getElementById('footer-clinic-address').textContent = c.address || 'Bahria Town Phase 8, Rawalpindi, Pakistan';
                document.getElementById('clinic-phone').textContent = c.phone || 'Please contact us';
                document.getElementById('clinic-email').textContent = c.email || 'Please contact us';
                document.getElementById('clinic-hours').textContent = c.hours || 'Monday-Saturday, 9:00 AM-8:00 PM';
            } catch { /* fallback defaults stay visible */ }
        }

        async function initData() {
            try {
                const sRes = await fetch('/api/services').then(r => r.json());
                if (sRes.success && Array.isArray(sRes.data)) {
                    servicesCache = sRes.data;
                    const kickers = ['Signature Care', 'Aesthetic Glow', 'Restorative Craft'];
                    document.getElementById('services-grid').innerHTML = servicesCache.length ? servicesCache.map((s, idx) => {
                        const img = resolveServiceImage(s);
                        return \`<article class="editorial-card" data-tone="\${idx % 3}">
                            <div class="card-media">
                                <img src="\${escapeHtml(img)}" alt="\${escapeHtml(s.name)}" loading="lazy" onerror="this.style.display='none'">
                            </div>
                            <div class="card-foot">
                                <span class="card-kicker">\${kickers[idx % 3]}</span>
                                <h3>\${escapeHtml(s.name)}</h3>
                                <p>\${escapeHtml(s.description || 'Personalized modern dental treatment.')}</p>
                                <div class="card-meta">
                                    <div class="card-price-stack">
                                        <span class="card-price">PKR \${Number(s.price || 0).toLocaleString('en-PK')}</span>
                                        <span class="card-dur">\${Number(s.duration || 30)} min</span>
                                    </div>
                                    <button type="button" class="text-link" onclick="openBooking('\${escapeHtml(s._id)}')">Discover &rarr;</button>
                                </div>
                            </div>
                        </article>\`;
                    }).join('') : '<div class="editorial-card" style="padding:28px;">No treatments available right now.</div>';

                    document.getElementById('b-services').innerHTML = servicesCache.map(s =>
                        \`<label>
                            <input type="radio" name="service" value="\${escapeHtml(s._id)}">
                            <div class="radio-card">
                                <span><strong>\${escapeHtml(s.name)}</strong><br><small style="color:var(--ivory-muted);">\${Number(s.duration || 30)} minutes</small></span>
                                <strong style="color:var(--gold-bright);font-family:var(--serif);font-size:1.15rem;">PKR \${Number(s.price || 0).toLocaleString('en-PK')}</strong>
                            </div>
                        </label>\`
                    ).join('');
                } else throw new Error(sRes.message || 'Services unavailable');
            } catch (e) {
                document.getElementById('services-grid').innerHTML = \`<div class="editorial-card" style="padding:28px;"><h3>Treatments temporarily unavailable</h3><p style="color:var(--ivory-soft);margin:8px 0 16px;">\${escapeHtml(e.message)}</p><button type="button" class="btn btn-outline btn-sm" onclick="initData()">Try again</button></div>\`;
            }

            try {
                const dRes = await fetch('/api/dentists').then(r => r.json());
                if (dRes.success && Array.isArray(dRes.data)) {
                    dentistsCache = dRes.data;
                    document.getElementById('dentists-grid').innerHTML = dentistsCache.length ? dentistsCache.map(d => {
                        const img = resolveDentistImage(d);
                        return \`<article class="specialist-card">
                            <div class="avatar-ring">
                                <img src="\${escapeHtml(img)}" alt="\${escapeHtml(d.name)}" loading="lazy" onerror="this.style.display='none'">
                            </div>
                            <h3>\${escapeHtml(d.name)}</h3>
                            <span class="role-pill">\${escapeHtml(d.specialty)}</span>
                            \${d.qualifications ? \`<p class="specialist-meta">\${escapeHtml(d.qualifications)}</p>\` : ''}
                            \${d.experience ? \`<p class="specialist-meta">\${escapeHtml(d.experience)}</p>\` : ''}
                            \${d.description ? \`<p class="specialist-desc">\${escapeHtml(d.description)}</p>\` : ''}
                            <div class="btn-spacer"></div>
                            <button type="button" class="btn btn-outline btn-sm" style="width:100%;" onclick="openBooking(null,'\${escapeHtml(d._id)}')">Book Consultation</button>
                        </article>\`;
                    }).join('') : '<div class="specialist-card">No specialists available right now.</div>';

                    document.getElementById('b-dentists').innerHTML = dentistsCache.map(d =>
                        \`<label>
                            <input type="radio" name="dentist" value="\${escapeHtml(d._id)}">
                            <div class="radio-card">
                                <span><strong>\${escapeHtml(d.name)}</strong><br><small style="color:var(--ivory-muted);">\${escapeHtml(d.specialty)}</small></span>
                                <i data-lucide="chevron-right" style="width:16px;height:16px;color:var(--gold);"></i>
                            </div>
                        </label>\`
                    ).join('');
                } else throw new Error(dRes.message || 'Dentists unavailable');
            } catch (e) {
                document.getElementById('dentists-grid').innerHTML = \`<div class="specialist-card"><h3>Specialists temporarily unavailable</h3><p style="color:var(--ivory-soft);margin:8px 0 16px;">\${escapeHtml(e.message)}</p><button type="button" class="btn btn-outline btn-sm" onclick="initData()">Try again</button></div>\`;
            }

            if (window.lucide) lucide.createIcons();
        }

        // ---------- AI Concierge ----------
        const addChatMessage = (text, who) => {
            const box = document.getElementById('clinic-chat-messages');
            const div = document.createElement('div');
            div.className = 'chat-msg ' + who;
            div.textContent = text;
            box.appendChild(div);
            box.scrollTop = box.scrollHeight;
        };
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
        const sendChat = async msg => {
            if (!msg) return;
            addChatMessage(msg, 'user');
            try {
                const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: msg }) }).then(x => x.json());
                addChatMessage(r.reply || r.message || 'Sorry, chat is temporarily unavailable.', 'bot');
            } catch {
                addChatMessage('Sorry, chat is temporarily unavailable. Please contact the clinic directly.', 'bot');
            }
        };
        document.getElementById('clinic-chat-form').onsubmit = e => {
            e.preventDefault();
            const input = document.getElementById('clinic-chat-input');
            const msg = input.value.trim();
            input.value = '';
            sendChat(msg);
        };
        document.querySelectorAll('.qchip[data-q]').forEach(btn => { btn.onclick = () => sendChat(btn.dataset.q); });

        // ---------- Booking Modal ----------
        const stepLabels = {
            1: 'Step 1 of 4 — Choose a treatment',
            2: 'Step 2 of 4 — Choose a specialist',
            3: 'Step 3 of 4 — Select date & available time slot',
            4: 'Step 4 of 4 — Enter your contact details',
            5: 'Confirmed — Appointment request received'
        };
        const showStep = n => {
            document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
            document.getElementById('step' + n).classList.add('active');
            document.getElementById('booking-step-label').textContent = stepLabels[n] || '';
            for (let i = 1; i <= 4; i++) document.getElementById('dot' + i).classList.toggle('active', i <= Math.min(n, 4));
            clearAlert('booking-alert');
            if (window.lucide) lucide.createIcons();
        };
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
                document.getElementById('b-slots-status').textContent = 'Choose a date to inspect available slots.';
                showStep(1);
            }, 260);
        };
        document.getElementById('booking-modal').addEventListener('click', e => { if (e.target.id === 'booking-modal') window.closeBooking(); });
        window.addEventListener('keydown', e => { if (e.key === 'Escape') { window.closeBooking(); window.closeDrawer(); } });

        window.nextStep = current => {
            if (current === 1) {
                const s = document.querySelector('input[name="service"]:checked');
                if (!s) return showAlert('booking-alert', 'Please select a treatment to continue.');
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
                    '<strong>' + escapeHtml(svc ? svc.name : 'Treatment') + '</strong> with <strong>' + escapeHtml(doc ? doc.name : 'Specialist') +
                    '</strong><br>' + escapeHtml(dateVal) + ' at <strong>' + escapeHtml(timeVal) + '</strong>' +
                    (svc ? ' &bull; PKR ' + Number(svc.price || 0).toLocaleString('en-PK') : '');
            }
            showStep(current + 1);
        };
        window.prevStep = current => showStep(current - 1);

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
                    status.textContent = res.data.length ? res.data.length + ' slots available:' : 'No slots available on this date. Please choose another day.';
                    container.innerHTML = res.data.map(t => \`<button type="button" class="time-slot" onclick="selectTime(this, '\${escapeHtml(t)}')">\${escapeHtml(t)}</button>\`).join('');
                } else status.textContent = res.message || 'Could not load slots.';
            } catch {
                status.textContent = 'Network error checking slots.';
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
                document.getElementById('copy-ref-btn').textContent = 'Copied';
                setTimeout(() => document.getElementById('copy-ref-btn').textContent = 'Copy', 1800);
            }).catch(() => {});
        };

        document.getElementById('booking-form').onsubmit = async e => {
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
                } else showAlert('booking-alert', res.message || 'Could not complete booking.');
            } catch {
                showAlert('booking-alert', 'Network error while booking. Please try again.');
            } finally {
                btn.textContent = 'Confirm Request';
                btn.disabled = false;
            }
        };

        // ---------- Contact Form ----------
        document.getElementById('contact-form').onsubmit = async e => {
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
                const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }).then(x => x.json());
                if (r.success) {
                    showAlert('contact-alert', 'Thank you. Your inquiry has been received and our team will respond shortly.', 'success');
                    e.target.reset();
                } else showAlert('contact-alert', r.message || 'Could not send message.');
            } catch {
                showAlert('contact-alert', 'Network error sending message.');
            } finally {
                btn.disabled = false;
                btn.textContent = 'Send Message';
            }
        };

        // ---------- Boot ----------
        window.addEventListener('DOMContentLoaded', () => {
            if (window.lucide) lucide.createIcons();
            initCinemaEngine();
            loadClinicSettings();
            initData();
        });
    </script>
</body>
</html>`;
