module.exports = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SmileCraft Atelier | Executive Admin &amp; CRM</title>
    <script src="https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js" defer></script>
    <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
    <style>
        :root {
            --bg-deep: #050505;
            --bg-panel: #0B0908;
            --bg-elev: #12100E;
            --bg-hover: #181412;
            --bg-burgundy: #170B0D;
            --ivory: #EFE6D7;
            --ivory-soft: #C6B9A6;
            --ivory-muted: #8E8272;
            --gold: #C8A464;
            --gold-bright: #E4C992;
            --gold-dim: rgba(200, 164, 100, 0.14);
            --line: rgba(200, 164, 100, 0.22);
            --line-soft: rgba(239, 230, 215, 0.08);
            --emerald: #34D399;
            --amber: #E4C992;
            --indigo: #A5B4FC;
            --rose: #F87171;
            --serif: 'Cormorant Garamond', Georgia, serif;
            --sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            --ease: cubic-bezier(0.22, 1, 0.36, 1);
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
            font-family: var(--sans);
            background: var(--bg-deep);
            color: var(--ivory);
            display: flex;
            min-height: 100vh;
            overflow-x: hidden;
            -webkit-font-smoothing: antialiased;
            font-weight: 300;
        }
        h1, h2, h3, .serif { font-family: var(--serif); font-weight: 400; color: var(--ivory); }
        a { color: inherit; text-decoration: none; }
        button, input, select, textarea { font-family: inherit; }
        .hidden { display: none !important; }
        .ico { width: 16px; height: 16px; flex-shrink: 0; }
        .ico-sm { width: 14px; height: 14px; flex-shrink: 0; }
        .ico-md { width: 18px; height: 18px; flex-shrink: 0; }
        .tabular { font-variant-numeric: tabular-nums; }

        /* Login Screen */
        #login-screen {
            position: fixed;
            inset: 0;
            z-index: 1200;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            background:
                radial-gradient(ellipse at 50% 35%, rgba(200, 164, 100, 0.14) 0%, rgba(22, 11, 13, 0.92) 45%, #050505 100%);
        }
        .login-card {
            width: min(410px, 100%);
            background: rgba(12, 10, 9, 0.94);
            border: 1px solid var(--line);
            border-radius: 26px;
            padding: 44px 36px;
            text-align: center;
            box-shadow: 0 40px 100px rgba(0, 0, 0, 0.85);
            backdrop-filter: blur(18px);
        }
        .brand-monogram {
            width: 48px; height: 48px;
            border-radius: 50%;
            border: 1px solid rgba(200, 164, 100, 0.65);
            display: grid;
            place-items: center;
            margin: 0 auto 18px;
            font-family: var(--serif);
            font-size: 1.45rem;
            color: var(--gold-bright);
            background: rgba(200, 164, 100, 0.06);
        }
        .login-eyebrow {
            font-size: 0.68rem;
            letter-spacing: 0.28em;
            text-transform: uppercase;
            color: var(--gold);
            margin-bottom: 6px;
            display: block;
        }
        .login-card h2 { font-size: 2.25rem; margin-bottom: 6px; line-height: 1.1; }
        .login-sub { font-size: 0.86rem; color: var(--ivory-muted); margin-bottom: 26px; }
        .login-error {
            background: rgba(248, 113, 113, 0.12);
            border: 1px solid rgba(248, 113, 113, 0.35);
            color: #FCA5A5;
            border-radius: 10px;
            padding: 10px 12px;
            font-size: 0.82rem;
            margin-bottom: 14px;
            display: none;
        }
        .login-back {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            margin-top: 20px;
            font-size: 0.72rem;
            letter-spacing: 0.16em;
            text-transform: uppercase;
            color: var(--ivory-muted);
            transition: color 0.2s;
        }
        .login-back:hover { color: var(--gold-bright); }

        /* Inputs & Buttons */
        .lux-input {
            width: 100%;
            padding: 12px 14px;
            border: 1px solid rgba(239, 230, 215, 0.14);
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.03);
            color: var(--ivory);
            font-size: 0.88rem;
            outline: none;
            margin-bottom: 12px;
            transition: border-color 0.2s, background 0.2s;
        }
        .lux-input::placeholder { color: var(--ivory-muted); }
        .lux-input:focus { border-color: var(--gold); background: rgba(200, 164, 100, 0.05); }
        select.lux-input option { background: #12100E; color: var(--ivory); }
        label.field-label {
            display: block;
            font-size: 0.68rem;
            letter-spacing: 0.18em;
            text-transform: uppercase;
            color: var(--gold);
            margin: 8px 0 6px;
            text-align: left;
        }
        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            cursor: pointer;
            font-size: 0.72rem;
            font-weight: 500;
            letter-spacing: 0.18em;
            text-transform: uppercase;
            padding: 12px 20px;
            border-radius: 999px;
            border: 1px solid var(--gold);
            transition: background 0.25s var(--ease), color 0.25s, border-color 0.25s, transform 0.2s;
            white-space: nowrap;
        }
        .btn:disabled { opacity: 0.55; cursor: not-allowed; }
        .btn-gold { background: var(--gold); color: #080706; }
        .btn-gold:hover:not(:disabled) { background: var(--gold-bright); border-color: var(--gold-bright); transform: translateY(-1px); }
        .btn-outline { background: transparent; color: var(--ivory-soft); border-color: var(--line); }
        .btn-outline:hover:not(:disabled) { border-color: var(--gold-bright); color: var(--gold-bright); }
        .btn-danger { background: transparent; color: #FCA5A5; border-color: rgba(248, 113, 113, 0.35); }
        .btn-danger:hover:not(:disabled) { background: rgba(248, 113, 113, 0.14); border-color: #F87171; }
        .btn-xs { padding: 7px 12px; font-size: 0.64rem; letter-spacing: 0.14em; }

        /* Sidebar */
        .sidebar {
            width: 262px;
            flex-shrink: 0;
            background: var(--bg-panel);
            border-right: 1px solid var(--line);
            padding: 26px 16px 20px;
            display: flex;
            flex-direction: column;
            gap: 4px;
            position: sticky;
            top: 0;
            height: 100vh;
            overflow-y: auto;
            z-index: 40;
        }
        .sidebar-brand {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 0 10px 22px;
            margin-bottom: 10px;
            border-bottom: 1px solid var(--line-soft);
        }
        .sidebar-brand .brand-monogram { width: 36px; height: 36px; margin: 0; font-size: 1.1rem; }
        .sidebar-brand strong { font-family: var(--serif); font-size: 1.25rem; letter-spacing: 0.14em; text-transform: uppercase; display: block; color: var(--ivory); line-height: 1; font-weight: 500; }
        .sidebar-brand small { font-size: 0.6rem; letter-spacing: 0.24em; text-transform: uppercase; color: var(--gold); }
        .nav-group-label {
            font-size: 0.6rem;
            letter-spacing: 0.24em;
            text-transform: uppercase;
            color: var(--ivory-muted);
            padding: 14px 12px 6px;
        }
        .sidebar-item {
            padding: 10px 12px;
            border-radius: 11px;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 11px;
            font-size: 0.84rem;
            color: var(--ivory-soft);
            border: 1px solid transparent;
            transition: background 0.2s, color 0.2s, border-color 0.2s;
        }
        .sidebar-item:hover { background: var(--bg-hover); color: var(--ivory); }
        .sidebar-item.active {
            background: var(--gold-dim);
            border-color: rgba(200, 164, 100, 0.32);
            color: var(--gold-bright);
        }
        .nav-badge {
            margin-left: auto;
            background: var(--gold);
            color: #080706;
            font-size: 0.65rem;
            font-weight: 600;
            padding: 2px 7px;
            border-radius: 999px;
            min-width: 20px;
            text-align: center;
        }
        .sidebar-spacer { flex: 1; min-height: 16px; }

        /* Main Area */
        .main-wrap {
            flex: 1;
            min-width: 0;
            display: flex;
            flex-direction: column;
            background:
                radial-gradient(ellipse at 85% 0%, rgba(200, 164, 100, 0.05) 0%, transparent 45%),
                var(--bg-deep);
        }
        .topbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            padding: 18px 34px;
            border-bottom: 1px solid var(--line-soft);
            background: rgba(5, 5, 5, 0.72);
            backdrop-filter: blur(12px);
            position: sticky;
            top: 0;
            z-index: 30;
        }
        .topbar-left { display: flex; align-items: center; gap: 12px; }
        .mobile-menu-btn {
            display: none;
            width: 38px; height: 38px;
            border-radius: 10px;
            background: var(--bg-elev);
            border: 1px solid var(--line);
            color: var(--ivory);
            place-items: center;
            cursor: pointer;
        }
        .topbar h1 { font-size: 1.9rem; line-height: 1; letter-spacing: 0.01em; }
        .topbar-sub { font-size: 0.72rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--gold); margin-top: 3px; }
        .topbar-actions { display: flex; gap: 10px; flex-wrap: wrap; }

        .content { padding: 28px 34px 54px; max-width: 1420px; width: 100%; }

        /* Cards & Grids */
        .panel {
            background: linear-gradient(180deg, #0E0C0A 0%, #090807 100%);
            border: 1px solid var(--line);
            border-radius: 20px;
            padding: 24px;
            margin-bottom: 22px;
        }
        .panel-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 14px;
            flex-wrap: wrap;
            margin-bottom: 18px;
        }
        .panel-head h3 { font-size: 1.45rem; }
        .kpi-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 18px;
            margin-bottom: 22px;
        }
        .kpi-card {
            background: linear-gradient(145deg, #110E0C 0%, #0A0808 100%);
            border: 1px solid var(--line);
            border-radius: 18px;
            padding: 22px;
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 12px;
            cursor: pointer;
            transition: transform 0.25s var(--ease), border-color 0.25s;
        }
        .kpi-card:hover { transform: translateY(-2px); border-color: rgba(228, 201, 146, 0.5); }
        .kpi-label { font-size: 0.68rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--ivory-muted); margin-bottom: 8px; }
        .kpi-value { font-family: var(--serif); font-size: 2.35rem; line-height: 1; color: var(--ivory); font-variant-numeric: tabular-nums; }
        .kpi-note { font-size: 0.76rem; color: var(--ivory-soft); margin-top: 6px; }
        .kpi-icon {
            width: 40px; height: 40px;
            border-radius: 50%;
            border: 1px solid rgba(200, 164, 100, 0.35);
            display: grid;
            place-items: center;
            color: var(--gold);
            background: rgba(200, 164, 100, 0.06);
            flex-shrink: 0;
        }

        .charts-grid { display: grid; grid-template-columns: 1.35fr 0.65fr; gap: 18px; margin-bottom: 22px; }
        .charts-grid-even { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-bottom: 22px; }
        .chart-box { height: 270px; position: relative; }

        /* Executive Greeting Banner */
        .hero-banner {
            background:
                radial-gradient(ellipse at 92% 15%, rgba(200, 164, 100, 0.2) 0%, transparent 52%),
                linear-gradient(135deg, #160C0E 0%, #0E0C0A 62%, #0B0908 100%);
            border: 1px solid var(--line);
            border-radius: 22px;
            padding: 26px 28px;
            margin-bottom: 22px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            flex-wrap: wrap;
        }
        .hero-banner h2 { font-size: 2.05rem; line-height: 1.1; margin-bottom: 6px; }
        .hero-banner p { font-size: 0.86rem; color: var(--ivory-soft); }
        .banner-pills { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 12px; }
        .meta-chip {
            display: inline-flex; align-items: center; gap: 7px;
            padding: 6px 12px; border-radius: 999px;
            background: rgba(200, 164, 100, 0.08);
            border: 1px solid rgba(200, 164, 100, 0.28);
            font-size: 0.72rem; letter-spacing: 0.08em; color: var(--gold-bright);
        }
        .live-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--emerald); box-shadow: 0 0 10px rgba(52, 211, 153, 0.8); }
        .banner-actions { display: flex; gap: 10px; flex-wrap: wrap; }

        /* Executive Filter Strip */
        .filter-strip {
            background: rgba(14, 12, 10, 0.85);
            border: 1px solid var(--line);
            border-radius: 16px;
            padding: 14px 18px;
            margin-bottom: 22px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: wrap;
        }
        .filter-group { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
        .filter-select {
            padding: 8px 12px;
            margin: 0;
            width: auto;
            min-width: 148px;
            font-size: 0.76rem;
            border-radius: 999px;
            background: rgba(255, 255, 255, 0.035);
            border: 1px solid var(--line-soft);
            color: var(--ivory);
            outline: none;
            cursor: pointer;
        }
        .filter-select:focus { border-color: var(--gold); }
        .filter-select option { background: #12100E; color: var(--ivory); }
        .filter-date {
            padding: 7px 11px;
            margin: 0;
            width: auto;
            font-size: 0.74rem;
            border-radius: 999px;
            background: rgba(255, 255, 255, 0.035);
            border: 1px solid var(--line-soft);
            color: var(--ivory);
            color-scheme: dark;
            outline: none;
        }
        .filter-date:focus { border-color: var(--gold); }

        /* Topic progress bars & follow-up list */
        .topic-row { margin-bottom: 13px; }
        .topic-row:last-child { margin-bottom: 0; }
        .topic-meta { display: flex; justify-content: space-between; font-size: 0.82rem; margin-bottom: 6px; color: var(--ivory-soft); }
        .topic-meta strong { color: var(--ivory); font-weight: 500; }
        .topic-track { height: 7px; border-radius: 999px; background: rgba(239, 230, 215, 0.07); overflow: hidden; }
        .topic-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #8F6D39, #C8A464, #E4C992); transition: width 0.5s var(--ease); }

        .followup-item {
            display: flex; align-items: center; justify-content: space-between; gap: 12px;
            padding: 12px 0; border-bottom: 1px solid var(--line-soft);
        }
        .followup-item:last-child { border-bottom: 0; }
        .followup-item strong { display: block; font-size: 0.88rem; color: var(--ivory); }
        .followup-item small { font-size: 0.75rem; color: var(--ivory-muted); }

        .kpi-card { position: relative; overflow: hidden; }
        .kpi-card::before {
            content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
            background: linear-gradient(90deg, transparent, rgba(200, 164, 100, 0.75), transparent);
            opacity: 0.7;
        }
        .topic-pill {
            display: inline-block; font-size: 0.62rem; letter-spacing: 0.12em; text-transform: uppercase;
            color: var(--gold-bright); border: 1px solid rgba(200, 164, 100, 0.3);
            background: rgba(200, 164, 100, 0.08); padding: 3px 9px; border-radius: 999px; margin-bottom: 5px;
        }

        /* Filter Toolbar */
        .toolbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: wrap;
            margin-bottom: 16px;
        }
        .search-wrap { position: relative; flex: 1; min-width: 220px; max-width: 360px; }
        .search-wrap i, .search-wrap svg { position: absolute; left: 13px; top: 50%; transform: translateY(-50%); color: var(--ivory-muted); pointer-events: none; width: 15px; height: 15px; }
        .search-wrap .lux-input { padding-left: 38px; margin-bottom: 0; }
        .filter-pills { display: flex; gap: 8px; flex-wrap: wrap; }
        .pill {
            background: transparent;
            border: 1px solid var(--line-soft);
            color: var(--ivory-soft);
            border-radius: 999px;
            padding: 7px 14px;
            font-size: 0.68rem;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            cursor: pointer;
            transition: 0.2s;
        }
        .pill:hover { border-color: var(--line); color: var(--ivory); }
        .pill.active { background: var(--gold); border-color: var(--gold); color: #080706; font-weight: 500; }

        /* Tables */
        .table-wrap { overflow-x: auto; }
        table { width: 100%; border-collapse: collapse; font-size: 0.8rem; }
        th {
            padding: 11px 10px;
            text-align: left;
            font-size: 0.62rem;
            font-weight: 500;
            letter-spacing: 0.16em;
            text-transform: uppercase;
            color: var(--gold);
            border-bottom: 1px solid var(--line);
            white-space: nowrap;
        }
        td {
            padding: 12px 10px;
            border-bottom: 1px solid var(--line-soft);
            color: var(--ivory-soft);
            vertical-align: middle;
        }
        tr:last-child td { border-bottom: 0; }
        tbody tr:hover td { background: rgba(255, 255, 255, 0.02); }
        td strong { color: var(--ivory); font-weight: 500; }
        .ref-code { font-family: var(--serif); font-size: 1.05rem; color: var(--gold-bright); letter-spacing: 0.05em; white-space: nowrap; }

        /* Badges */
        .badge {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            padding: 4px 10px;
            border-radius: 999px;
            font-size: 0.64rem;
            font-weight: 600;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            border: 1px solid transparent;
            white-space: nowrap;
        }
        .badge.pending, .badge.lead, .badge.unread { background: rgba(228, 201, 146, 0.14); color: var(--gold-bright); border-color: rgba(228, 201, 146, 0.35); }
        .badge.confirmed, .badge.active, .badge.resolved { background: rgba(52, 211, 153, 0.14); color: var(--emerald); border-color: rgba(52, 211, 153, 0.35); }
        .badge.completed, .badge.vip, .badge.contacted { background: rgba(165, 180, 252, 0.14); color: var(--indigo); border-color: rgba(165, 180, 252, 0.35); }
        .badge.cancelled, .badge.inactive { background: rgba(248, 113, 113, 0.14); color: var(--rose); border-color: rgba(248, 113, 113, 0.35); }

        /* CRM Kanban Pipeline */
        .kanban-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 12px;
            padding-bottom: 8px;
        }
        @media (max-width: 1120px) {
            .kanban-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 640px) {
            .kanban-grid { grid-template-columns: 1fr; }
        }
        .kanban-col {
            background: #0A0908;
            border: 1px solid var(--line);
            border-radius: 16px;
            padding: 12px;
            min-height: 360px;
            display: flex;
            flex-direction: column;
            gap: 10px;
            min-width: 0;
        }
        .kanban-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding-bottom: 12px;
            border-bottom: 1px solid var(--line-soft);
        }
        .kanban-head strong { font-size: 0.72rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--ivory); }
        .kanban-count { font-family: var(--serif); font-size: 1.2rem; color: var(--gold-bright); }
        .deal-card {
            background: #12100E;
            border: 1px solid var(--line-soft);
            border-radius: 14px;
            padding: 14px;
            transition: border-color 0.2s;
        }
        .deal-card:hover { border-color: rgba(200, 164, 100, 0.45); }
        .deal-top { display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 6px; }
        .deal-card h4 { font-family: var(--sans); font-size: 0.9rem; font-weight: 500; color: var(--ivory); margin-bottom: 2px; }
        .deal-meta { font-size: 0.76rem; color: var(--ivory-muted); margin-bottom: 8px; }
        .deal-price { font-family: var(--serif); font-size: 1.15rem; color: var(--gold-bright); }
        .deal-actions { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--line-soft); }

        /* Management Forms & Lists */
        .management-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; margin: 14px 0; }
        .manage-item {
            display: flex;
            gap: 16px;
            align-items: center;
            padding: 16px 0;
            border-bottom: 1px solid var(--line-soft);
        }
        .manage-item:last-child { border-bottom: 0; }
        .manage-item img {
            width: 68px; height: 68px;
            object-fit: cover;
            object-position: center top;
            border-radius: 14px;
            background: #141110;
            border: 1px solid var(--line);
            flex-shrink: 0;
        }
        .item-copy { flex: 1; min-width: 0; }
        .item-copy strong { display: block; font-size: 1rem; color: var(--ivory); margin-bottom: 2px; }
        .item-copy p { font-size: 0.83rem; color: var(--ivory-soft); }
        .item-copy small { font-size: 0.74rem; color: var(--ivory-muted); }
        .item-actions { display: flex; gap: 8px; flex-wrap: wrap; }
        .toggle-row { display: inline-flex; align-items: center; gap: 8px; font-size: 0.82rem; color: var(--ivory-soft); cursor: pointer; margin: 6px 0 14px; }
        .toggle-row input { accent-color: var(--gold); width: 16px; height: 16px; }

        /* Modal for Patient CRM Editing */
        .modal-backdrop {
            position: fixed;
            inset: 0;
            z-index: 1000;
            background: rgba(0, 0, 0, 0.78);
            backdrop-filter: blur(10px);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 18px;
        }
        .modal-box {
            width: min(490px, 100%);
            background: #0C0A09;
            border: 1px solid var(--line);
            border-radius: 22px;
            padding: 30px;
            box-shadow: 0 36px 90px rgba(0, 0, 0, 0.85);
            position: relative;
        }
        .modal-close {
            position: absolute;
            top: 18px; right: 18px;
            width: 34px; height: 34px;
            border-radius: 50%;
            background: transparent;
            border: 1px solid var(--line);
            color: var(--ivory);
            display: grid; place-items: center;
            cursor: pointer;
        }

        /* Toast */
        .toast {
            position: fixed;
            bottom: 24px; right: 24px;
            z-index: 2000;
            background: #141110;
            border: 1px solid var(--gold);
            color: var(--ivory);
            padding: 13px 20px;
            border-radius: 999px;
            font-size: 0.82rem;
            box-shadow: 0 18px 45px rgba(0,0,0,0.7);
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .empty-state { text-align: center; padding: 34px 16px; color: var(--ivory-muted); font-size: 0.86rem; }

        /* Responsive */
        @media (max-width: 1120px) {
            .kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            .charts-grid, .charts-grid-even { grid-template-columns: 1fr; }
        }
        @media (max-width: 860px) {
            body { flex-direction: column; }
            .sidebar {
                position: fixed;
                left: 0; top: 0; bottom: 0;
                transform: translateX(-100%);
                transition: transform 0.3s var(--ease);
                box-shadow: 24px 0 60px rgba(0, 0, 0, 0.8);
            }
            .sidebar.open { transform: translateX(0); }
            .mobile-menu-btn { display: grid; }
            .topbar { padding: 14px 18px; }
            .content { padding: 18px 16px 40px; }
            .kpi-grid { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body>

    <!-- LUXURY LOGIN SCREEN -->
    <div id="login-screen">
        <div class="login-card">
            <div class="brand-monogram">S</div>
            <span class="login-eyebrow">SmileCraft Atelier</span>
            <h2>Executive Portal</h2>
            <p class="login-sub">Private Admin Console &amp; Patient CRM</p>
            <div class="login-error" id="login-error"></div>
            <form id="login-form">
                <label class="field-label" for="email">Admin Email</label>
                <input type="email" id="email" class="lux-input" placeholder="admin@smilecraft.pk" autocomplete="email" required>
                <label class="field-label" for="password">Password</label>
                <input type="password" id="password" class="lux-input" placeholder="Enter your password" autocomplete="current-password" required>
                <button type="submit" id="login-btn" class="btn btn-gold" style="width:100%;margin-top:8px;">
                    <i data-lucide="shield-check" class="ico-sm"></i> Secure Sign In
                </button>
            </form>
            <a href="/" class="login-back"><i data-lucide="arrow-left" class="ico-sm"></i> Return to Studio Website</a>
        </div>
    </div>

    <!-- SIDEBAR -->
    <aside class="sidebar" id="sidebar">
        <div class="sidebar-brand">
            <div class="brand-monogram">S</div>
            <div>
                <strong>SmileCraft</strong>
                <small>Admin &amp; CRM</small>
            </div>
        </div>

        <div class="nav-group-label">Workspace</div>
        <div class="sidebar-item active" data-target="dash" data-title="Overview" data-sub="Live Revenue & Clinic Pulse"><i data-lucide="layout-dashboard" class="ico-md"></i> Overview</div>
        <div class="sidebar-item" data-target="pipeline" data-title="CRM Pipeline" data-sub="Booking Stages & Conversions"><i data-lucide="kanban" class="ico-md"></i> CRM Pipeline</div>
        <div class="sidebar-item" data-target="appts" data-title="Appointments" data-sub="Schedule, Filter & Export"><i data-lucide="calendar-clock" class="ico-md"></i> Appointments</div>
        <div class="sidebar-item" data-target="patients" data-title="Patients CRM" data-sub="Leads, VIPs & Follow-Ups"><i data-lucide="users" class="ico-md"></i> Patients CRM</div>
        <div class="sidebar-item" data-target="messages" data-title="Inquiries" data-sub="Website Callback Messages"><i data-lucide="inbox" class="ico-md"></i> Inquiries <span class="nav-badge hidden" id="unread-badge">0</span></div>

        <div class="nav-group-label">Studio Content</div>
        <div class="sidebar-item" data-target="specialists" data-title="Specialists" data-sub="Doctors & Credentials"><i data-lucide="stethoscope" class="ico-md"></i> Specialists</div>
        <div class="sidebar-item" data-target="services" data-title="Treatments" data-sub="Services, Pricing & Media"><i data-lucide="sparkles" class="ico-md"></i> Treatments</div>
        <div class="sidebar-item" data-target="settings" data-title="Clinic Settings" data-sub="Identity, Hours & Contact"><i data-lucide="settings" class="ico-md"></i> Settings</div>

        <div class="nav-group-label">Security</div>
        <div class="sidebar-item" data-target="password-settings" data-title="Security" data-sub="Update Admin Credentials"><i data-lucide="key-round" class="ico-md"></i> Change Password</div>

        <div class="sidebar-spacer"></div>
        <a class="sidebar-item" href="/" target="_blank" rel="noopener"><i data-lucide="external-link" class="ico-md"></i> View Live Site</a>
        <div class="sidebar-item" id="logout-btn" style="color:var(--rose);"><i data-lucide="log-out" class="ico-md"></i> Sign Out</div>
    </aside>

    <!-- MAIN CONTENT -->
    <div class="main-wrap">
        <header class="topbar">
            <div class="topbar-left">
                <button type="button" class="mobile-menu-btn" id="sidebar-toggle" aria-label="Toggle sidebar"><i data-lucide="menu" class="ico-md"></i></button>
                <div>
                    <h1 id="page-title">Overview</h1>
                    <div class="topbar-sub" id="page-sub">Live Revenue &amp; Clinic Pulse</div>
                </div>
            </div>
            <div class="topbar-actions">
                <button type="button" class="btn btn-outline btn-xs" id="refresh-btn"><i data-lucide="refresh-cw" class="ico-sm"></i> Refresh</button>
                <button type="button" class="btn btn-gold btn-xs" onclick="goView('pipeline')"><i data-lucide="kanban" class="ico-sm"></i> CRM Pipeline</button>
            </div>
        </header>

        <main class="content">
            <!-- 1. EXECUTIVE OVERVIEW -->
            <section id="dash" class="view">
                <div class="hero-banner">
                    <div>
                        <div class="banner-pills" style="margin-top:0;margin-bottom:10px;">
                            <span class="meta-chip"><span class="live-dot"></span> Live MongoDB Sync</span>
                            <span class="meta-chip" id="banner-conv">Conversion: —%</span>
                            <span class="meta-chip" id="banner-avg">Avg. Value: PKR —</span>
                        </div>
                        <h2 id="dash-greeting">Welcome to SmileCraft Atelier</h2>
                        <p id="dash-subtitle">Executive overview of bookings, patient pipeline, revenue trend, and inquiries.</p>
                    </div>
                    <div class="banner-actions">
                        <button type="button" class="btn btn-outline btn-xs" onclick="goView('messages')"><i data-lucide="inbox" class="ico-sm"></i> Inquiries</button>
                        <button type="button" class="btn btn-gold btn-xs" onclick="goView('appts')"><i data-lucide="calendar-clock" class="ico-sm"></i> Appointments</button>
                    </div>
                </div>

                <div class="filter-strip" aria-label="Overview filters">
                    <div class="filter-pills" id="dash-range-pills">
                        <button type="button" class="pill active" data-range="all">All Time</button>
                        <button type="button" class="pill" data-range="30d">30 Days</button>
                        <button type="button" class="pill" data-range="90d">90 Days</button>
                        <button type="button" class="pill" data-range="6m">6 Months</button>
                        <button type="button" class="pill" data-range="year">This Year</button>
                    </div>
                    <div class="filter-group">
                        <select class="filter-select" id="dash-dentist-filter" aria-label="Filter by specialist">
                            <option value="">All Specialists</option>
                        </select>
                        <select class="filter-select" id="dash-service-filter" aria-label="Filter by treatment">
                            <option value="">All Treatments</option>
                        </select>
                        <button type="button" class="btn btn-outline btn-xs" id="dash-reset-filters"><i data-lucide="rotate-ccw" class="ico-sm"></i> Reset</button>
                    </div>
                </div>

                <div class="kpi-grid" id="stats-grid">
                    <div class="kpi-card"><div><div class="kpi-label">Loading...</div><div class="kpi-value">&mdash;</div></div></div>
                </div>

                <div class="charts-grid">
                    <div class="panel" style="margin-bottom:0;">
                        <div class="panel-head"><h3>6-Month Revenue Trend</h3><span class="badge confirmed">PKR</span></div>
                        <div class="chart-box"><canvas id="trendChart"></canvas></div>
                    </div>
                    <div class="panel" style="margin-bottom:0;">
                        <div class="panel-head"><h3>Pipeline Mix</h3></div>
                        <div class="chart-box"><canvas id="mixChart"></canvas></div>
                    </div>
                </div>

                <div class="charts-grid-even" style="margin-top:22px;">
                    <div class="panel" style="margin-bottom:0;">
                        <div class="panel-head"><h3>Appointments by Status</h3><span class="badge pending">Live Breakdown</span></div>
                        <div class="chart-box"><canvas id="apptChart"></canvas></div>
                    </div>
                    <div class="panel" style="margin-bottom:0;">
                        <div class="panel-head"><h3>Top Treatments Demand</h3></div>
                        <div class="chart-box"><canvas id="serviceChart"></canvas></div>
                    </div>
                </div>

                <div class="charts-grid-even" style="margin-top:22px;">
                    <div class="panel" style="margin-bottom:0;">
                        <div class="panel-head"><h3>Client Query Topics</h3><button type="button" class="btn btn-outline btn-xs" onclick="goView('messages')">Open Inquiries</button></div>
                        <div id="topics-list"><div class="empty-state">No inquiries yet.</div></div>
                    </div>
                    <div class="panel" style="margin-bottom:0;">
                        <div class="panel-head"><h3>Upcoming Follow-Ups</h3><button type="button" class="btn btn-outline btn-xs" onclick="goView('patients')">Patients CRM</button></div>
                        <div id="followups-list"><div class="empty-state">No follow-ups scheduled yet.</div></div>
                    </div>
                </div>

                <div class="panel" style="margin-top:22px;">
                    <div class="panel-head">
                        <h3>Recent Booking Requests</h3>
                        <button type="button" class="btn btn-outline btn-xs" onclick="goView('appts')">View All</button>
                    </div>
                    <div class="table-wrap">
                        <table>
                            <thead><tr><th>Ref</th><th>Patient</th><th>Treatment</th><th>Fee</th><th>Date / Time</th><th>Status</th></tr></thead>
                            <tbody id="recent-appts-tbody"><tr><td colspan="6" class="empty-state">Loading recent bookings...</td></tr></tbody>
                        </table>
                    </div>
                </div>
            </section>

            <!-- 2. CRM PIPELINE (KANBAN) -->
            <section id="pipeline" class="view hidden">
                <div class="filter-strip" aria-label="CRM pipeline filters">
                    <div class="search-wrap" style="max-width:290px;">
                        <i data-lucide="search" class="ico-sm"></i>
                        <input type="text" class="lux-input" id="kanban-search" placeholder="Search ref, patient, or phone...">
                    </div>
                    <div class="filter-group">
                        <select class="filter-select" id="kanban-dentist-filter" aria-label="Filter pipeline by specialist"><option value="">All Specialists</option></select>
                        <select class="filter-select" id="kanban-service-filter" aria-label="Filter pipeline by treatment"><option value="">All Treatments</option></select>
                        <select class="filter-select" id="kanban-time-filter" aria-label="Filter pipeline by timeframe">
                            <option value="all">All Dates</option>
                            <option value="today">Today</option>
                            <option value="upcoming">Upcoming</option>
                            <option value="past">Past</option>
                        </select>
                        <button type="button" class="btn btn-outline btn-xs" id="kanban-reset-filters"><i data-lucide="rotate-ccw" class="ico-sm"></i> Reset</button>
                    </div>
                </div>
                <div class="kanban-grid" id="kanban-board">
                    <div class="empty-state">Loading pipeline...</div>
                </div>
            </section>

            <!-- 3. APPOINTMENTS -->
            <section id="appts" class="view hidden">
                <div class="panel">
                    <div class="toolbar">
                        <div class="search-wrap">
                            <i data-lucide="search" class="ico-sm"></i>
                            <input type="text" class="lux-input" id="appt-search" placeholder="Search ref, patient, email, phone, or treatment...">
                        </div>
                        <div class="filter-pills" id="appt-filters">
                            <button type="button" class="pill active" data-filter="all">All</button>
                            <button type="button" class="pill" data-filter="pending">Pending</button>
                            <button type="button" class="pill" data-filter="confirmed">Confirmed</button>
                            <button type="button" class="pill" data-filter="completed">Completed</button>
                            <button type="button" class="pill" data-filter="cancelled">Cancelled</button>
                        </div>
                        <button type="button" class="btn btn-outline btn-xs" id="export-appts-btn"><i data-lucide="download" class="ico-sm"></i> Export CSV</button>
                    </div>
                    <div class="filter-group" style="margin-bottom:16px;padding-bottom:14px;border-bottom:1px solid var(--line-soft);">
                        <select class="filter-select" id="appt-dentist-filter" aria-label="Filter appointments by specialist"><option value="">All Specialists</option></select>
                        <select class="filter-select" id="appt-service-filter" aria-label="Filter appointments by treatment"><option value="">All Treatments</option></select>
                        <input type="date" class="filter-date" id="appt-from" aria-label="From date" title="From date">
                        <input type="date" class="filter-date" id="appt-to" aria-label="To date" title="To date">
                        <button type="button" class="btn btn-outline btn-xs" id="appt-reset-filters"><i data-lucide="rotate-ccw" class="ico-sm"></i> Reset</button>
                    </div>
                    <div class="table-wrap">
                        <table>
                            <thead><tr><th>Ref</th><th>Patient</th><th>Contact</th><th>Treatment</th><th>Doctor</th><th>Date / Time</th><th>Status</th><th>Actions</th></tr></thead>
                            <tbody id="appts-tbody"></tbody>
                        </table>
                    </div>
                </div>
            </section>

            <!-- 4. PATIENTS CRM -->
            <section id="patients" class="view hidden">
                <div class="panel">
                    <div class="toolbar">
                        <div class="search-wrap">
                            <i data-lucide="search" class="ico-sm"></i>
                            <input type="text" class="lux-input" id="patient-search" placeholder="Search patient name, email, or phone...">
                        </div>
                        <div class="filter-pills" id="patient-filters">
                            <button type="button" class="pill active" data-filter="all">All</button>
                            <button type="button" class="pill" data-filter="lead">Leads</button>
                            <button type="button" class="pill" data-filter="active">Active</button>
                            <button type="button" class="pill" data-filter="vip">VIP</button>
                            <button type="button" class="pill" data-filter="inactive">Inactive</button>
                        </div>
                        <select class="filter-select" id="patient-followup-filter" aria-label="Filter patients by follow-up">
                            <option value="all">All Follow-Ups</option>
                            <option value="due">Due / Overdue</option>
                            <option value="upcoming">Upcoming</option>
                            <option value="none">No Follow-Up</option>
                        </select>
                        <button type="button" class="btn btn-outline btn-xs" id="patient-reset-filters"><i data-lucide="rotate-ccw" class="ico-sm"></i> Reset</button>
                    </div>
                    <div class="table-wrap">
                        <table>
                            <thead><tr><th>Patient</th><th>Email</th><th>Phone / WhatsApp</th><th>CRM Stage</th><th>Follow-Up</th><th>Notes</th><th>Joined</th><th>Action</th></tr></thead>
                            <tbody id="patients-tbody"></tbody>
                        </table>
                    </div>
                </div>
            </section>

            <!-- 5. INQUIRIES / MESSAGES -->
            <section id="messages" class="view hidden">
                <div class="panel">
                    <div class="toolbar">
                        <div class="search-wrap">
                            <i data-lucide="search" class="ico-sm"></i>
                            <input type="text" class="lux-input" id="msg-search" placeholder="Search client, topic, email, or query text...">
                        </div>
                        <div class="filter-pills" id="msg-filters">
                            <button type="button" class="pill active" data-filter="all">All</button>
                            <button type="button" class="pill" data-filter="unread">Unread</button>
                            <button type="button" class="pill" data-filter="contacted">Contacted</button>
                            <button type="button" class="pill" data-filter="resolved">Resolved</button>
                        </div>
                        <select class="filter-select" id="msg-topic-filter" aria-label="Filter inquiries by topic"><option value="">All Topics</option></select>
                        <button type="button" class="btn btn-outline btn-xs" id="msg-reset-filters"><i data-lucide="rotate-ccw" class="ico-sm"></i> Reset</button>
                    </div>
                    <div class="table-wrap">
                        <table>
                            <thead><tr><th>From</th><th>Contact</th><th>Query / Topic</th><th>Received</th><th>Status</th><th>Actions</th></tr></thead>
                            <tbody id="messages-tbody"></tbody>
                        </table>
                    </div>
                </div>
            </section>

            <!-- 6. SPECIALISTS -->
            <section id="specialists" class="view hidden">
                <div class="panel">
                    <div class="panel-head"><h3 id="dentist-form-title">Add Specialist</h3></div>
                    <form id="dentist-form">
                        <input type="hidden" id="dentist-id">
                        <div class="management-form">
                            <div><label class="field-label" for="dentist-name">Full Name *</label><input class="lux-input" id="dentist-name" placeholder="Dr. Ayesha Malik" required></div>
                            <div><label class="field-label" for="dentist-specialty">Specialty *</label><input class="lux-input" id="dentist-specialty" placeholder="Cosmetic Dentistry" required></div>
                            <div><label class="field-label" for="dentist-qualifications">Qualifications</label><input class="lux-input" id="dentist-qualifications" placeholder="BDS, FCPS"></div>
                            <div><label class="field-label" for="dentist-experience">Experience</label><input class="lux-input" id="dentist-experience" placeholder="8+ Years"></div>
                            <div><label class="field-label" for="dentist-image">Image URL (Optional)</label><input class="lux-input" id="dentist-image" placeholder="https://..."></div>
                            <div><label class="field-label" for="dentist-image-file">Upload Photo (&le;3.5 MB)</label><input class="lux-input" id="dentist-image-file" type="file" accept="image/jpeg,image/png,image/webp,image/gif"></div>
                        </div>
                        <img id="dentist-image-preview" alt="Preview" style="display:none;width:88px;height:88px;object-fit:cover;border-radius:14px;border:1px solid var(--line);margin-bottom:12px;">
                        <label class="field-label" for="dentist-description">Biography</label>
                        <textarea class="lux-input" id="dentist-description" rows="2" placeholder="Concise clinical biography..."></textarea>
                        <label class="toggle-row"><input type="checkbox" id="dentist-active" checked> Visible on public studio website</label>
                        <div style="display:flex;gap:10px;flex-wrap:wrap;">
                            <button class="btn btn-gold" type="submit">Save Specialist</button>
                            <button class="btn btn-outline" type="button" onclick="resetDentistForm()">Clear Form</button>
                        </div>
                    </form>
                </div>
                <div class="panel">
                    <div class="panel-head"><h3>Current Specialists</h3></div>
                    <div id="dentist-list">Loading...</div>
                </div>
            </section>

            <!-- 7. TREATMENTS -->
            <section id="services" class="view hidden">
                <div class="panel">
                    <div class="panel-head"><h3 id="service-form-title">Add Treatment</h3></div>
                    <form id="service-form">
                        <input type="hidden" id="service-id">
                        <div class="management-form">
                            <div><label class="field-label" for="service-name">Treatment Name *</label><input class="lux-input" id="service-name" placeholder="Laser Teeth Whitening" required></div>
                            <div><label class="field-label" for="service-price">Price (PKR) *</label><input class="lux-input" id="service-price" type="number" min="0" step="1" placeholder="15000" required></div>
                            <div><label class="field-label" for="service-duration">Duration (min) *</label><input class="lux-input" id="service-duration" type="number" min="1" step="1" placeholder="60" required></div>
                            <div><label class="field-label" for="service-image">Image URL (Optional)</label><input class="lux-input" id="service-image" placeholder="https://..."></div>
                            <div><label class="field-label" for="service-image-file">Upload Image (&le;3.5 MB)</label><input class="lux-input" id="service-image-file" type="file" accept="image/jpeg,image/png,image/webp,image/gif"></div>
                        </div>
                        <img id="service-image-preview" alt="Preview" style="display:none;width:130px;height:80px;object-fit:cover;border-radius:12px;border:1px solid var(--line);margin-bottom:12px;">
                        <label class="field-label" for="service-description">Description</label>
                        <textarea class="lux-input" id="service-description" rows="2" placeholder="Clear treatment summary shown on the website..."></textarea>
                        <label class="toggle-row"><input type="checkbox" id="service-active" checked> Visible on public studio website</label>
                        <div style="display:flex;gap:10px;flex-wrap:wrap;">
                            <button class="btn btn-gold" type="submit">Save Treatment</button>
                            <button class="btn btn-outline" type="button" onclick="resetServiceForm()">Clear Form</button>
                        </div>
                    </form>
                </div>
                <div class="panel">
                    <div class="panel-head"><h3>Current Treatments</h3></div>
                    <div id="service-list">Loading...</div>
                </div>
            </section>

            <!-- 8. SETTINGS -->
            <section id="settings" class="view hidden">
                <div class="panel" style="max-width:780px;">
                    <div class="panel-head"><h3>Clinic Identity &amp; Contact</h3></div>
                    <form id="settings-form">
                        <label class="field-label" for="setting-name">Clinic Name *</label>
                        <input class="lux-input" id="setting-name" required>
                        <div class="management-form">
                            <div><label class="field-label" for="setting-logo">Logo URL (Optional)</label><input class="lux-input" id="setting-logo" placeholder="https://..."></div>
                            <div><label class="field-label" for="setting-logo-file">Upload Logo</label><input class="lux-input" id="setting-logo-file" type="file" accept="image/jpeg,image/png,image/webp,image/gif"></div>
                        </div>
                        <img id="setting-logo-preview" alt="Logo preview" style="display:none;max-width:140px;max-height:80px;object-fit:contain;margin-bottom:12px;">
                        <label class="field-label" for="setting-about">About the Studio</label>
                        <textarea class="lux-input" id="setting-about" rows="3"></textarea>
                        <label class="field-label" for="setting-address">Address</label>
                        <input class="lux-input" id="setting-address">
                        <div class="management-form">
                            <div><label class="field-label" for="setting-phone">Phone / WhatsApp</label><input class="lux-input" id="setting-phone" placeholder="03165101890"></div>
                            <div><label class="field-label" for="setting-email">Email</label><input class="lux-input" id="setting-email" type="email" placeholder="contact@smilecraft.pk"></div>
                            <div><label class="field-label" for="setting-hours">Opening Hours</label><input class="lux-input" id="setting-hours" placeholder="Mon–Sat, 9 AM–8 PM"></div>
                        </div>
                        <button class="btn btn-gold" type="submit" style="margin-top:8px;">Save Clinic Information</button>
                    </form>
                </div>
            </section>

            <!-- 9. CHANGE PASSWORD -->
            <section id="password-settings" class="view hidden">
                <div class="panel" style="max-width:560px;">
                    <div class="panel-head"><h3>Update Admin Password</h3></div>
                    <p style="font-size:0.86rem;color:var(--ivory-soft);margin-bottom:18px;">Use a strong unique password of 12&ndash;128 characters. Updating your password signs you out cleanly so you can log in again.</p>
                    <form id="password-form" autocomplete="off">
                        <label class="field-label" for="current-admin-password">Current Password</label>
                        <input class="lux-input" id="current-admin-password" type="password" autocomplete="current-password" required>
                        <label class="field-label" for="new-admin-password">New Password (12&ndash;128 chars)</label>
                        <input class="lux-input" id="new-admin-password" type="password" minlength="12" maxlength="128" autocomplete="new-password" required>
                        <label class="field-label" for="confirm-admin-password">Confirm New Password</label>
                        <input class="lux-input" id="confirm-admin-password" type="password" minlength="12" maxlength="128" autocomplete="new-password" required>
                        <button class="btn btn-gold" type="submit" style="margin-top:6px;">Update Password</button>
                    </form>
                </div>
            </section>
        </main>
    </div>

    <!-- PATIENT CRM EDIT MODAL -->
    <div id="patient-modal" class="modal-backdrop hidden">
        <div class="modal-box">
            <button type="button" class="modal-close" onclick="closePatientModal()" aria-label="Close"><i data-lucide="x" class="ico"></i></button>
            <span class="login-eyebrow">Patient CRM Record</span>
            <h3 id="pm-name" style="font-size:1.85rem;margin-bottom:14px;">Patient</h3>
            <form id="patient-crm-form">
                <input type="hidden" id="pm-id">
                <label class="field-label" for="pm-stage">CRM Stage</label>
                <select class="lux-input" id="pm-stage">
                    <option value="lead">Lead</option>
                    <option value="active">Active Patient</option>
                    <option value="vip">VIP Client</option>
                    <option value="inactive">Inactive</option>
                </select>
                <label class="field-label" for="pm-followup">Next Follow-Up Date</label>
                <input type="date" class="lux-input" id="pm-followup" style="color-scheme:dark;">
                <label class="field-label" for="pm-notes">Clinical / Follow-Up Notes</label>
                <textarea class="lux-input" id="pm-notes" rows="3" maxlength="1200" placeholder="Treatment interests, preferred timing, reminders..."></textarea>
                <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:10px;">
                    <button type="button" class="btn btn-outline btn-xs" onclick="closePatientModal()">Cancel</button>
                    <button type="submit" class="btn btn-gold btn-xs">Save Record</button>
                </div>
            </form>
        </div>
    </div>

    <script>
        const safeText = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
        const safeTel = v => String(v || '').replace(/[^+0-9]/g, '');
        const safeWa = v => { const d = String(v || '').replace(/[^0-9]/g, ''); if (!d) return ''; return d.startsWith('0') ? '92' + d.slice(1) : d; };
        const fmtDateUtc = iso => {
            if (!iso) return '—';
            return new Date(iso).toLocaleString('en-PK', { timeZone: 'UTC', year: 'numeric', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' });
        };

        const api = async (endpoint, options = {}) => {
            const res = await fetch(endpoint, { ...options, headers: { 'Content-Type': 'application/json', ...options.headers } });
            if (res.status === 401) { document.getElementById('login-screen').classList.remove('hidden'); return null; }
            return res.json();
        };
        const showToast = msg => {
            const t = document.createElement('div');
            t.className = 'toast';
            t.textContent = msg;
            document.body.appendChild(t);
            setTimeout(() => t.remove(), 3200);
        };

        // State
        let apptCache = [];
        let patientCache = [];
        let msgCache = [];
        let apptFilter = 'all';
        let patientFilter = 'all';
        let msgFilter = 'all';
        let dashRange = 'all';
        let dashDentist = '';
        let dashService = '';
        let activeView = 'dash';

        const populateSelect = (id, values, allLabel, currentVal) => {
            const el = document.getElementById(id);
            if (!el) return;
            const opts = ['<option value="">' + safeText(allLabel) + '</option>']
                .concat(values.map(v => '<option value="' + safeText(v) + '">' + safeText(v) + '</option>'));
            el.innerHTML = opts.join('');
            if (currentVal && values.includes(currentVal)) el.value = currentVal;
        };

        // Mobile sidebar
        const sidebar = document.getElementById('sidebar');
        document.getElementById('sidebar-toggle').onclick = () => sidebar.classList.toggle('open');

        // Navigation helper
        window.goView = target => {
            const item = document.querySelector(\`.sidebar-item[data-target="\${target}"]\`);
            if (!item) return;
            document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
            document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
            item.classList.add('active');
            document.getElementById(target).classList.remove('hidden');
            document.getElementById('page-title').textContent = item.dataset.title || target;
            document.getElementById('page-sub').textContent = item.dataset.sub || '';
            activeView = target;
            sidebar.classList.remove('open');
            loadView(target);
        };
        document.querySelectorAll('.sidebar-item[data-target]').forEach(el => {
            el.onclick = () => window.goView(el.dataset.target);
        });
        const loadView = target => {
            if (target === 'dash') initDash();
            if (target === 'pipeline' || target === 'appts') loadAppts();
            if (target === 'patients') loadPatients();
            if (target === 'messages') loadMessages();
            if (target === 'specialists') loadDentists();
            if (target === 'services') loadServices();
            if (target === 'settings') loadSettings();
        };
        document.getElementById('refresh-btn').onclick = () => { loadView(activeView); showToast('Data refreshed'); };

        // Login / Logout
        document.getElementById('login-form').onsubmit = async e => {
            e.preventDefault();
            const errBox = document.getElementById('login-error');
            const btn = document.getElementById('login-btn');
            errBox.style.display = 'none';
            btn.disabled = true; btn.textContent = 'Signing in...';
            try {
                const res = await fetch('/api/admin/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: e.target.email.value, password: e.target.password.value })
                }).then(r => r.json());
                if (res?.success) {
                    document.getElementById('login-screen').classList.add('hidden');
                    initDash();
                } else {
                    errBox.textContent = res?.message || 'Invalid email or password.';
                    errBox.style.display = 'block';
                }
            } catch {
                errBox.textContent = 'Network error. Please try again.';
                errBox.style.display = 'block';
            } finally {
                btn.disabled = false;
                btn.innerHTML = '<i data-lucide="shield-check" class="ico-sm"></i> Secure Sign In';
                if (window.lucide) lucide.createIcons();
            }
        };
        document.getElementById('logout-btn').onclick = async () => {
            await api('/api/admin/logout', { method: 'POST' });
            window.location.reload();
        };

        // 1. Dashboard Overview
        async function initDash() {
            const check = await api('/api/admin/me');
            if (!check?.success) return;
            document.getElementById('login-screen').classList.add('hidden');
            const qs = new URLSearchParams({ range: dashRange });
            if (dashDentist) qs.set('dentist', dashDentist);
            if (dashService) qs.set('service', dashService);
            const stats = await api('/api/admin/dashboard?' + qs.toString());
            if (!stats?.success) return;
            const s = stats.data;
            if (s.filterOptions) {
                populateSelect('dash-dentist-filter', s.filterOptions.dentists || [], 'All Specialists', dashDentist);
                populateSelect('dash-service-filter', s.filterOptions.services || [], 'All Treatments', dashService);
            }
            const unreadBadge = document.getElementById('unread-badge');
            if (s.unreadMessages > 0) {
                unreadBadge.textContent = s.unreadMessages;
                unreadBadge.classList.remove('hidden');
            } else unreadBadge.classList.add('hidden');

            const rev = Number(s.confirmedRevenue || 0).toLocaleString('en-PK');
            const pendRev = Number(s.pendingRevenue || 0).toLocaleString('en-PK');
            document.getElementById('stats-grid').innerHTML = \`
                <div class="kpi-card" onclick="goView('appts')">
                    <div><div class="kpi-label">Total Bookings</div><div class="kpi-value">\${s.totalAppointments}</div><div class="kpi-note">\${s.confirmed} confirmed</div></div>
                    <div class="kpi-icon"><i data-lucide="calendar-check" class="ico-md"></i></div>
                </div>
                <div class="kpi-card" onclick="goView('pipeline')">
                    <div><div class="kpi-label">Pending Approval</div><div class="kpi-value" style="color:var(--gold-bright);">\${s.pending}</div><div class="kpi-note">PKR \${pendRev} queued</div></div>
                    <div class="kpi-icon"><i data-lucide="clock" class="ico-md"></i></div>
                </div>
                <div class="kpi-card" onclick="goView('appts')">
                    <div><div class="kpi-label">Completed Care</div><div class="kpi-value" style="color:var(--emerald);">\${s.completed}</div><div class="kpi-note">\${s.cancelled} cancelled</div></div>
                    <div class="kpi-icon"><i data-lucide="check-circle-2" class="ico-md"></i></div>
                </div>
                <div class="kpi-card" onclick="goView('patients')">
                    <div><div class="kpi-label">Total Patients</div><div class="kpi-value">\${s.totalPatients}</div><div class="kpi-note">CRM directory records</div></div>
                    <div class="kpi-icon"><i data-lucide="users" class="ico-md"></i></div>
                </div>
                <div class="kpi-card" onclick="goView('pipeline')">
                    <div><div class="kpi-label">Confirmed Revenue</div><div class="kpi-value" style="font-size:1.9rem;color:var(--gold-bright);">PKR \${rev}</div><div class="kpi-note">Confirmed + completed</div></div>
                    <div class="kpi-icon"><i data-lucide="trending-up" class="ico-md"></i></div>
                </div>
                <div class="kpi-card" onclick="goView('messages')">
                    <div><div class="kpi-label">Unread Inquiries</div><div class="kpi-value" style="color:\${s.unreadMessages > 0 ? 'var(--gold-bright)' : 'var(--ivory)'};">\${s.unreadMessages || 0}</div><div class="kpi-note">\${s.totalMessages || 0} total messages</div></div>
                    <div class="kpi-icon"><i data-lucide="inbox" class="ico-md"></i></div>
                </div>
            \`;

            document.getElementById('recent-appts-tbody').innerHTML = (s.recentAppointments || []).map(a => \`
                <tr>
                    <td class="ref-code">\${safeText(a.reference)}</td>
                    <td><strong>\${safeText(a.patientName)}</strong></td>
                    <td>\${safeText(a.serviceName)}</td>
                    <td class="tabular">PKR \${Number(a.priceSnapshot || 0).toLocaleString('en-PK')}</td>
                    <td style="white-space:nowrap;">\${safeText(fmtDateUtc(a.startTime))}</td>
                    <td><span class="badge \${safeText(a.status)}">\${safeText(a.status)}</span></td>
                </tr>
            \`).join('') || '<tr><td colspan="6" class="empty-state">No bookings yet.</td></tr>';

            // Banner greeting + conversion stats
            const hr = new Date().getHours();
            const gWord = hr < 12 ? 'Good Morning' : hr < 17 ? 'Good Afternoon' : 'Good Evening';
            document.getElementById('dash-greeting').textContent = gWord + ', SmileCraft Atelier';
            document.getElementById('banner-conv').textContent = 'Conversion: ' + (s.conversionRate ?? 0) + '%';
            document.getElementById('banner-avg').textContent = 'Avg. Value: PKR ' + Number(s.avgTicket || 0).toLocaleString('en-PK');

            // Topics breakdown
            const topics = s.queryTopics || [];
            const maxT = Math.max(1, ...topics.map(x => x.count));
            document.getElementById('topics-list').innerHTML = topics.length ? topics.map(t => \`
                <div class="topic-row">
                    <div class="topic-meta"><strong>\${safeText(t.topic)}</strong><span class="tabular">\${t.count} queries</span></div>
                    <div class="topic-track"><div class="topic-fill" style="width:\${Math.round((t.count / maxT) * 100)}%;"></div></div>
                </div>
            \`).join('') : '<div class="empty-state">No client inquiries in this filter range.</div>';

            // Upcoming follow-ups
            const fups = s.followUpsDue || [];
            document.getElementById('followups-list').innerHTML = fups.length ? fups.map(p => \`
                <div class="followup-item">
                    <div><strong>\${safeText(p.name)} <span class="badge \${safeText(p.stage || 'lead')}" style="margin-left:6px;padding:2px 7px;">\${safeText(p.stage || 'lead')}</span></strong><small>\${safeText(p.notes || 'Follow-up scheduled')} &bull; Due \${safeText(p.followUpDate)}</small></div>
                    \${safeWa(p.phone) ? \`<a class="btn btn-outline btn-xs" target="_blank" rel="noopener" href="https://wa.me/\${safeWa(p.phone)}"><i data-lucide="message-circle" class="ico-sm"></i> Chat</a>\` : ''}
                </div>
            \`).join('') : '<div class="empty-state">No follow-ups scheduled yet.</div>';

            // Charts styled for dark luxury
            if (window._apptChart) window._apptChart.destroy();
            if (window._mixChart) window._mixChart.destroy();
            if (window._trendChart) window._trendChart.destroy();
            if (window._serviceChart) window._serviceChart.destroy();
            const fontColor = '#C6B9A6';
            const gridColor = 'rgba(200, 164, 100, 0.1)';

            const trend = s.monthlyTrend || [];
            window._trendChart = new Chart(document.getElementById('trendChart'), {
                type: 'line',
                data: {
                    labels: trend.map(x => x.label),
                    datasets: [{
                        label: 'Revenue (PKR)',
                        data: trend.map(x => x.revenue),
                        borderColor: '#E4C992',
                        backgroundColor: 'rgba(200, 164, 100, 0.18)',
                        borderWidth: 2.5,
                        tension: 0.38,
                        fill: true,
                        pointBackgroundColor: '#E4C992',
                        pointRadius: 4
                    }]
                },
                options: {
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        x: { ticks: { color: fontColor }, grid: { display: false } },
                        y: { ticks: { color: fontColor }, grid: { color: gridColor } }
                    }
                }
            });

            window._apptChart = new Chart(document.getElementById('apptChart'), {
                type: 'bar',
                data: {
                    labels: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
                    datasets: [{
                        label: 'Appointments',
                        data: [s.pending, s.confirmed, s.completed, s.cancelled],
                        backgroundColor: ['#E4C992', '#34D399', '#A5B4FC', '#F87171'],
                        borderRadius: 8,
                        barThickness: 38
                    }]
                },
                options: {
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        x: { ticks: { color: fontColor }, grid: { display: false } },
                        y: { ticks: { color: fontColor, precision: 0 }, grid: { color: gridColor } }
                    }
                }
            });

            window._mixChart = new Chart(document.getElementById('mixChart'), {
                type: 'doughnut',
                data: {
                    labels: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
                    datasets: [{
                        data: [s.pending, s.confirmed, s.completed, s.cancelled],
                        backgroundColor: ['#E4C992', '#34D399', '#A5B4FC', '#F87171'],
                        borderColor: '#0B0908',
                        borderWidth: 3
                    }]
                },
                options: {
                    maintainAspectRatio: false,
                    cutout: '66%',
                    plugins: { legend: { position: 'bottom', labels: { color: fontColor, boxWidth: 10, padding: 14 } } }
                }
            });

            const svcs = s.serviceBreakdown || [];
            window._serviceChart = new Chart(document.getElementById('serviceChart'), {
                type: 'bar',
                data: {
                    labels: svcs.map(x => x.name),
                    datasets: [{
                        label: 'Bookings',
                        data: svcs.map(x => x.count),
                        backgroundColor: ['#C8A464', '#34D399', '#A5B4FC', '#E4C992', '#F87171', '#94A3B8'],
                        borderRadius: 8
                    }]
                },
                options: {
                    indexAxis: 'y',
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        x: { ticks: { color: fontColor, precision: 0 }, grid: { color: gridColor } },
                        y: { ticks: { color: fontColor }, grid: { display: false } }
                    }
                }
            });
            if (window.lucide) lucide.createIcons();
        }

        // Dashboard Overview Filter Bindings
        document.querySelectorAll('#dash-range-pills .pill').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('#dash-range-pills .pill').forEach(p => p.classList.remove('active'));
                btn.classList.add('active');
                dashRange = btn.dataset.range;
                initDash();
            };
        });
        document.getElementById('dash-dentist-filter').onchange = e => { dashDentist = e.target.value; initDash(); };
        document.getElementById('dash-service-filter').onchange = e => { dashService = e.target.value; initDash(); };
        document.getElementById('dash-reset-filters').onclick = () => {
            dashRange = 'all'; dashDentist = ''; dashService = '';
            document.querySelectorAll('#dash-range-pills .pill').forEach(p => p.classList.toggle('active', p.dataset.range === 'all'));
            document.getElementById('dash-dentist-filter').value = '';
            document.getElementById('dash-service-filter').value = '';
            initDash();
        };

        // 2 & 3. Appointments + CRM Kanban Pipeline
        async function loadAppts() {
            const res = await api('/api/admin/appointments');
            if (!res?.success) return;
            apptCache = res.data || [];
            const doctors = [...new Set(apptCache.map(a => a.dentistName).filter(Boolean))].sort();
            const svcs = [...new Set(apptCache.map(a => a.serviceName).filter(Boolean))].sort();
            populateSelect('appt-dentist-filter', doctors, 'All Specialists', document.getElementById('appt-dentist-filter')?.value);
            populateSelect('appt-service-filter', svcs, 'All Treatments', document.getElementById('appt-service-filter')?.value);
            populateSelect('kanban-dentist-filter', doctors, 'All Specialists', document.getElementById('kanban-dentist-filter')?.value);
            populateSelect('kanban-service-filter', svcs, 'All Treatments', document.getElementById('kanban-service-filter')?.value);
            renderAppts();
            renderKanban();
        }

        function getFilteredAppts() {
            const q = (document.getElementById('appt-search')?.value || '').toLowerCase().trim();
            const doc = document.getElementById('appt-dentist-filter')?.value || '';
            const svc = document.getElementById('appt-service-filter')?.value || '';
            const fromVal = document.getElementById('appt-from')?.value || '';
            const toVal = document.getElementById('appt-to')?.value || '';
            return apptCache.filter(a => {
                if (apptFilter !== 'all' && a.status !== apptFilter) return false;
                if (doc && a.dentistName !== doc) return false;
                if (svc && a.serviceName !== svc) return false;
                if (fromVal || toVal) {
                    const ds = a.startTime ? new Date(a.startTime).toISOString().slice(0, 10) : '';
                    if (fromVal && ds < fromVal) return false;
                    if (toVal && ds > toVal) return false;
                }
                if (!q) return true;
                return [a.reference, a.patientName, a.patientEmail, a.patientPhone, a.serviceName, a.dentistName].some(v => String(v || '').toLowerCase().includes(q));
            });
        }

        function renderAppts() {
            const list = getFilteredAppts();
            document.getElementById('appts-tbody').innerHTML = list.map(a => \`
                <tr>
                    <td class="ref-code">\${safeText(a.reference)}</td>
                    <td><strong>\${safeText(a.patientName)}</strong></td>
                    <td>\${safeText(a.patientPhone)}<br><small style="color:var(--ivory-muted);">\${safeText(a.patientEmail)}</small></td>
                    <td>\${safeText(a.serviceName)}<br><small style="color:var(--gold);">PKR \${Number(a.priceSnapshot || 0).toLocaleString('en-PK')}</small></td>
                    <td>\${safeText(a.dentistName || '—')}</td>
                    <td style="white-space:nowrap;">\${safeText(fmtDateUtc(a.startTime))}</td>
                    <td><span class="badge \${safeText(a.status)}">\${safeText(a.status)}</span></td>
                    <td>
                        <div style="display:flex;gap:6px;align-items:center;">
                            <select onchange="updateApptStatus('\${safeText(a._id)}', this.value)" class="lux-input" style="padding:6px 8px;margin:0;width:auto;font-size:0.76rem;">
                                <option value="">Move...</option>
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirm</option>
                                <option value="completed">Complete</option>
                                <option value="cancelled">Cancel</option>
                            </select>
                            <button type="button" class="btn btn-danger btn-xs" onclick="deleteAppt('\${safeText(a._id)}')" aria-label="Delete booking"><i data-lucide="trash-2" class="ico-sm"></i></button>
                        </div>
                    </td>
                </tr>
            \`).join('') || '<tr><td colspan="8" class="empty-state">No matching appointments found.</td></tr>';
            if (window.lucide) lucide.createIcons();
        }

        function renderKanban() {
            const q = (document.getElementById('kanban-search')?.value || '').toLowerCase().trim();
            const doc = document.getElementById('kanban-dentist-filter')?.value || '';
            const svc = document.getElementById('kanban-service-filter')?.value || '';
            const tf = document.getElementById('kanban-time-filter')?.value || 'all';
            const todayIso = new Date().toISOString().slice(0, 10);
            const filtered = apptCache.filter(a => {
                if (doc && a.dentistName !== doc) return false;
                if (svc && a.serviceName !== svc) return false;
                if (tf !== 'all') {
                    const ds = a.startTime ? new Date(a.startTime).toISOString().slice(0, 10) : '';
                    if (tf === 'today' && ds !== todayIso) return false;
                    if (tf === 'upcoming' && ds < todayIso) return false;
                    if (tf === 'past' && ds >= todayIso) return false;
                }
                if (!q) return true;
                return [a.reference, a.patientName, a.patientPhone, a.serviceName, a.dentistName].some(v => String(v || '').toLowerCase().includes(q));
            });
            const cols = [
                { key: 'pending', label: 'New / Pending' },
                { key: 'confirmed', label: 'Confirmed' },
                { key: 'completed', label: 'Completed' },
                { key: 'cancelled', label: 'Cancelled' }
            ];
            document.getElementById('kanban-board').innerHTML = cols.map(c => {
                const items = filtered.filter(a => a.status === c.key);
                return \`<div class="kanban-col">
                    <div class="kanban-head"><strong>\${c.label}</strong><span class="kanban-count">\${items.length}</span></div>
                    \${items.map(a => \`
                        <div class="deal-card">
                            <div class="deal-top"><span class="ref-code" style="font-size:0.9rem;">\${safeText(a.reference)}</span><span class="badge \${c.key}">\${c.key}</span></div>
                            <h4>\${safeText(a.patientName)}</h4>
                            <div class="deal-meta">\${safeText(a.serviceName)} &bull; \${safeText(a.dentistName || 'Specialist')}<br>\${safeText(fmtDateUtc(a.startTime))}</div>
                            <div class="deal-price tabular">PKR \${Number(a.priceSnapshot || 0).toLocaleString('en-PK')}</div>
                            <div class="deal-actions">
                                \${safeWa(a.patientPhone) ? \`<a class="btn btn-outline btn-xs" target="_blank" rel="noopener" href="https://wa.me/\${safeWa(a.patientPhone)}"><i data-lucide="message-circle" class="ico-sm"></i></a>\` : ''}
                                \${c.key !== 'confirmed' ? \`<button type="button" class="btn btn-outline btn-xs" onclick="updateApptStatus('\${safeText(a._id)}','confirmed')">Confirm</button>\` : ''}
                                \${c.key !== 'completed' ? \`<button type="button" class="btn btn-gold btn-xs" onclick="updateApptStatus('\${safeText(a._id)}','completed')">Done</button>\` : ''}
                                \${c.key !== 'cancelled' ? \`<button type="button" class="btn btn-danger btn-xs" onclick="updateApptStatus('\${safeText(a._id)}','cancelled')">&times;</button>\` : ''}
                            </div>
                        </div>
                    \`).join('') || '<div class="empty-state" style="padding:20px 6px;">No items</div>'}
                </div>\`;
            }).join('');
            if (window.lucide) lucide.createIcons();
        }

        document.getElementById('appt-search').addEventListener('input', renderAppts);
        document.getElementById('appt-dentist-filter').onchange = renderAppts;
        document.getElementById('appt-service-filter').onchange = renderAppts;
        document.getElementById('appt-from').onchange = renderAppts;
        document.getElementById('appt-to').onchange = renderAppts;
        document.getElementById('appt-reset-filters').onclick = () => {
            document.getElementById('appt-search').value = '';
            document.getElementById('appt-dentist-filter').value = '';
            document.getElementById('appt-service-filter').value = '';
            document.getElementById('appt-from').value = '';
            document.getElementById('appt-to').value = '';
            apptFilter = 'all';
            document.querySelectorAll('#appt-filters .pill').forEach(p => p.classList.toggle('active', p.dataset.filter === 'all'));
            renderAppts();
        };
        document.getElementById('kanban-search').addEventListener('input', renderKanban);
        document.getElementById('kanban-dentist-filter').onchange = renderKanban;
        document.getElementById('kanban-service-filter').onchange = renderKanban;
        document.getElementById('kanban-time-filter').onchange = renderKanban;
        document.getElementById('kanban-reset-filters').onclick = () => {
            document.getElementById('kanban-search').value = '';
            document.getElementById('kanban-dentist-filter').value = '';
            document.getElementById('kanban-service-filter').value = '';
            document.getElementById('kanban-time-filter').value = 'all';
            renderKanban();
        };
        document.querySelectorAll('#appt-filters .pill').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('#appt-filters .pill').forEach(p => p.classList.remove('active'));
                btn.classList.add('active');
                apptFilter = btn.dataset.filter;
                renderAppts();
            };
        });
        document.getElementById('export-appts-btn').onclick = () => {
            const rows = [['Reference', 'Patient', 'Email', 'Phone', 'Treatment', 'Specialist', 'Fee (PKR)', 'Date/Time (UTC)', 'Status']];
            getFilteredAppts().forEach(a => rows.push([a.reference, a.patientName, a.patientEmail, a.patientPhone, a.serviceName, a.dentistName || '', a.priceSnapshot || 0, fmtDateUtc(a.startTime), a.status]));
            const csv = rows.map(r => r.map(v => '"' + String(v ?? '').replace(/"/g, '""') + '"').join(',')).join('\\n');
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url; a.download = 'SmileCraft_Appointments.csv'; a.click();
            URL.revokeObjectURL(url);
            showToast('CSV exported');
        };

        window.updateApptStatus = async (id, status) => {
            if (!status) return;
            const res = await api('/api/admin/appointments/' + id + '/status', { method: 'PATCH', body: JSON.stringify({ status }) });
            if (res?.success) { showToast('Booking moved to ' + status); loadAppts(); initDash(); }
            else showToast(res?.message || 'Could not update status');
        };
        window.deleteAppt = async id => {
            if (!confirm('Permanently delete this appointment record?')) return;
            const res = await api('/api/admin/appointments/' + id, { method: 'DELETE' });
            if (res?.success) { showToast('Appointment deleted'); loadAppts(); initDash(); }
            else showToast(res?.message || 'Could not delete appointment');
        };

        // 4. Patients CRM
        async function loadPatients() {
            const res = await api('/api/admin/patients');
            if (!res?.success) return;
            patientCache = res.data || [];
            renderPatients();
        }
        function renderPatients() {
            const q = (document.getElementById('patient-search')?.value || '').toLowerCase().trim();
            const fup = document.getElementById('patient-followup-filter')?.value || 'all';
            const todayIso = new Date().toISOString().slice(0, 10);
            const list = patientCache.filter(p => {
                const stage = p.stage || 'active';
                if (patientFilter !== 'all' && stage !== patientFilter) return false;
                if (fup !== 'all') {
                    const fd = p.followUpDate || '';
                    if (fup === 'none' && fd) return false;
                    if (fup === 'due' && (!fd || fd > todayIso)) return false;
                    if (fup === 'upcoming' && (!fd || fd <= todayIso)) return false;
                }
                if (!q) return true;
                return [p.name, p.email, p.phone, p.notes].some(v => String(v || '').toLowerCase().includes(q));
            });
            document.getElementById('patients-tbody').innerHTML = list.map(p => {
                const stage = p.stage || 'active';
                return \`<tr>
                    <td><strong>\${safeText(p.name)}</strong></td>
                    <td>\${safeText(p.email)}</td>
                    <td>\${safeText(p.phone)} \${safeWa(p.phone) ? \`<a style="color:var(--gold);margin-left:6px;" target="_blank" rel="noopener" href="https://wa.me/\${safeWa(p.phone)}">WhatsApp</a>\` : ''}</td>
                    <td><span class="badge \${safeText(stage)}">\${safeText(stage)}</span></td>
                    <td style="white-space:nowrap;">\${safeText(p.followUpDate || '—')}</td>
                    <td style="max-width:220px;">\${safeText(p.notes || '—')}</td>
                    <td style="white-space:nowrap;">\${safeText(p.createdAt ? new Date(p.createdAt).toLocaleDateString('en-PK') : '—')}</td>
                    <td><button type="button" class="btn btn-outline btn-xs" onclick="openPatientModal('\${safeText(p._id)}')">Edit CRM</button></td>
                </tr>\`;
            }).join('') || '<tr><td colspan="8" class="empty-state">No matching patients found.</td></tr>';
        }
        document.getElementById('patient-search').addEventListener('input', renderPatients);
        document.getElementById('patient-followup-filter').onchange = renderPatients;
        document.getElementById('patient-reset-filters').onclick = () => {
            document.getElementById('patient-search').value = '';
            document.getElementById('patient-followup-filter').value = 'all';
            patientFilter = 'all';
            document.querySelectorAll('#patient-filters .pill').forEach(p => p.classList.toggle('active', p.dataset.filter === 'all'));
            renderPatients();
        };
        document.querySelectorAll('#patient-filters .pill').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('#patient-filters .pill').forEach(p => p.classList.remove('active'));
                btn.classList.add('active');
                patientFilter = btn.dataset.filter;
                renderPatients();
            };
        });
        window.openPatientModal = id => {
            const p = patientCache.find(x => x._id === id);
            if (!p) return;
            document.getElementById('pm-id').value = p._id;
            document.getElementById('pm-name').textContent = p.name || 'Patient';
            document.getElementById('pm-stage').value = p.stage || 'active';
            document.getElementById('pm-followup').value = p.followUpDate || '';
            document.getElementById('pm-notes').value = p.notes || '';
            document.getElementById('patient-modal').classList.remove('hidden');
        };
        window.closePatientModal = () => document.getElementById('patient-modal').classList.add('hidden');
        document.getElementById('patient-crm-form').onsubmit = async e => {
            e.preventDefault();
            const id = document.getElementById('pm-id').value;
            const body = {
                stage: document.getElementById('pm-stage').value,
                followUpDate: document.getElementById('pm-followup').value,
                notes: document.getElementById('pm-notes').value
            };
            const res = await api('/api/admin/patients/' + id, { method: 'PATCH', body: JSON.stringify(body) });
            if (res?.success) { showToast('Patient CRM updated'); closePatientModal(); loadPatients(); }
            else showToast(res?.message || 'Could not update record');
        };

        // 5. Inquiries / Contact Messages
        async function loadMessages() {
            const res = await api('/api/admin/messages');
            if (!res?.success) return;
            msgCache = res.data || [];
            const topics = [...new Set(msgCache.map(m => m.topic).filter(Boolean))].sort();
            populateSelect('msg-topic-filter', topics, 'All Topics', document.getElementById('msg-topic-filter')?.value);
            renderMessages();
        }
        function renderMessages() {
            const q = (document.getElementById('msg-search')?.value || '').toLowerCase().trim();
            const topicVal = document.getElementById('msg-topic-filter')?.value || '';
            const list = msgCache.filter(m => {
                if (msgFilter !== 'all' && (m.status || 'unread') !== msgFilter) return false;
                if (topicVal && m.topic !== topicVal) return false;
                if (!q) return true;
                return [m.name, m.email, m.phone, m.topic, m.message].some(v => String(v || '').toLowerCase().includes(q));
            });
            document.getElementById('messages-tbody').innerHTML = list.map(m => {
                const st = m.status || 'unread';
                return \`<tr>
                    <td><strong>\${safeText(m.name)}</strong></td>
                    <td>\${safeText(m.phone)}<br><small style="color:var(--ivory-muted);">\${safeText(m.email)}</small></td>
                    <td style="max-width:320px;white-space:pre-wrap;">\${m.topic ? \`<span class="topic-pill">\${safeText(m.topic)}</span><br>\` : ''}\${safeText(m.message)}</td>
                    <td style="white-space:nowrap;">\${safeText(fmtDateUtc(m.createdAt))}</td>
                    <td><span class="badge \${safeText(st)}">\${safeText(st)}</span></td>
                    <td>
                        <div style="display:flex;gap:6px;align-items:center;">
                            <select onchange="updateMessage('\${safeText(m._id)}', this.value)" class="lux-input" style="padding:6px 8px;margin:0;width:auto;font-size:0.76rem;">
                                <option value="">Set...</option>
                                <option value="unread">Unread</option>
                                <option value="contacted">Contacted</option>
                                <option value="resolved">Resolved</option>
                            </select>
                            <button type="button" class="btn btn-danger btn-xs" onclick="deleteMessage('\${safeText(m._id)}')"><i data-lucide="trash-2" class="ico-sm"></i></button>
                        </div>
                    </td>
                </tr>\`;
            }).join('') || '<tr><td colspan="6" class="empty-state">No inquiries in this view.</td></tr>';
            if (window.lucide) lucide.createIcons();
        }
        document.getElementById('msg-search').addEventListener('input', renderMessages);
        document.getElementById('msg-topic-filter').onchange = renderMessages;
        document.getElementById('msg-reset-filters').onclick = () => {
            document.getElementById('msg-search').value = '';
            document.getElementById('msg-topic-filter').value = '';
            msgFilter = 'all';
            document.querySelectorAll('#msg-filters .pill').forEach(p => p.classList.toggle('active', p.dataset.filter === 'all'));
            renderMessages();
        };
        document.querySelectorAll('#msg-filters .pill').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('#msg-filters .pill').forEach(p => p.classList.remove('active'));
                btn.classList.add('active');
                msgFilter = btn.dataset.filter;
                renderMessages();
            };
        });
        window.updateMessage = async (id, status) => {
            if (!status) return;
            const res = await api('/api/admin/messages/' + id, { method: 'PATCH', body: JSON.stringify({ status }) });
            if (res?.success) { showToast('Inquiry updated'); loadMessages(); initDash(); }
        };
        window.deleteMessage = async id => {
            if (!confirm('Delete this inquiry?')) return;
            const res = await api('/api/admin/messages/' + id, { method: 'DELETE' });
            if (res?.success) { showToast('Inquiry deleted'); loadMessages(); initDash(); }
        };

        // Image upload helpers
        async function uploadImageFile(file) {
            if (!file) return '';
            if (!/^image\\/(jpeg|png|webp|gif)$/.test(file.type)) { showToast('Choose JPG, PNG, WEBP or GIF'); throw new Error('Invalid type'); }
            if (file.size > 3.5 * 1024 * 1024) { showToast('Image must be under 3.5 MB'); throw new Error('Too large'); }
            const dataUrl = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = () => reject(new Error('Could not read file'));
                reader.readAsDataURL(file);
            });
            const r = await api('/api/admin/upload-image', { method: 'POST', body: JSON.stringify({ dataUrl }) });
            if (!r?.success || !r.url) throw new Error(r?.message || 'Upload failed');
            return r.url;
        }
        function bindImageUpload(fileId, urlId, previewId) {
            const file = document.getElementById(fileId), preview = document.getElementById(previewId);
            file.addEventListener('change', () => {
                const f = file.files?.[0];
                if (!f) { preview.style.display = 'none'; return; }
                if (f.size > 3.5 * 1024 * 1024) { showToast('Image must be under 3.5 MB'); file.value = ''; return; }
                preview.src = URL.createObjectURL(f);
                preview.style.display = 'block';
            });
        }
        bindImageUpload('dentist-image-file', 'dentist-image', 'dentist-image-preview');
        bindImageUpload('service-image-file', 'service-image', 'service-image-preview');
        bindImageUpload('setting-logo-file', 'setting-logo', 'setting-logo-preview');
        const getImageValue = async (fileId, urlId) => {
            const file = document.getElementById(fileId).files?.[0];
            if (file) return await uploadImageFile(file);
            return document.getElementById(urlId).value.trim();
        };

        // 6. Specialists
        async function loadDentists() {
            const r = await api('/api/admin/dentists');
            if (!r?.success) return showToast(r?.message || 'Could not load specialists');
            window.dentistData = r.data || [];
            document.getElementById('dentist-list').innerHTML = window.dentistData.map(d => \`
                <div class="manage-item">
                    <img src="\${safeText(d.imageUrl || '')}" alt="" onerror="this.style.visibility='hidden'">
                    <div class="item-copy">
                        <strong>\${safeText(d.name)}</strong>
                        <p>\${safeText(d.specialty)} \${d.experience ? ' · ' + safeText(d.experience) : ''}</p>
                        <small>\${safeText(d.qualifications || '')} \${d.active ? ' · Visible' : ' · Hidden'}</small>
                    </div>
                    <div class="item-actions">
                        <button class="btn btn-outline btn-xs" onclick="editDentist('\${safeText(d._id)}')">Edit</button>
                        <button class="btn btn-danger btn-xs" onclick="deleteDentist('\${safeText(d._id)}')">Delete</button>
                    </div>
                </div>
            \`).join('') || '<div class="empty-state">No specialists yet.</div>';
        }
        window.editDentist = id => {
            const d = window.dentistData.find(x => x._id === id);
            if (!d) return;
            [['dentist-id','_id'],['dentist-name','name'],['dentist-specialty','specialty'],['dentist-qualifications','qualifications'],['dentist-experience','experience'],['dentist-image','imageUrl'],['dentist-description','description']].forEach(([el, k]) => document.getElementById(el).value = d[k] || '');
            document.getElementById('dentist-active').checked = d.active !== false;
            document.getElementById('dentist-form-title').textContent = 'Edit Specialist';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };
        window.resetDentistForm = () => {
            document.getElementById('dentist-form').reset();
            document.getElementById('dentist-id').value = '';
            document.getElementById('dentist-active').checked = true;
            document.getElementById('dentist-image-preview').style.display = 'none';
            document.getElementById('dentist-form-title').textContent = 'Add Specialist';
        };
        document.getElementById('dentist-form').onsubmit = async e => {
            e.preventDefault();
            const btn = e.submitter;
            if (btn) { btn.disabled = true; btn.textContent = 'Saving...'; }
            try {
                const id = document.getElementById('dentist-id').value;
                const body = {
                    name: document.getElementById('dentist-name').value,
                    specialty: document.getElementById('dentist-specialty').value,
                    qualifications: document.getElementById('dentist-qualifications').value,
                    experience: document.getElementById('dentist-experience').value,
                    imageUrl: await getImageValue('dentist-image-file', 'dentist-image'),
                    description: document.getElementById('dentist-description').value,
                    active: document.getElementById('dentist-active').checked
                };
                const r = await api(id ? '/api/admin/dentists/' + id : '/api/admin/dentists', { method: id ? 'PUT' : 'POST', body: JSON.stringify(body) });
                if (r?.success) { showToast('Specialist saved'); resetDentistForm(); loadDentists(); }
                else showToast(r?.message || 'Could not save specialist');
            } catch (err) { showToast(err?.message || 'Could not save specialist'); }
            finally { if (btn) { btn.disabled = false; btn.textContent = 'Save Specialist'; } }
        };
        window.deleteDentist = async id => {
            if (!confirm('Delete this specialist?')) return;
            const r = await api('/api/admin/dentists/' + id, { method: 'DELETE' });
            if (r?.success) { showToast('Specialist deleted'); loadDentists(); }
            else showToast('Could not delete specialist');
        };

        // 7. Services
        async function loadServices() {
            const r = await api('/api/admin/services');
            if (!r?.success) return showToast(r?.message || 'Could not load treatments');
            window.serviceData = r.data || [];
            document.getElementById('service-list').innerHTML = window.serviceData.map(s => \`
                <div class="manage-item">
                    <img src="\${safeText(s.imageUrl || '')}" alt="" onerror="this.style.visibility='hidden'">
                    <div class="item-copy">
                        <strong>\${safeText(s.name)}</strong>
                        <p>PKR \${Number(s.price || 0).toLocaleString('en-PK')} · \${Number(s.duration || 0)} min</p>
                        <small>\${safeText(s.description || '')} \${s.active ? ' · Visible' : ' · Hidden'}</small>
                    </div>
                    <div class="item-actions">
                        <button class="btn btn-outline btn-xs" onclick="editService('\${safeText(s._id)}')">Edit</button>
                        <button class="btn btn-danger btn-xs" onclick="deleteService('\${safeText(s._id)}')">Delete</button>
                    </div>
                </div>
            \`).join('') || '<div class="empty-state">No treatments yet.</div>';
        }
        window.editService = id => {
            const s = window.serviceData.find(x => x._id === id);
            if (!s) return;
            [['service-id','_id'],['service-name','name'],['service-price','price'],['service-duration','duration'],['service-image','imageUrl'],['service-description','description']].forEach(([el, k]) => document.getElementById(el).value = s[k] ?? '');
            document.getElementById('service-active').checked = s.active !== false;
            document.getElementById('service-form-title').textContent = 'Edit Treatment';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };
        window.resetServiceForm = () => {
            document.getElementById('service-form').reset();
            document.getElementById('service-id').value = '';
            document.getElementById('service-active').checked = true;
            document.getElementById('service-image-preview').style.display = 'none';
            document.getElementById('service-form-title').textContent = 'Add Treatment';
        };
        document.getElementById('service-form').onsubmit = async e => {
            e.preventDefault();
            const btn = e.submitter;
            if (btn) { btn.disabled = true; btn.textContent = 'Saving...'; }
            try {
                const id = document.getElementById('service-id').value;
                const body = {
                    name: document.getElementById('service-name').value,
                    price: Number(document.getElementById('service-price').value),
                    duration: Number(document.getElementById('service-duration').value),
                    imageUrl: await getImageValue('service-image-file', 'service-image'),
                    description: document.getElementById('service-description').value,
                    active: document.getElementById('service-active').checked
                };
                const r = await api(id ? '/api/admin/services/' + id : '/api/admin/services', { method: id ? 'PUT' : 'POST', body: JSON.stringify(body) });
                if (r?.success) { showToast('Treatment saved'); resetServiceForm(); loadServices(); }
                else showToast(r?.message || 'Could not save treatment');
            } catch (err) { showToast(err?.message || 'Could not save treatment'); }
            finally { if (btn) { btn.disabled = false; btn.textContent = 'Save Treatment'; } }
        };
        window.deleteService = async id => {
            if (!confirm('Delete this treatment?')) return;
            const r = await api('/api/admin/services/' + id, { method: 'DELETE' });
            if (r?.success) { showToast('Treatment deleted'); loadServices(); }
            else showToast('Could not delete treatment');
        };

        // 8. Settings
        async function loadSettings() {
            const r = await api('/api/admin/settings');
            if (!r?.success) return showToast(r?.message || 'Could not load settings');
            const s = r.data || {};
            [['setting-name','clinicName'],['setting-logo','logoUrl'],['setting-about','about'],['setting-address','address'],['setting-phone','phone'],['setting-email','email'],['setting-hours','hours']].forEach(([el, k]) => document.getElementById(el).value = s[k] || '');
        }
        document.getElementById('settings-form').onsubmit = async e => {
            e.preventDefault();
            const btn = e.submitter;
            if (btn) { btn.disabled = true; btn.textContent = 'Saving...'; }
            try {
                const body = {
                    clinicName: document.getElementById('setting-name').value,
                    logoUrl: await getImageValue('setting-logo-file', 'setting-logo'),
                    about: document.getElementById('setting-about').value,
                    address: document.getElementById('setting-address').value,
                    phone: document.getElementById('setting-phone').value,
                    email: document.getElementById('setting-email').value,
                    hours: document.getElementById('setting-hours').value
                };
                const r = await api('/api/admin/settings', { method: 'PUT', body: JSON.stringify(body) });
                if (r?.success) showToast('Clinic information saved');
                else showToast(r?.message || 'Could not save settings');
            } catch (err) { showToast(err?.message || 'Could not save settings'); }
            finally { if (btn) { btn.disabled = false; btn.textContent = 'Save Clinic Information'; } }
        };

        // 9. Password
        document.getElementById('password-form').onsubmit = async e => {
            e.preventDefault();
            const currentPassword = document.getElementById('current-admin-password').value;
            const newPassword = document.getElementById('new-admin-password').value;
            const confirmPassword = document.getElementById('confirm-admin-password').value;
            if (newPassword !== confirmPassword) return showToast('New passwords do not match');
            const btn = e.submitter;
            if (btn) { btn.disabled = true; btn.textContent = 'Updating...'; }
            try {
                const r = await api('/api/admin/password', { method: 'POST', body: JSON.stringify({ currentPassword, newPassword, confirmPassword }) });
                if (r?.success) { e.target.reset(); showToast(r.message || 'Password updated.'); setTimeout(() => window.location.reload(), 1200); }
                else showToast(r?.message || 'Could not update password');
            } catch { showToast('Could not update password.'); }
            finally { if (btn) { btn.disabled = false; btn.textContent = 'Update Password'; } }
        };

        // Boot
        window.addEventListener('DOMContentLoaded', () => {
            if (window.lucide) lucide.createIcons();
            initDash();
        });
    </script>
</body>
</html>`;
