module.exports = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SmileCraft Dental Studio | Interactive 3D &amp; Cinematic Dental Care</title>
    <meta name="description" content="Modern family and cosmetic dental studio with scroll-driven cinematic storytelling, transparent PKR pricing, real-time online booking, and a 24/7 AI assistant.">
    <script src="https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js" defer></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">
    <style>
        :root {
            --primary: #6D5DF6;
            --primary-dark: #4F3FE0;
            --primary-soft: #EEF2FF;
            --sky: #38BDF8;
            --sky-dark: #0284C7;
            --mint: #10B981;
            --mint-soft: #D1FAE5;
            --mint-ink: #065F46;
            --bg: #F6F7FC;
            --surface: #FFFFFF;
            --ink: #0F172A;
            --ink-soft: #475569;
            --ink-muted: #64748B;
            --border: rgba(15, 23, 42, 0.08);
            --cinema-bg-1: #0B1026;
            --cinema-bg-2: #121B3D;
            --shadow-lg: 0 24px 60px rgba(30, 27, 75, 0.12), 0 8px 20px rgba(30, 27, 75, 0.06);
            --shadow-md: 0 12px 30px rgba(30, 27, 75, 0.08), 0 3px 8px rgba(30, 27, 75, 0.04);
            --radius-xl: 28px;
            --radius-lg: 20px;
            --radius-md: 14px;
            --ease-lux: cubic-bezier(0.22, 1, 0.36, 1);
            --font-display: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
            --font-body: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; background: var(--bg); }
        body {
            font-family: var(--font-body);
            background: var(--bg);
            color: var(--ink);
            overflow-x: clip;
            line-height: 1.58;
            -webkit-font-smoothing: antialiased;
        }
        h1, h2, h3, h4 { font-family: var(--font-display); color: var(--ink); letter-spacing: -0.025em; }
        img { max-width: 100%; display: block; }
        a { color: inherit; text-decoration: none; }
        button { font-family: inherit; }

        /* Icon alignment helper */
        .ico { width: 16px; height: 16px; flex-shrink: 0; }
        .ico-sm { width: 14px; height: 14px; flex-shrink: 0; }
        .ico-md { width: 20px; height: 20px; flex-shrink: 0; }

        /* Ambient backdrop blobs for light sections */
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
            filter: blur(88px);
            opacity: 0.32;
            animation: drift 16s ease-in-out infinite alternate;
        }
        .blob.b1 { width: 460px; height: 460px; background: #A5B4FC; top: 45%; right: -120px; }
        .blob.b2 { width: 380px; height: 380px; background: #7DD3FC; top: 68%; left: -120px; animation-delay: -6s; }
        .blob.b3 { width: 340px; height: 340px; background: #6EE7B7; bottom: 4%; right: 10%; opacity: 0.22; animation-delay: -10s; }
        @keyframes drift {
            from { transform: translate(0, 0) scale(1); }
            to { transform: translate(28px, -22px) scale(1.05); }
        }

        /* Dual-mode Adaptive Fixed Header (transparent white over cinema -> frosted white glass over light sections) */
        header.site-header {
            position: fixed;
            top: 0; left: 0; right: 0;
            z-index: 400;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 15px 5%;
            background: rgba(11, 16, 38, 0.28);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            transition: background 0.35s var(--ease-lux), border-color 0.35s var(--ease-lux), color 0.35s var(--ease-lux), box-shadow 0.35s var(--ease-lux);
        }
        header.site-header .brand-name { color: #FFFFFF; }
        header.site-header .nav-links a { color: rgba(241, 245, 249, 0.85); }
        header.site-header .nav-links a:hover { color: #FFFFFF; }
        header.site-header .menu-btn { background: rgba(255,255,255,0.12); border-color: rgba(255,255,255,0.22); color: #fff; }

        header.site-header.light-nav {
            background: rgba(255, 255, 255, 0.88);
            backdrop-filter: blur(18px);
            -webkit-backdrop-filter: blur(18px);
            border-bottom-color: var(--border);
            box-shadow: 0 6px 24px rgba(15, 23, 42, 0.05);
        }
        header.site-header.light-nav .brand-name { color: var(--ink); }
        header.site-header.light-nav .nav-links a { color: var(--ink-soft); }
        header.site-header.light-nav .nav-links a:hover { color: var(--primary); }
        header.site-header.light-nav .menu-btn { background: #fff; border-color: var(--border); color: var(--ink); }

        .brand {
            display: flex;
            align-items: center;
            gap: 10px;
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
            box-shadow: 0 8px 20px rgba(109, 93, 246, 0.38);
            flex-shrink: 0;
        }
        .brand-name {
            font-family: var(--font-display);
            font-size: 1.12rem;
            font-weight: 800;
            letter-spacing: -0.02em;
            transition: color 0.3s;
        }
        .nav-links { display: flex; align-items: center; gap: 24px; }
        .nav-links a {
            font-size: 0.9rem;
            font-weight: 500;
            white-space: nowrap;
            transition: color 0.2s;
        }
        .nav-right { display: flex; align-items: center; gap: 10px; }
        .menu-btn {
            display: none;
            width: 40px; height: 40px;
            border-radius: 12px;
            border: 1px solid var(--border);
            cursor: pointer;
            place-items: center;
            transition: 0.25s;
        }
        .mobile-drawer {
            position: fixed;
            inset: 0;
            z-index: 450;
            background: rgba(255, 255, 255, 0.97);
            backdrop-filter: blur(18px);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 20px;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.3s var(--ease-lux);
        }
        .mobile-drawer.open { opacity: 1; pointer-events: auto; }
        .mobile-drawer a {
            font-family: var(--font-display);
            font-size: 1.5rem;
            font-weight: 700;
            color: var(--ink);
            display: inline-flex;
            align-items: center;
            gap: 10px;
        }
        .mobile-drawer .close-drawer {
            position: absolute;
            top: 18px; right: 5%;
            width: 42px; height: 42px;
            border-radius: 12px;
            background: #F1F5F9;
            border: 1px solid var(--border);
            color: var(--ink);
            cursor: pointer;
            display: grid;
            place-items: center;
        }

        /* Signature Buttons */
        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            border: none;
            border-radius: 999px;
            padding: 13px 24px;
            font-family: var(--font-display);
            font-weight: 700;
            font-size: 0.92rem;
            cursor: pointer;
            transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease, border-color 0.2s ease;
        }
        .btn-primary {
            background: linear-gradient(135deg, var(--primary) 0%, #5B8DEF 100%);
            color: #fff;
            box-shadow: 0 10px 26px rgba(109, 93, 246, 0.35), inset 0 1px 0 rgba(255,255,255,0.28);
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 14px 32px rgba(109, 93, 246, 0.45); }
        .btn-primary:active { transform: scale(0.98); }
        .btn-secondary {
            background: rgba(255, 255, 255, 0.92);
            color: var(--ink);
            border: 1px solid rgba(15, 23, 42, 0.12);
            box-shadow: 0 6px 18px rgba(15, 23, 42, 0.05);
        }
        .btn-secondary:hover { transform: translateY(-2px); border-color: var(--primary); color: var(--primary); }
        .btn-glass-light {
            background: rgba(255, 255, 255, 0.14);
            color: #FFFFFF;
            border: 1px solid rgba(255, 255, 255, 0.32);
            backdrop-filter: blur(10px);
        }
        .btn-glass-light:hover { background: rgba(255, 255, 255, 0.24); transform: translateY(-2px); }
        .btn-sm { padding: 10px 18px; font-size: 0.85rem; }

        /* ==========================================
           SCROLL-DRIVEN CINEMATIC HERO (620vh)
           Indigo / Sky / Mint luxury glow composited seamlessly!
           ========================================== */
        .cinema-track {
            position: relative;
            height: 620vh;
            background: var(--cinema-bg-1);
            z-index: 2;
        }
        .cinema-sticky {
            position: sticky;
            top: 0;
            width: 100%;
            height: 100vh;
            height: 100svh;
            overflow: hidden;
            background:
                radial-gradient(ellipse at 50% 30%, rgba(109, 93, 246, 0.28) 0%, rgba(18, 27, 61, 0.92) 48%, #0B1026 100%);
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

        .cinema-vignette {
            position: absolute;
            inset: 0;
            pointer-events: none;
            z-index: 2;
            background:
                radial-gradient(ellipse at 50% 50%, rgba(11,16,38,0) 30%, rgba(11,16,38,0.52) 86%, rgba(11,16,38,0.82) 100%),
                linear-gradient(180deg, rgba(11,16,38,0.42) 0%, rgba(11,16,38,0) 18%, rgba(11,16,38,0) 80%, rgba(11,16,38,0.72) 100%);
        }
        /* Seamless indigo -> airy light theme transition at bottom of scroll hero */
        .cinema-ending-veil {
            position: absolute;
            inset: 0;
            pointer-events: none;
            z-index: 3;
            background: linear-gradient(180deg, #EEF2FF 0%, #F6F7FC 60%, #F6F7FC 100%);
            opacity: 0;
            will-change: opacity;
        }

        /* Alternating Story Scenes */
        .scene-layer { position: absolute; inset: 0; z-index: 5; pointer-events: none; }
        .scene {
            position: absolute;
            max-width: 400px;
            opacity: 0;
            transform: translate3d(0, 26px, 0);
            will-change: opacity, transform;
            pointer-events: none;
        }
        .scene.interactive { pointer-events: auto; }
        .scene-left { left: 6%; top: 50%; margin-top: -120px; text-align: left; }
        .scene-right { right: 6%; top: 45%; margin-top: -120px; text-align: right; }
        .scene-left-low { left: 6%; top: 55%; margin-top: -115px; text-align: left; }
        .scene-right-mid { right: 6%; top: 50%; margin-top: -115px; text-align: right; }
        .scene-pill {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 7px 14px;
            border-radius: 999px;
            background: rgba(109, 93, 246, 0.24);
            border: 1px solid rgba(165, 180, 252, 0.42);
            color: #E0E7FF;
            font-size: 0.74rem;
            font-weight: 700;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            margin-bottom: 16px;
            backdrop-filter: blur(8px);
        }
        .scene-pill.sky { background: rgba(14, 165, 233, 0.22); border-color: rgba(125, 211, 252, 0.45); color: #E0F2FE; }
        .scene-pill.mint { background: rgba(16, 185, 129, 0.22); border-color: rgba(110, 231, 183, 0.45); color: #D1FAE5; }
        .scene h1, .scene h2 {
            font-size: clamp(2.15rem, 3.8vw, 3.45rem);
            line-height: 1.06;
            font-weight: 800;
            color: #FFFFFF;
            text-shadow: 0 12px 36px rgba(0, 0, 0, 0.55);
            margin-bottom: 14px;
        }
        .grad-hero {
            background: linear-gradient(135deg, #A5B4FC 0%, #38BDF8 55%, #34D399 100%);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }
        .scene p {
            color: rgba(226, 232, 240, 0.92);
            font-size: 0.98rem;
            line-height: 1.62;
            text-shadow: 0 6px 24px rgba(0, 0, 0, 0.6);
        }
        .scene-cta { margin-top: 22px; display: flex; gap: 12px; flex-wrap: wrap; }

        /* Chapter Rail & Slim Progress Bar */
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
            width: 8px; height: 8px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            border: 1px solid rgba(165, 180, 252, 0.45);
            cursor: pointer;
            padding: 0;
            transition: transform 0.25s, background 0.25s;
        }
        .chapter-dot.active {
            transform: scale(1.45);
            background: linear-gradient(135deg, var(--primary), var(--sky));
            border-color: #fff;
        }
        .cinema-progress-bar {
            position: absolute;
            left: 0; bottom: 0;
            height: 3px;
            width: 0%;
            background: linear-gradient(90deg, var(--primary), var(--sky), var(--mint));
            z-index: 7;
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
            gap: 8px;
            color: rgba(226, 232, 240, 0.9);
            font-size: 0.7rem;
            font-weight: 600;
            letter-spacing: 0.2em;
            text-transform: uppercase;
            transition: opacity 0.35s;
        }
        .scroll-cue-pill {
            width: 24px; height: 38px;
            border-radius: 999px;
            border: 1.5px solid rgba(165, 180, 252, 0.6);
            display: flex;
            justify-content: center;
            padding-top: 7px;
        }
        .scroll-cue-dot {
            width: 4px; height: 8px;
            border-radius: 999px;
            background: var(--sky);
            animation: wheel 1.8s ease-in-out infinite;
        }
        @keyframes wheel {
            0%, 100% { transform: translateY(0); opacity: 1; }
            65% { transform: translateY(10px); opacity: 0.25; }
        }

        /* ==========================================
           LIGHT-THEME SECTIONS (Signature Palette!)
           ========================================== */
        .trust-strip {
            position: relative;
            z-index: 12;
            max-width: 1180px;
            margin: -34px auto 12px;
            padding: 0 5%;
        }
        .trust-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
        .trust-item {
            background: rgba(255, 255, 255, 0.96);
            border: 1px solid var(--border);
            border-radius: 20px;
            padding: 18px 20px;
            display: flex;
            align-items: center;
            gap: 14px;
            box-shadow: var(--shadow-md);
        }
        .trust-item strong { display: block; font-size: 1rem; font-family: var(--font-display); color: var(--ink); }
        .trust-item span { font-size: 0.79rem; color: var(--ink-soft); }
        .info-icon {
            width: 42px; height: 42px;
            border-radius: 13px;
            background: rgba(109, 93, 246, 0.11);
            color: var(--primary);
            display: grid;
            place-items: center;
            flex-shrink: 0;
        }
        .info-icon.mint { background: rgba(16, 185, 129, 0.12); color: var(--mint); }
        .info-icon.sky { background: rgba(14, 165, 233, 0.12); color: var(--sky-dark); }
        .info-icon.amber { background: rgba(245, 158, 11, 0.14); color: #D97706; }

        section.band {
            position: relative;
            z-index: 10;
            padding: 84px 5%;
            background: transparent;
        }
        section.band-alt {
            background: linear-gradient(180deg, rgba(255,255,255,0.72), rgba(238,242,255,0.68));
        }
        .container { max-width: 1200px; margin: 0 auto; }
        .section-head { text-align: center; max-width: 650px; margin: 0 auto 48px; }
        .section-tag {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            font-size: 0.74rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: var(--primary-dark);
            background: rgba(109, 93, 246, 0.1);
            border: 1px solid rgba(109, 93, 246, 0.18);
            padding: 6px 14px;
            border-radius: 999px;
            margin-bottom: 12px;
        }
        .section-title { font-size: clamp(1.95rem, 3.3vw, 2.75rem); margin-bottom: 10px; line-height: 1.12; font-weight: 800; }
        .section-sub { color: var(--ink-soft); font-size: 0.98rem; }
        .grad-text {
            background: linear-gradient(135deg, var(--primary) 0%, #0EA5E9 58%, var(--mint) 100%);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }

        .card-3d {
            background: rgba(255, 255, 255, 0.94);
            border: 1px solid rgba(255, 255, 255, 0.96);
            border-radius: var(--radius-xl);
            padding: 26px;
            box-shadow: var(--shadow-md);
            transition: transform 0.35s var(--ease-lux), box-shadow 0.35s var(--ease-lux);
        }
        .card-3d:hover { transform: translateY(-5px); box-shadow: var(--shadow-lg); }

        .reveal {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s var(--ease-lux), transform 0.6s var(--ease-lux);
        }
        .reveal.visible { opacity: 1; transform: translateY(0); }

        /* Treatments Grid */
        .collection-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 26px; }
        .service-card {
            display: flex;
            flex-direction: column;
            border-radius: 26px;
            overflow: hidden;
            background: #fff;
            border: 1px solid var(--border);
            box-shadow: var(--shadow-md);
            transition: transform 0.35s var(--ease-lux), box-shadow 0.35s var(--ease-lux), border-color 0.35s;
        }
        .service-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); border-color: rgba(109,93,246,0.3); }
        .card-media { height: 220px; overflow: hidden; background: linear-gradient(135deg, #EEF2FF, #E0F2FE); position: relative; }
        .card-media img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s var(--ease-lux); }
        .service-card:hover .card-media img { transform: scale(1.06); }
        .card-body { padding: 24px; display: flex; flex-direction: column; flex: 1; }
        .service-kicker {
            display: inline-flex;
            align-self: flex-start;
            align-items: center;
            gap: 6px;
            font-size: 0.7rem;
            font-weight: 700;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            padding: 4px 10px;
            border-radius: 999px;
            margin-bottom: 10px;
        }
        .service-kicker.indigo { background: rgba(109,93,246,0.1); color: var(--primary-dark); }
        .service-kicker.sky { background: rgba(14,165,233,0.11); color: var(--sky-dark); }
        .service-kicker.mint { background: var(--mint-soft); color: var(--mint-ink); }
        .card-body h3 { font-size: 1.24rem; margin-bottom: 6px; }
        .card-body p { color: var(--ink-soft); font-size: 0.9rem; flex: 1; }
        .card-meta {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin: 16px 0 18px;
            padding-top: 14px;
            border-top: 1px solid #F1F5F9;
        }
        .price-tag { font-weight: 800; color: var(--primary-dark); font-size: 1.12rem; font-family: var(--font-display); }
        .duration-tag {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            font-size: 0.76rem;
            font-weight: 600;
            color: var(--ink-soft);
            background: #F1F5F9;
            padding: 4px 10px;
            border-radius: 999px;
        }

        /* Split Before/After Slider */
        .split-grid { display: grid; grid-template-columns: 0.94fr 1.06fr; gap: 46px; align-items: center; }
        .bullet-list {
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 12px;
            margin: 22px 0 28px;
            color: var(--ink-soft);
            font-size: 0.94rem;
        }
        .bullet-list li { display: flex; align-items: center; gap: 10px; }
        .bullet-list i { color: var(--mint); flex-shrink: 0; }
        .compare-box {
            position: relative;
            width: 100%;
            height: 380px;
            border-radius: 28px;
            overflow: hidden;
            box-shadow: var(--shadow-lg);
            border: 4px solid #fff;
            user-select: none;
            background: #0F172A;
        }
        .compare-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
        .compare-before { filter: sepia(0.46) saturate(0.88) brightness(0.87) contrast(0.95); clip-path: inset(0 50% 0 0); }
        .compare-badge {
            position: absolute;
            top: 16px;
            padding: 6px 13px;
            border-radius: 999px;
            font-size: 0.72rem;
            font-weight: 700;
            color: #fff;
            background: rgba(15, 23, 42, 0.72);
            backdrop-filter: blur(8px);
            z-index: 3;
        }
        .compare-badge.left { left: 16px; }
        .compare-badge.right { right: 16px; background: linear-gradient(135deg, var(--primary), #0EA5E9); }
        .compare-line { position: absolute; top: 0; bottom: 0; left: 50%; width: 3px; background: #fff; box-shadow: 0 0 14px rgba(0,0,0,0.35); z-index: 4; pointer-events: none; }
        .compare-handle {
            position: absolute;
            top: 50%; left: 50%;
            transform: translate(-50%, -50%);
            width: 44px; height: 44px;
            border-radius: 50%;
            background: #fff;
            color: var(--primary);
            box-shadow: 0 8px 22px rgba(0,0,0,0.28);
            display: grid;
            place-items: center;
            z-index: 5;
            pointer-events: none;
        }
        #compare-range { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: ew-resize; z-index: 6; }

        /* Specialists 4-col / 2x2 / 1-col */
        .specialists-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; }
        .specialist-card {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            padding: 28px 20px 24px;
            background: rgba(255, 255, 255, 0.96);
            border: 1px solid var(--border);
            border-radius: 26px;
            box-shadow: var(--shadow-md);
            transition: transform 0.35s var(--ease-lux), box-shadow 0.35s var(--ease-lux);
        }
        .specialist-card:hover { transform: translateY(-5px); box-shadow: var(--shadow-lg); }
        .dentist-avatar {
            width: 112px; height: 112px;
            border-radius: 50%;
            padding: 4px;
            background: linear-gradient(135deg, var(--primary), var(--sky));
            margin-bottom: 16px;
            box-shadow: 0 12px 26px rgba(109, 93, 246, 0.24);
            overflow: hidden;
        }
        .dentist-avatar img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; object-position: center top; border: 3px solid #fff; }
        .specialist-card h3 { font-size: 1.12rem; margin-bottom: 8px; }
        .specialty-pill {
            display: inline-flex;
            align-self: center;
            align-items: center;
            gap: 5px;
            background: var(--mint-soft);
            color: var(--mint-ink);
            font-weight: 700;
            font-size: 0.72rem;
            padding: 4px 11px;
            border-radius: 999px;
            margin-bottom: 10px;
        }
        .spec-meta { font-size: 0.83rem; color: var(--ink-muted); font-weight: 500; }
        .spec-desc { font-size: 0.86rem; color: var(--ink-soft); margin-top: 8px; }
        .btn-spacer { flex: 1; min-height: 16px; }

        /* Philosophy Layers */
        .layers-list { display: flex; flex-direction: column; gap: 16px; margin-top: 26px; }
        .layer-card {
            display: flex;
            gap: 16px;
            align-items: flex-start;
            padding: 20px;
            border-radius: 20px;
            background: rgba(255,255,255,0.92);
            border: 1px solid var(--border);
            box-shadow: 0 8px 22px rgba(15,23,42,0.04);
        }
        .layer-card h3 { font-size: 1.06rem; margin-bottom: 4px; }
        .layer-card p { font-size: 0.88rem; color: var(--ink-soft); }
        .sanctuary-frame {
            border-radius: 28px;
            overflow: hidden;
            border: 4px solid #fff;
            box-shadow: var(--shadow-lg);
        }
        .sanctuary-frame img { width: 100%; height: 430px; object-fit: cover; }

        /* Contact Section */
        .contact-grid { display: grid; grid-template-columns: 0.92fr 1.08fr; gap: 28px; }
        .info-row { display: flex; gap: 14px; align-items: flex-start; margin-bottom: 20px; }
        .info-row:last-child { margin-bottom: 0; }
        .info-row strong { display: block; font-size: 0.86rem; color: var(--ink); margin-bottom: 2px; }
        .info-row p { color: var(--ink-soft); font-size: 0.92rem; }
        .input {
            width: 100%;
            padding: 13px 15px;
            border: 1.5px solid #E2E8F0;
            border-radius: var(--radius-md);
            background: #F8FAFC;
            font-size: 0.94rem;
            font-family: inherit;
            color: var(--ink);
            outline: none;
            margin-bottom: 14px;
            transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
        }
        .input:focus { border-color: var(--primary); background: #fff; box-shadow: 0 0 0 4px rgba(109, 93, 246, 0.12); }
        .input-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .form-alert { padding: 11px 14px; border-radius: 12px; font-size: 0.87rem; font-weight: 500; margin-bottom: 14px; display: none; }
        .form-alert.error { display: block; background: #FEF2F2; color: #B91C1C; border: 1px solid #FECACA; }
        .form-alert.success { display: block; background: #ECFDF5; color: #047857; border: 1px solid #A7F3D0; }

        /* Chat Widget */
        #clinic-chat { position: fixed; right: 20px; bottom: 20px; z-index: 600; display: flex; flex-direction: column; align-items: flex-end; gap: 10px; }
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
        .chat-head-title { display: flex; align-items: center; gap: 10px; }
        .chat-head-icon { width: 34px; height: 34px; border-radius: 10px; background: rgba(255,255,255,0.2); display: grid; place-items: center; }
        .chat-head small { display: block; font-size: 0.72rem; opacity: 0.88; }
        .chat-body { height: 265px; overflow-y: auto; padding: 12px; background: #F8FAFC; display: flex; flex-direction: column; gap: 8px; }
        .chat-msg { padding: 9px 12px; border-radius: 14px; font-size: 0.86rem; line-height: 1.44; max-width: 88%; white-space: pre-wrap; overflow-wrap: anywhere; }
        .chat-msg.bot { background: #fff; border: 1px solid #E2E8F0; align-self: flex-start; border-bottom-left-radius: 4px; }
        .chat-msg.user { background: var(--primary); color: #fff; align-self: flex-end; border-bottom-right-radius: 4px; }
        .quick-chips { display: flex; flex-wrap: wrap; gap: 6px; padding: 8px 12px; background: #fff; border-top: 1px solid #F1F5F9; }
        .qchip {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            border: 1px solid #E2E8F0;
            background: #F8FAFC;
            color: var(--ink);
            border-radius: 999px;
            padding: 5px 10px;
            font-size: 0.74rem;
            font-weight: 600;
            cursor: pointer;
            transition: 0.15s;
        }
        .qchip:hover { border-color: var(--primary); color: var(--primary); background: #EEF2FF; }
        .chat-form { display: flex; gap: 8px; padding: 10px 12px; background: #fff; border-top: 1px solid #F1F5F9; }
        .chat-form .input { margin: 0; padding: 10px 12px; font-size: 0.88rem; }

        /* Booking Modal */
        #booking-modal {
            position: fixed;
            inset: 0;
            background: rgba(15, 23, 42, 0.58);
            backdrop-filter: blur(10px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 800;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.25s ease;
            padding: 16px;
        }
        #booking-modal.active { opacity: 1; pointer-events: auto; }
        .modal-card {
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
            top: 18px; right: 18px;
            width: 36px; height: 36px;
            border-radius: 50%;
            background: #F1F5F9;
            border: none;
            cursor: pointer;
            display: grid;
            place-items: center;
            color: var(--ink);
        }
        .stepper { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin: 14px 0 22px; }
        .step-dot { height: 5px; border-radius: 999px; background: #E2E8F0; transition: background 0.25s; }
        .step-dot.active { background: linear-gradient(90deg, var(--primary), var(--sky)); }
        .step { display: none; animation: stepIn 0.25s ease; }
        .step.active { display: block; }
        @keyframes stepIn { from { opacity: 0; transform: translateX(12px); } to { opacity: 1; transform: translateX(0); } }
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
        input[type="radio"]:checked + .radio-card { border-color: var(--primary); background: #EEF2FF; }
        .time-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(84px, 1fr)); gap: 8px; margin-top: 10px; }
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
        .summary-box { background: #EEF2FF; border: 1px solid #C7D2FE; border-radius: 14px; padding: 12px 14px; font-size: 0.86rem; color: var(--ink-soft); margin-bottom: 16px; }
        .summary-box strong { color: var(--ink); }
        .modal-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 18px; }

        /* Footer */
        footer {
            position: relative;
            z-index: 10;
            background: linear-gradient(155deg, #0F172A 0%, #1E1B4B 100%);
            color: #E2E8F0;
            padding: 58px 5% 26px;
            border-top-left-radius: 40px;
            border-top-right-radius: 40px;
            margin-top: 24px;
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
        .footer-brand { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }
        .footer-links { display: flex; gap: 20px; align-items: center; flex-wrap: wrap; font-size: 0.88rem; }
        .footer-links a { display: inline-flex; align-items: center; gap: 6px; color: #CBD5E1; transition: color 0.2s; }
        .footer-links a:hover { color: #fff; }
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
        @media (max-width: 1120px) {
            .specialists-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            .nav-links { gap: 16px; }
        }
        @media (max-width: 980px) {
            .nav-links, .nav-right .btn { display: none; }
            .menu-btn { display: grid; }
            .trust-grid { grid-template-columns: repeat(2, 1fr); }
            .collection-grid { grid-template-columns: 1fr; max-width: 520px; margin: 0 auto; }
            .split-grid, .contact-grid { grid-template-columns: 1fr; }
            .scene { left: 6% !important; right: 6% !important; top: auto !important; bottom: 92px !important; margin-top: 0 !important; max-width: 520px; text-align: left !important; }
            .scroll-cue { display: none; }
        }
        @media (max-width: 640px) {
            .cinema-track { height: 500vh; }
            .trust-grid, .specialists-grid { grid-template-columns: 1fr; }
            .input-pair { grid-template-columns: 1fr; }
            .compare-box, .sanctuary-frame img { height: 320px; }
            .modal-card { padding: 22px; }
            .chapter-rail { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
            html { scroll-behavior: auto; }
            .scroll-cue-dot, .blob { animation: none; }
            .reveal { transition: none; opacity: 1; transform: none; }
        }
    </style>
</head>
<body>
    <div class="ambient" aria-hidden="true">
        <div class="blob b1"></div>
        <div class="blob b2"></div>
        <div class="blob b3"></div>
    </div>

    <!-- Adaptive Fixed Header -->
    <header class="site-header" id="site-header">
        <a href="#" class="brand" id="clinic-brand">
            <span class="logo-badge"><i data-lucide="sparkles" class="ico-md"></i></span>
            <span class="brand-name" id="clinic-brand-name">SmileCraft Dental Studio</span>
        </a>
        <nav class="nav-links" aria-label="Primary navigation">
            <a href="#services">Services</a>
            <a href="#transform">Smile Studio</a>
            <a href="#dentists">Specialists</a>
            <a href="#philosophy">Philosophy</a>
            <a href="#contact">Contact</a>
        </nav>
        <div class="nav-right">
            <button type="button" class="btn btn-primary btn-sm" onclick="openBooking()">
                <i data-lucide="calendar-check" class="ico"></i> Book Appointment
            </button>
            <button type="button" class="menu-btn" id="menu-open" aria-label="Open menu">
                <i data-lucide="menu" class="ico-md"></i>
            </button>
        </div>
    </header>

    <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
        <button type="button" class="close-drawer" id="menu-close" aria-label="Close menu">
            <i data-lucide="x" class="ico-md"></i>
        </button>
        <a href="#services" onclick="closeDrawer()"><i data-lucide="sparkles" class="ico-md" style="color:var(--primary);"></i> Services</a>
        <a href="#transform" onclick="closeDrawer()"><i data-lucide="sun" class="ico-md" style="color:var(--sky-dark);"></i> Smile Studio</a>
        <a href="#dentists" onclick="closeDrawer()"><i data-lucide="users" class="ico-md" style="color:var(--mint);"></i> Specialists</a>
        <a href="#philosophy" onclick="closeDrawer()"><i data-lucide="layers" class="ico-md" style="color:var(--primary);"></i> Philosophy</a>
        <a href="#contact" onclick="closeDrawer()"><i data-lucide="mail" class="ico-md" style="color:var(--sky-dark);"></i> Contact</a>
        <button type="button" class="btn btn-primary" onclick="closeDrawer(); openBooking();">
            <i data-lucide="calendar-plus" class="ico"></i> Book Appointment
        </button>
    </div>

    <!-- SCROLL-DRIVEN CINEMATIC HERO (620vh) -->
    <section class="cinema-track" id="cinema-track" aria-label="Interactive scroll-driven dental story">
        <div class="cinema-sticky">
            <canvas id="cinema-canvas" aria-hidden="true"></canvas>
            <video id="cinema-video" muted playsinline preload="metadata" aria-hidden="true"></video>
            <div class="cinema-vignette" aria-hidden="true"></div>
            <div class="cinema-ending-veil" id="cinema-ending-veil" aria-hidden="true"></div>

            <!-- 5 Alternating Narrative Scenes with Crisp Lucide Icons -->
            <div class="scene-layer">
                <article class="scene scene-left" data-scene="0">
                    <span class="scene-pill"><i data-lucide="sparkles" class="ico-sm"></i> Interactive Digital Dentistry</span>
                    <h1>Precision begins with a <span class="grad-hero">confident</span> smile.</h1>
                    <p>Experience modern family &amp; cosmetic dentistry powered by calm diagnostics, instant online booking, and 24/7 AI support.</p>
                </article>

                <article class="scene scene-right" data-scene="1">
                    <span class="scene-pill sky"><i data-lucide="scan-line" class="ico-sm"></i> Digital Diagnostics</span>
                    <h2>Every contour <span class="grad-hero">mapped</span> in light.</h2>
                    <p>Optical 3D imaging and gentle scanning reveal the natural harmony beneath every tooth before treatment even begins.</p>
                </article>

                <article class="scene scene-left-low" data-scene="2">
                    <span class="scene-pill mint"><i data-lucide="smile" class="ico-sm"></i> Invisible Alignment</span>
                    <h2>Form shaped <span class="grad-hero">without</span> effort.</h2>
                    <p>Crystal-clear custom aligners sculpted for quiet confidence, smooth comfort, and predictable smile balance.</p>
                </article>

                <article class="scene scene-right-mid" data-scene="3">
                    <span class="scene-pill sky"><i data-lucide="sun" class="ico-sm"></i> Studio Radiance</span>
                    <h2>Light becomes <span class="grad-hero">confidence</span>.</h2>
                    <p>Calibrated laser whitening and ceramic artistry crafted to illuminate enamel while honoring natural warmth.</p>
                </article>

                <article class="scene scene-left interactive" data-scene="4">
                    <span class="scene-pill mint"><i data-lucide="shield-check" class="ico-sm"></i> Modern Sanctuary</span>
                    <h2>Calm care, built <span class="grad-hero">around you</span>.</h2>
                    <p>Private sterilized suites, trusted specialists, and conflict-free slot selection ready whenever you are.</p>
                    <div class="scene-cta">
                        <button type="button" class="btn btn-primary btn-sm" onclick="openBooking()">
                            <i data-lucide="calendar-plus" class="ico"></i> Book Appointment
                        </button>
                        <a href="#services" class="btn btn-glass-light btn-sm">
                            <i data-lucide="arrow-down-right" class="ico"></i> Explore Services
                        </a>
                    </div>
                </article>
            </div>

            <!-- Chapter Dots -->
            <div class="chapter-rail" aria-label="Story chapters">
                <button type="button" class="chapter-dot active" data-jump="0.06" aria-label="Scene 1: Digital Dentistry"></button>
                <button type="button" class="chapter-dot" data-jump="0.29" aria-label="Scene 2: Diagnostics"></button>
                <button type="button" class="chapter-dot" data-jump="0.50" aria-label="Scene 3: Aligners"></button>
                <button type="button" class="chapter-dot" data-jump="0.70" aria-label="Scene 4: Radiance"></button>
                <button type="button" class="chapter-dot" data-jump="0.88" aria-label="Scene 5: Sanctuary"></button>
            </div>

            <div class="scroll-cue" id="scroll-cue">
                <span>Scroll to explore</span>
                <div class="scroll-cue-pill"><div class="scroll-cue-dot"></div></div>
            </div>
            <div class="cinema-progress-bar" id="cinema-progress"></div>
        </div>
    </section>

    <!-- TRUST STRIP -->
    <div class="trust-strip reveal">
        <div class="trust-grid">
            <div class="trust-item">
                <div class="info-icon"><i data-lucide="calendar-clock" class="ico-md"></i></div>
                <div><strong>24/7 Booking</strong><span>Real-time conflict-free slots</span></div>
            </div>
            <div class="trust-item">
                <div class="info-icon mint"><i data-lucide="bot" class="ico-md"></i></div>
                <div><strong>AI FAQ Chat</strong><span>Instant pricing &amp; timings</span></div>
            </div>
            <div class="trust-item">
                <div class="info-icon sky"><i data-lucide="layout-dashboard" class="ico-md"></i></div>
                <div><strong>Admin Portal</strong><span>Manage patients &amp; gallery</span></div>
            </div>
            <div class="trust-item">
                <div class="info-icon amber"><i data-lucide="award" class="ico-md"></i></div>
                <div><strong>Modern Care</strong><span>Gentle family specialists</span></div>
            </div>
        </div>
    </div>

    <!-- SIGNATURE TREATMENTS -->
    <section id="services" class="band">
        <div class="container">
            <div class="section-head reveal">
                <span class="section-tag"><i data-lucide="sparkles" class="ico-sm"></i> Treatments</span>
                <h2 class="section-title">Our Signature <span class="grad-text">Dental Services</span></h2>
                <p class="section-sub">Transparent PKR pricing, clear durations, and instant online booking for every treatment.</p>
            </div>
            <div class="collection-grid" id="services-grid">
                <div class="card-3d"><p style="color:var(--ink-soft);">Loading services...</p></div>
            </div>
        </div>
    </section>

    <!-- BEFORE / AFTER SMILE SLIDER -->
    <section id="transform" class="band band-alt">
        <div class="container split-grid reveal">
            <div>
                <span class="section-tag"><i data-lucide="sun" class="ico-sm"></i> Visual Smile Preview</span>
                <h2 class="section-title">See the <span class="grad-text">Confidence</span> Difference</h2>
                <p class="section-sub">Drag the slider to compare natural tone against studio brightening. Our cosmetic specialists tailor every smile makeover around comfort and facial harmony.</p>
                <ul class="bullet-list">
                    <li><i data-lucide="check-circle-2" class="ico"></i> Digital treatment planning &amp; clear estimates</li>
                    <li><i data-lucide="check-circle-2" class="ico"></i> Gentle, pain-minimized clinical procedures</li>
                    <li><i data-lucide="check-circle-2" class="ico"></i> Transparent follow-up scheduling online</li>
                </ul>
                <button type="button" class="btn btn-primary" onclick="openBooking()">
                    <i data-lucide="calendar-plus" class="ico"></i> Book a Smile Consultation
                </button>
            </div>
            <div class="compare-box">
                <img class="compare-img" src="/assets/smile_showcase.jpg" alt="Studio brightened smile preview" loading="lazy">
                <img class="compare-img compare-before" id="compare-before" src="/assets/smile_showcase.jpg" alt="Before brightening natural tone preview" loading="lazy">
                <span class="compare-badge left">Before Tone</span>
                <span class="compare-badge right">Studio Glow</span>
                <div class="compare-line" id="compare-line"></div>
                <div class="compare-handle" id="compare-handle"><i data-lucide="move-horizontal" class="ico"></i></div>
                <input type="range" id="compare-range" min="10" max="90" value="50" aria-label="Before and after comparison slider">
            </div>
        </div>
    </section>

    <!-- SPECIALISTS -->
    <section id="dentists" class="band">
        <div class="container">
            <div class="section-head reveal">
                <span class="section-tag"><i data-lucide="users" class="ico-sm"></i> Expert Team</span>
                <h2 class="section-title">Meet Our Dental Specialists</h2>
                <p class="section-sub">Experienced clinicians focused on precision, comfort, and clear communication.</p>
            </div>
            <div class="specialists-grid" id="dentists-grid">
                <div class="card-3d"><p style="color:var(--ink-soft);">Loading specialists...</p></div>
            </div>
        </div>
    </section>

    <!-- PHILOSOPHY LAYERS -->
    <section id="philosophy" class="band band-alt">
        <div class="container split-grid reveal">
            <div>
                <span class="section-tag"><i data-lucide="layers" class="ico-sm"></i> Patient Journey</span>
                <h2 class="section-title">Crafted in <span class="grad-text">Three Calm Steps</span></h2>
                <p class="section-sub" id="clinic-about-text">Compassionate, modern dental care tailored for the whole family.</p>
                <div class="layers-list">
                    <div class="layer-card">
                        <div class="info-icon"><i data-lucide="scan-eye" class="ico-md"></i></div>
                        <div>
                            <h3>Observation &amp; Imaging</h3>
                            <p>Digital consultation, honest PKR pricing, and clear diagnostics before any step.</p>
                        </div>
                    </div>
                    <div class="layer-card">
                        <div class="info-icon sky"><i data-lucide="shield-check" class="ico-md"></i></div>
                        <div>
                            <h3>Precision Treatment</h3>
                            <p>Conflict-free slot reservation paired with gentle, modern clinical protocols.</p>
                        </div>
                    </div>
                    <div class="layer-card">
                        <div class="info-icon mint"><i data-lucide="heart-handshake" class="ico-md"></i></div>
                        <div>
                            <h3>Lasting Radiance</h3>
                            <p>Unique booking reference, calm follow-ups, and 24/7 AI assistant guidance.</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="sanctuary-frame">
                <img src="/assets/cinema_04_sanctuary.jpg" alt="Modern SmileCraft dental treatment suite" loading="lazy">
            </div>
        </div>
    </section>

    <!-- CONTACT -->
    <section id="contact" class="band">
        <div class="container">
            <div class="section-head reveal">
                <span class="section-tag"><i data-lucide="mail" class="ico-sm"></i> Get In Touch</span>
                <h2 class="section-title">Visit or Request a Callback</h2>
                <p class="section-sub">Have a question about treatments or pricing? Reach out directly or send us a quick message.</p>
            </div>
            <div class="contact-grid reveal">
                <div class="card-3d">
                    <h3 style="margin-bottom:20px;font-size:1.25rem;">Clinic Information</h3>
                    <div class="info-row">
                        <div class="info-icon"><i data-lucide="map-pin" class="ico-md"></i></div>
                        <div><strong>Address</strong><p id="clinic-address">Bahria Town Phase 8, Rawalpindi, Pakistan</p></div>
                    </div>
                    <div class="info-row">
                        <div class="info-icon mint"><i data-lucide="phone" class="ico-md"></i></div>
                        <div><strong>Call or WhatsApp</strong><p id="clinic-phone">Please contact us</p></div>
                    </div>
                    <div class="info-row">
                        <div class="info-icon sky"><i data-lucide="mail" class="ico-md"></i></div>
                        <div><strong>Email</strong><p id="clinic-email">Please contact us</p></div>
                    </div>
                    <div class="info-row">
                        <div class="info-icon amber"><i data-lucide="clock" class="ico-md"></i></div>
                        <div><strong>Opening Hours</strong><p id="clinic-hours">Monday-Saturday, 9:00 AM-8:00 PM</p></div>
                    </div>
                </div>
                <div class="card-3d">
                    <h3 style="margin-bottom:14px;font-size:1.25rem;">Send a Quick Message</h3>
                    <div id="contact-alert" class="form-alert"></div>
                    <form id="contact-form">
                        <input type="text" id="c-name" class="input" placeholder="Your Full Name *" minlength="2" maxlength="120" required>
                        <div class="input-pair">
                            <input type="email" id="c-email" class="input" placeholder="Email Address *" required>
                            <input type="tel" id="c-phone" class="input" placeholder="Phone / WhatsApp *" minlength="7" maxlength="24" required>
                        </div>
                        <textarea id="c-message" class="input" rows="3" placeholder="How can we help you? *" minlength="5" maxlength="1500" required></textarea>
                        <button type="submit" class="btn btn-primary" id="c-submit" style="width:100%;">
                            <i data-lucide="send" class="ico"></i> Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>

    <!-- AI ASSISTANT -->
    <div id="clinic-chat">
        <div id="clinic-chat-panel" role="dialog" aria-label="SmileCraft AI Assistant">
            <div class="chat-head">
                <div class="chat-head-title">
                    <span class="chat-head-icon"><i data-lucide="bot" class="ico-md"></i></span>
                    <div><strong>SmileCraft Assistant</strong><small>Prices &bull; Hours &bull; Bookings</small></div>
                </div>
                <button type="button" id="chat-close" aria-label="Close chat" style="border:0;background:rgba(255,255,255,0.2);color:#fff;width:30px;height:30px;border-radius:50%;cursor:pointer;display:grid;place-items:center;">
                    <i data-lucide="x" class="ico"></i>
                </button>
            </div>
            <div class="chat-body" id="clinic-chat-messages" role="log" aria-live="polite">
                <div class="chat-msg bot">Hello! Welcome to SmileCraft Dental Studio. Ask me about services, PKR pricing, specialists, hours, location, or bookings.</div>
            </div>
            <div class="quick-chips">
                <button type="button" class="qchip" data-q="What are your services and prices?"><i data-lucide="tag" class="ico-sm"></i> Prices</button>
                <button type="button" class="qchip" data-q="What are your opening hours?"><i data-lucide="clock" class="ico-sm"></i> Hours</button>
                <button type="button" class="qchip" data-q="Who are your specialists?"><i data-lucide="users" class="ico-sm"></i> Dentists</button>
                <button type="button" class="qchip" data-q="Where is the clinic located?"><i data-lucide="map-pin" class="ico-sm"></i> Location</button>
                <button type="button" class="qchip" data-q="How do I book an appointment?"><i data-lucide="calendar-check" class="ico-sm"></i> Book</button>
            </div>
            <form class="chat-form" id="clinic-chat-form">
                <input id="clinic-chat-input" aria-label="Message" class="input" maxlength="500" placeholder="Ask a question..." required>
                <button class="btn btn-primary btn-sm" type="submit" aria-label="Send message"><i data-lucide="send" class="ico-sm"></i></button>
            </form>
        </div>
        <button type="button" id="chat-open" class="btn btn-primary" style="box-shadow:0 12px 30px rgba(109,93,246,0.45);">
            <i data-lucide="message-circle" class="ico"></i> Chat with AI
        </button>
    </div>

    <!-- 4-STEP BOOKING MODAL -->
    <div id="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-modal-title">
        <div class="modal-card">
            <button type="button" class="close-modal" onclick="closeBooking()" aria-label="Close booking modal"><i data-lucide="x" class="ico"></i></button>
            <span class="section-tag" style="margin-bottom:6px;"><i data-lucide="calendar-plus" class="ico-sm"></i> Online Reservation</span>
            <h2 id="booking-modal-title" style="color:var(--primary-dark);font-size:1.55rem;">Book Appointment</h2>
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
                    <h3 style="margin-bottom:12px;display:flex;align-items:center;gap:8px;"><i data-lucide="sparkles" class="ico" style="color:var(--primary);"></i> Select Service</h3>
                    <div id="b-services"></div>
                    <div class="modal-actions">
                        <button type="button" class="btn btn-primary btn-sm" onclick="nextStep(1)">Next Step <i data-lucide="arrow-right" class="ico-sm"></i></button>
                    </div>
                </div>

                <div class="step" id="step2">
                    <h3 style="margin-bottom:12px;display:flex;align-items:center;gap:8px;"><i data-lucide="user-check" class="ico" style="color:var(--primary);"></i> Select Specialist</h3>
                    <div id="b-dentists"></div>
                    <div class="modal-actions">
                        <button type="button" class="btn btn-secondary btn-sm" onclick="prevStep(2)"><i data-lucide="arrow-left" class="ico-sm"></i> Back</button>
                        <button type="button" class="btn btn-primary btn-sm" onclick="nextStep(2)">Next Step <i data-lucide="arrow-right" class="ico-sm"></i></button>
                    </div>
                </div>

                <div class="step" id="step3">
                    <h3 style="margin-bottom:12px;display:flex;align-items:center;gap:8px;"><i data-lucide="calendar-clock" class="ico" style="color:var(--primary);"></i> Select Date &amp; Time</h3>
                    <label for="b-date" style="font-size:0.84rem;font-weight:600;color:var(--ink-soft);">Appointment Date</label>
                    <input type="date" id="b-date" class="input" style="margin-top:6px;" onchange="fetchSlots()">
                    <div id="b-slots-status" style="font-size:0.84rem;color:var(--ink-soft);">Select a date to view available slots.</div>
                    <div class="time-grid" id="b-slots"></div>
                    <input type="hidden" id="b-time">
                    <div class="modal-actions">
                        <button type="button" class="btn btn-secondary btn-sm" onclick="prevStep(3)"><i data-lucide="arrow-left" class="ico-sm"></i> Back</button>
                        <button type="button" class="btn btn-primary btn-sm" onclick="nextStep(3)">Next Step <i data-lucide="arrow-right" class="ico-sm"></i></button>
                    </div>
                </div>

                <div class="step" id="step4">
                    <h3 style="margin-bottom:10px;display:flex;align-items:center;gap:8px;"><i data-lucide="file-text" class="ico" style="color:var(--primary);"></i> Your Details</h3>
                    <div class="summary-box" id="b-summary"></div>
                    <input type="text" id="b-name" class="input" placeholder="Full Name *" minlength="2" maxlength="120" required>
                    <input type="email" id="b-email" class="input" placeholder="Email Address *" required>
                    <input type="tel" id="b-phone" class="input" placeholder="Phone / WhatsApp (03xxxxxxxxx) *" minlength="7" maxlength="24" required>
                    <div class="modal-actions">
                        <button type="button" class="btn btn-secondary btn-sm" onclick="prevStep(4)"><i data-lucide="arrow-left" class="ico-sm"></i> Back</button>
                        <button type="submit" class="btn btn-primary btn-sm" id="b-submit"><i data-lucide="check-circle-2" class="ico-sm"></i> Request Appointment</button>
                    </div>
                </div>

                <div class="step" id="step5" style="text-align:center;padding:24px 0 8px;">
                    <div style="width:72px;height:72px;border-radius:50%;background:var(--mint-soft);color:var(--mint);display:grid;place-items:center;margin:0 auto 16px;">
                        <i data-lucide="check-circle-2" style="width:40px;height:40px;"></i>
                    </div>
                    <h2 style="margin-bottom:8px;">Request Received</h2>
                    <p style="color:var(--ink-soft);font-size:0.94rem;margin-bottom:16px;">The clinic will confirm your appointment shortly. Keep your reference number handy:</p>
                    <div style="display:inline-flex;align-items:center;gap:10px;background:#EEF2FF;border:1.5px dashed var(--primary);padding:10px 18px;border-radius:14px;margin-bottom:20px;">
                        <strong id="b-ref" style="font-size:1.25rem;color:var(--primary-dark);letter-spacing:0.05em;"></strong>
                        <button type="button" class="qchip" id="copy-ref-btn" onclick="copyRef()"><i data-lucide="copy" class="ico-sm"></i> Copy</button>
                    </div>
                    <div><button type="button" class="btn btn-primary btn-sm" onclick="closeBooking()">Back to Home</button></div>
                </div>
            </form>
        </div>
    </div>

    <!-- FOOTER -->
    <footer>
        <div class="footer-inner">
            <div>
                <div class="footer-brand">
                    <span class="logo-badge"><i data-lucide="sparkles" class="ico-md"></i></span>
                    <h2 id="footer-clinic-name" style="color:#fff;font-size:1.35rem;">SmileCraft Dental Studio</h2>
                </div>
                <p id="footer-clinic-address" style="color:#CBD5E1;font-size:0.9rem;display:flex;align-items:center;gap:6px;"><i data-lucide="map-pin" class="ico-sm"></i> Bahria Town Phase 8, Rawalpindi, Pakistan</p>
            </div>
            <div class="footer-links">
                <a href="#services"><i data-lucide="sparkles" class="ico-sm"></i> Services</a>
                <a href="#transform"><i data-lucide="sun" class="ico-sm"></i> Smile Studio</a>
                <a href="#dentists"><i data-lucide="users" class="ico-sm"></i> Specialists</a>
                <a href="#contact"><i data-lucide="mail" class="ico-sm"></i> Contact</a>
                <a href="/admin" style="color:#93C5FD;font-weight:600;"><i data-lucide="layout-dashboard" class="ico-sm"></i> Admin Portal</a>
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
        }, { threshold: 0.05 });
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
        // Signature Indigo / Sky / Mint palette + screen blend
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
                '/assets/cinema_01_spotlight.jpg',
                '/assets/cinema_02_aligner.jpg',
                '/assets/cinema_03_radiance.jpg',
                '/assets/cinema_04_sanctuary.jpg'
            ];
            const frames = frameUrls.map(url => { const img = new Image(); img.src = url; return img; });

            const particleColors = ['rgba(165,180,252,', 'rgba(56,189,248,', 'rgba(52,211,153,'];
            const particles = Array.from({ length: 48 }, (_, i) => ({
                x: Math.random(),
                y: Math.random(),
                r: 0.9 + Math.random() * 2.2,
                speedY: 0.008 + Math.random() * 0.02,
                alpha: 0.2 + Math.random() * 0.45,
                phase: Math.random() * Math.PI * 2,
                color: particleColors[i % 3]
            }));

            let useVideo = false;
            let videoReady = false;
            const videoSrc = video.getAttribute('data-video-src');
            if (videoSrc) {
                video.src = videoSrc;
                video.addEventListener('loadedmetadata', () => {
                    videoReady = Number.isFinite(video.duration) && video.duration > 0;
                    if (videoReady) { useVideo = true; video.classList.add('active'); }
                }, { once: true });
            }

            dots.forEach(dot => {
                dot.addEventListener('click', () => {
                    const p = parseFloat(dot.dataset.jump || '0');
                    const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
                    window.scrollTo({ top: track.offsetTop + maxScroll * p, behavior: 'smooth' });
                });
            });

            const resizeCanvas = () => {
                const dpr = Math.min(window.devicePixelRatio || 1, 2);
                canvas.width = Math.round(window.innerWidth * dpr);
                canvas.height = Math.round(window.innerHeight * dpr);
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            };
            resizeCanvas();
            window.addEventListener('resize', resizeCanvas, { passive: true });

            const drawCoverScreen = (img, zoom, offsetX, offsetY, alpha) => {
                if (!img.complete || !img.naturalWidth || alpha <= 0.005) return;
                const cw = window.innerWidth, ch = window.innerHeight;
                const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight) * zoom;
                const dw = img.naturalWidth * scale, dh = img.naturalHeight * scale;
                const dx = (cw - dw) * 0.5 + offsetX, dy = (ch - dh) * 0.5 + offsetY;
                ctx.save();
                ctx.globalCompositeOperation = 'screen';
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
                // Switch header to crisp white glass once approaching the airy light theme
                header.classList.toggle('light-nav', rect.bottom < window.innerHeight * 0.45);
            };
            window.addEventListener('scroll', updateTarget, { passive: true });
            updateTarget();

            const windows = [
                [-0.08, 0.0, 0.14, 0.21],
                [0.19, 0.25, 0.35, 0.42],
                [0.40, 0.46, 0.55, 0.62],
                [0.60, 0.66, 0.75, 0.82],
                [0.80, 0.86, 0.93, 1.01]
            ];

            const tick = now => {
                smoothProgress += (targetProgress - smoothProgress) * (reduceMotion ? 1 : 0.09);
                const p = clamp(smoothProgress, 0, 1);

                if (useVideo && videoReady) {
                    const desired = p * Math.max(0, video.duration - 0.05);
                    if (Math.abs(video.currentTime - desired) > 0.015) {
                        video.currentTime = video.currentTime + (desired - video.currentTime) * 0.18;
                    }
                } else {
                    const cw = window.innerWidth, ch = window.innerHeight;
                    // Deep royal indigo -> sky -> mint atmospheric backdrop matching brand palette
                    const bgGrad = ctx.createRadialGradient(cw * 0.5, ch * 0.36, 40, cw * 0.5, ch * 0.5, Math.max(cw, ch) * 0.72);
                    const hueShift = p * 0.5;
                    bgGrad.addColorStop(0, hueShift < 0.25 ? '#262064' : '#13315C');
                    bgGrad.addColorStop(0.45, '#0F1736');
                    bgGrad.addColorStop(1, '#090D20');
                    ctx.globalCompositeOperation = 'source-over';
                    ctx.fillStyle = bgGrad;
                    ctx.fillRect(0, 0, cw, ch);

                    // Soft ambient accent aura behind centered subject
                    const aura = ctx.createRadialGradient(cw * 0.5, ch * 0.5, 20, cw * 0.5, ch * 0.5, cw * 0.32);
                    aura.addColorStop(0, p > 0.4 && p < 0.72 ? 'rgba(56,189,248,0.22)' : 'rgba(109,93,246,0.26)');
                    aura.addColorStop(0.6, p > 0.75 ? 'rgba(16,185,129,0.12)' : 'rgba(56,189,248,0.08)');
                    aura.addColorStop(1, 'rgba(0,0,0,0)');
                    ctx.fillStyle = aura;
                    ctx.fillRect(0, 0, cw, ch);

                    const segCount = 4;
                    const scaled = p * segCount;
                    const idx = Math.min(segCount - 1, Math.floor(scaled));
                    const localT = clamp(scaled - idx, 0, 1);
                    const eased = localT * localT * (3 - 2 * localT);
                    const zoomFor = i => (i === 1 ? 1.24 + p * 0.16 : 1.02 + p * 0.14);

                    drawCoverScreen(frames[idx], zoomFor(idx), (p - 0.5) * -18, 0, 1 - eased);
                    drawCoverScreen(frames[idx + 1], zoomFor(idx + 1), (p - 0.5) * 14, 0, eased);

                    // Act 2 indigo-sky precision scan beam
                    const scanStrength = Math.max(0, 1 - Math.abs(p - 0.28) / 0.13);
                    if (scanStrength > 0.02) {
                        const scanY = ch * (0.28 + ((p - 0.15) / 0.26) * 0.44);
                        const sg = ctx.createLinearGradient(0, scanY - 48, 0, scanY + 48);
                        sg.addColorStop(0, 'rgba(56,189,248,0)');
                        sg.addColorStop(0.5, \`rgba(56,189,248,\${(0.32 * scanStrength).toFixed(3)})\`);
                        sg.addColorStop(1, 'rgba(56,189,248,0)');
                        ctx.fillStyle = sg;
                        ctx.fillRect(0, scanY - 48, cw, 96);

                        ctx.strokeStyle = \`rgba(125,211,252,\${(0.75 * scanStrength).toFixed(3)})\`;
                        ctx.lineWidth = 1.5;
                        ctx.beginPath();
                        ctx.moveTo(cw * 0.34, scanY);
                        ctx.lineTo(cw * 0.66, scanY);
                        ctx.stroke();
                    }

                    // Volumetric violet/sky/mint bokeh motes
                    if (!reduceMotion) {
                        const tSec = now * 0.001;
                        for (let i = 0; i < particles.length; i++) {
                            const pt = particles[i];
                            const py = ((pt.y - tSec * pt.speedY - p * 0.32) % 1 + 1) % 1;
                            const px = ((pt.x + Math.sin(tSec * 0.45 + pt.phase) * 0.018) % 1 + 1) % 1;
                            ctx.fillStyle = pt.color + (pt.alpha * (0.6 + 0.4 * Math.sin(tSec + pt.phase))).toFixed(3) + ')';
                            ctx.beginPath();
                            ctx.arc(px * cw, py * ch, pt.r, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    }
                }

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
                // Fade cleanly into airy #F6F7FC studio light theme
                endingVeil.style.opacity = p > 0.90 ? clamp((p - 0.90) / 0.10, 0, 0.96).toFixed(3) : '0';

                requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        }

        // ---------- Data Loading ----------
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
                const fullName = stripEmoji(c.clinicName) || 'SmileCraft Dental Studio';
                document.title = fullName + ' | Interactive Cinematic Dental Care';
                document.getElementById('clinic-brand-name').textContent = fullName;
                document.getElementById('footer-clinic-name').textContent = fullName;
                document.getElementById('footer-copyright-name').textContent = fullName;
                const about = stripEmoji(c.about);
                document.getElementById('clinic-about-text').textContent = about || 'Compassionate, modern dental care tailored for the whole family.';
                document.getElementById('clinic-address').textContent = stripEmoji(c.address) || 'Bahria Town Phase 8, Rawalpindi, Pakistan';
                document.getElementById('footer-clinic-address').innerHTML = '<i data-lucide="map-pin" class="ico-sm"></i> ' + escapeHtml(stripEmoji(c.address) || 'Bahria Town Phase 8, Rawalpindi, Pakistan');
                document.getElementById('clinic-phone').textContent = c.phone || 'Please contact us';
                document.getElementById('clinic-email').textContent = c.email || 'Please contact us';
                document.getElementById('clinic-hours').textContent = c.hours || 'Monday-Saturday, 9:00 AM-8:00 PM';
                if (window.lucide) lucide.createIcons();
            } catch { /* defaults remain visible */ }
        }

        async function initData() {
            try {
                const sRes = await fetch('/api/services').then(r => r.json());
                if (sRes.success && Array.isArray(sRes.data)) {
                    servicesCache = sRes.data;
                    const meta = [
                        { label: 'Preventive Care', icon: 'stethoscope', cls: 'indigo' },
                        { label: 'Cosmetic Glow', icon: 'sparkles', cls: 'sky' },
                        { label: 'Restorative Care', icon: 'shield-plus', cls: 'mint' }
                    ];
                    document.getElementById('services-grid').innerHTML = servicesCache.length ? servicesCache.map((s, idx) => {
                        const img = resolveServiceImage(s);
                        const m = meta[idx % 3];
                        return \`<article class="service-card">
                            <div class="card-media">
                                <img src="\${escapeHtml(img)}" alt="\${escapeHtml(s.name)}" loading="lazy" onerror="this.style.display='none'">
                            </div>
                            <div class="card-body">
                                <span class="service-kicker \${m.cls}"><i data-lucide="\${m.icon}" class="ico-sm"></i> \${m.label}</span>
                                <h3>\${escapeHtml(s.name)}</h3>
                                <p>\${escapeHtml(stripEmoji(s.description) || 'Personalized modern dental treatment.')}</p>
                                <div class="card-meta">
                                    <span class="price-tag">PKR \${Number(s.price || 0).toLocaleString('en-PK')}</span>
                                    <span class="duration-tag"><i data-lucide="clock" class="ico-sm"></i> \${Number(s.duration || 30)} min</span>
                                </div>
                                <button type="button" class="btn btn-primary btn-sm" style="width:100%;" onclick="openBooking('\${escapeHtml(s._id)}')">
                                    Book This Treatment <i data-lucide="arrow-right" class="ico-sm"></i>
                                </button>
                            </div>
                        </article>\`;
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
                } else throw new Error(sRes.message || 'Services unavailable');
            } catch (e) {
                document.getElementById('services-grid').innerHTML = \`<div class="card-3d"><h3>Services temporarily unavailable</h3><p style="color:var(--ink-soft);margin:8px 0 14px;">\${escapeHtml(e.message)}</p><button type="button" class="btn btn-primary btn-sm" onclick="initData()">Try again</button></div>\`;
            }

            try {
                const dRes = await fetch('/api/dentists').then(r => r.json());
                if (dRes.success && Array.isArray(dRes.data)) {
                    dentistsCache = dRes.data;
                    document.getElementById('dentists-grid').innerHTML = dentistsCache.length ? dentistsCache.map(d => {
                        const img = resolveDentistImage(d);
                        return \`<article class="specialist-card">
                            <div class="dentist-avatar">
                                <img src="\${escapeHtml(img)}" alt="\${escapeHtml(d.name)}" loading="lazy" onerror="this.style.display='none'">
                            </div>
                            <h3>\${escapeHtml(d.name)}</h3>
                            <span class="specialty-pill"><i data-lucide="award" class="ico-sm"></i> \${escapeHtml(d.specialty)}</span>
                            \${d.qualifications ? \`<p class="spec-meta">\${escapeHtml(d.qualifications)}</p>\` : ''}
                            \${d.experience ? \`<p class="spec-meta">\${escapeHtml(d.experience)}</p>\` : ''}
                            \${d.description ? \`<p class="spec-desc">\${escapeHtml(stripEmoji(d.description))}</p>\` : ''}
                            <div class="btn-spacer"></div>
                            <button type="button" class="btn btn-secondary btn-sm" style="width:100%;" onclick="openBooking(null,'\${escapeHtml(d._id)}')">
                                <i data-lucide="calendar-check" class="ico-sm"></i> Book Specialist
                            </button>
                        </article>\`;
                    }).join('') : '<div class="card-3d"><p>No specialists available right now.</p></div>';

                    document.getElementById('b-dentists').innerHTML = dentistsCache.map(d =>
                        \`<label>
                            <input type="radio" name="dentist" value="\${escapeHtml(d._id)}">
                            <div class="radio-card">
                                <span><strong>\${escapeHtml(d.name)}</strong><br><small style="color:var(--ink-soft);">\${escapeHtml(d.specialty)}</small></span>
                                <i data-lucide="chevron-right" class="ico" style="color:var(--primary);"></i>
                            </div>
                        </label>\`
                    ).join('');
                } else throw new Error(dRes.message || 'Dentists unavailable');
            } catch (e) {
                document.getElementById('dentists-grid').innerHTML = \`<div class="card-3d"><h3>Specialists temporarily unavailable</h3><p style="color:var(--ink-soft);margin:8px 0 14px;">\${escapeHtml(e.message)}</p><button type="button" class="btn btn-primary btn-sm" onclick="initData()">Try again</button></div>\`;
            }

            if (window.lucide) lucide.createIcons();
        }

        // ---------- AI Assistant ----------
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
            3: 'Step 3 of 4 — Pick date & available time slot',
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
                document.getElementById('b-slots-status').textContent = 'Select a date to view available slots.';
                showStep(1);
            }, 250);
        };
        document.getElementById('booking-modal').addEventListener('click', e => { if (e.target.id === 'booking-modal') window.closeBooking(); });
        window.addEventListener('keydown', e => { if (e.key === 'Escape') { window.closeBooking(); window.closeDrawer(); } });

        window.nextStep = current => {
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
                    status.textContent = res.data.length ? res.data.length + ' slots available:' : 'No slots available on this date. Please pick another day.';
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
                const btn = document.getElementById('copy-ref-btn');
                btn.innerHTML = '<i data-lucide="check" class="ico-sm"></i> Copied';
                if (window.lucide) lucide.createIcons();
                setTimeout(() => { btn.innerHTML = '<i data-lucide="copy" class="ico-sm"></i> Copy'; if (window.lucide) lucide.createIcons(); }, 1800);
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
                btn.innerHTML = '<i data-lucide="check-circle-2" class="ico-sm"></i> Request Appointment';
                btn.disabled = false;
                if (window.lucide) lucide.createIcons();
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
                    showAlert('contact-alert', 'Thank you! Your message has been received. Our team will reach out soon.', 'success');
                    e.target.reset();
                } else showAlert('contact-alert', r.message || 'Could not send message.');
            } catch {
                showAlert('contact-alert', 'Network error sending message. Please try again.');
            } finally {
                btn.disabled = false;
                btn.innerHTML = '<i data-lucide="send" class="ico"></i> Send Message';
                if (window.lucide) lucide.createIcons();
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
