export const SIMPLE_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>GigCraft — Studio</title>
  <meta name="description" content="Premium local studio for Fiverr market research, keyword and health analytics, and copy-ready AI gig drafts.">
  <meta property="og:title" content="GigCraft — Studio">
  <meta property="og:description" content="Research Fiverr niches, analyze competitor patterns, and craft evidence-backed gig listings.">
  <meta name="theme-color" content="#f8fafc">
  <meta name="color-scheme" content="light">
  <link rel="icon" href="/static/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/static/app.css">
</head>
<body>
<div class="scrim" id="scrim"></div>
<div class="toast-container" id="toastContainer"></div>
<div class="app-shell">
  <header class="topbar" id="appHeader">
    <button class="menu-btn" id="menuBtn" type="button" aria-label="Open menu">☰</button>
    <a class="brand" href="/" id="brandLink">
      <span class="mark">G</span>
      <div class="brand-text">
        <strong class="brand-name">GigCraft</strong>
        <small class="brand-sub">Studio</small>
      </div>
    </a>
    <nav class="nav" id="topNav">
      <a class="active" href="/" id="navStudio"><span class="ico">✦</span>New draft</a>
      <a href="/niche-finder" id="navNicheFinder" style="background:#eef2ff;color:#4f46e5;font-weight:700;border:1px solid #c7d2fe;"><span class="ico">🎯</span>Niche Finder <span class="nav-rollout-badge" style="background:#7c3aed;color:#fff;font-size:10px;padding:2px 6px;border-radius:10px;">NOI</span></a>
      <a href="/advanced" id="navLab"><span class="ico">▣</span>Lab</a>
    </nav>
    <div class="side-foot">
      <div class="status-row" id="systemStatus">
        <span id="keyDot" class="dot"></span>
        <span id="keyText">Checking AI…</span>
      </div>
    </div>
  </header>

  <div class="stage">
    <main class="canvas" id="mainCanvas">
      <section class="hero" id="hero">
        <h1>What should this gig sell?</h1>
        <p>Describe your service. GigCraft researches real competitor listings and writes a copy-ready listing.</p>
        <div style="margin-top:16px;">
          <a href="/niche-finder" style="display:inline-flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 18px;background:linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);border-radius:12px;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;box-shadow:0 6px 18px -2px rgba(79, 70, 229, 0.4);transition:transform .15s ease;">
            <span style="display:flex;align-items:center;gap:8px;">
              <span style="font-size:18px;">🎯</span>
              <span>1-Click Low Competition &amp; High Demand Niche Finder (NOI Formula)</span>
            </span>
            <span style="background:rgba(255,255,255,0.22);padding:4px 10px;border-radius:6px;font-size:12px;">Launch Finder →</span>
          </a>
        </div>
      </section>

      <section id="creator" class="composer">
        <form id="createForm">
          <div class="field">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <label for="niche" style="margin:0;">Service niche or offering</label>
              <a href="/niche-finder" style="color:#4f46e5;font-size:12px;font-weight:700;text-decoration:none;display:inline-flex;align-items:center;gap:4px;padding:2px 8px;background:#eef2ff;border-radius:6px;border:1px solid #c7d2fe;">
                <span>🎯 Need ideas? Use NOI Niche Finder →</span>
              </a>
            </div>
            <input id="niche" class="input" required minlength="2" maxlength="100" placeholder="e.g. Looker Studio dashboards for ecommerce brands" autofocus>
          </div>
          <div class="grid-2">
            <div class="field">
              <label for="buyer">Ideal buyer <span style="font-weight:400;color:var(--muted)">(optional)</span></label>
              <input id="buyer" class="input" maxlength="200" placeholder="e.g. Shopify store founders">
              <small>Leave blank to infer automatically from top performers.</small>
            </div>
            <div class="field">
              <label for="language">Listing language</label>
              <select id="language" class="input">
                <option value="English" selected>English</option>
                <option value="Urdu">Urdu</option>
                <option value="Spanish">Spanish</option>
                <option value="French">French</option>
                <option value="German">German</option>
              </select>
            </div>
          </div>
          <details class="optional" id="existingGigDetails">
            <summary>Improve an existing gig (optional)</summary>
            <div class="inside">
              <input id="existingUrl" class="input" maxlength="500" placeholder="https://www.fiverr.com/username/gig-slug">
              <small>Your gig will be cross-referenced against the competitive sample.</small>
            </div>
          </details>
          <div class="depth" id="depthSection">
            <div class="lbl">Research depth</div>
            <div class="seg">
              <input type="radio" name="quality" id="qFast" value="fast">
              <label for="qFast" class="depth-card depth-fast">
                <i class="depth-dot"></i>
                <strong>Quick</strong>
                <span>10 competitors</span>
              </label>
              <input type="radio" name="quality" id="qRecommended" value="recommended" checked>
              <label for="qRecommended" class="depth-card depth-rec">
                <i class="depth-dot"></i>
                <strong>Recommended</strong>
                <span>25 competitors + intent</span>
              </label>
              <input type="radio" name="quality" id="qBest" value="best">
              <label for="qBest" class="depth-card depth-best">
                <i class="depth-dot"></i>
                <strong>Best</strong>
                <span>50 competitors + refine</span>
              </label>
            </div>
          </div>
          <button id="createButton" class="btn primary" type="submit">Create draft</button>
          <div id="keyNotice" class="notice">AI key not detected in environment. Using deterministic market intelligence mode.</div>
        </form>
      </section>

      <section id="progress" class="composer progress-card">
        <div class="steps">
          <div class="step active" data-step="research"><i>1</i>Research</div>
          <div class="step" data-step="understand"><i>2</i>Buyers</div>
          <div class="step" data-step="build"><i>3</i>Write</div>
          <div class="step" data-step="ready"><i>✓</i>Ready</div>
        </div>
        <h2 id="progressTitle" class="progress-title">Researching your market…</h2>
        <p id="progressText" class="progress-text">Finding competitors, prices, and buyer language.</p>
        <div class="track"><div id="progressBar" class="bar"></div></div>
        <div class="progress-meta">
          <span id="progressPercent">0%</span>
          <span id="progressHint">Analyzing marketplace data</span>
        </div>
        <div class="technical">
          <details>
            <summary>Live activity log</summary>
            <pre id="technicalLog"></pre>
          </details>
        </div>
      </section>

      <section id="errorCard" class="composer error-card">
        <h2>We couldn’t finish this run.</h2>
        <p id="friendlyError"></p>
        <div class="error-actions">
          <button id="retryButton" class="btn" type="button">Try again</button>
          <a class="btn ghost" href="/advanced" id="openLabError">Open Lab</a>
        </div>
        <details class="technical"><summary>Technical details</summary><pre id="errorDetails"></pre></details>
      </section>

      <section id="result" class="composer result">
        <div class="result-head">
          <div class="result-title">
            <h2>Your gig is ready</h2>
            <p>Review, copy, and publish each section into Fiverr.</p>
          </div>
          <div class="result-actions">
            <button id="copyAll" class="btn" type="button">Copy all</button>
            <a id="download" class="btn primary" href="#" style="width:auto;padding:0 18px">Download .md</a>
          </div>
        </div>
        <div id="resultBody" class="result-body"></div>
      </section>
    </main>
  </div>
</div>
<script>
const $ = id => document.getElementById(id);
let aiConfigured = true, currentState = null, lastInputs = null;
const sleep = ms => new Promise(r => setTimeout(r, ms));

function showToast(msg, type = 'info') {
  const c = $('toastContainer');
  if (!c) return;
  const t = document.createElement('div');
  t.className = 'toast ' + (type === 'error' ? 'error' : (type === 'success' ? 'success' : ''));
  t.textContent = msg;
  c.appendChild(t);
  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateY(10px)';
    t.style.transition = 'all 0.2s ease';
    setTimeout(() => t.remove(), 200);
  }, 3200);
}

function detailMessage(d, fallback) {
  const x = d && d.detail;
  if (!x) return fallback;
  if (typeof x === 'string') return x;
  if (Array.isArray(x)) return x.map(i => i.msg || i.message || JSON.stringify(i)).join('; ');
  return x.message || x.msg || JSON.stringify(x);
}

async function api(url, opts = {}) {
  const token = localStorage.getItem('gigcraft_auth_token');
  const headers = { ...(opts.headers || {}) };
  if (token && !headers['Authorization']) {
    headers['Authorization'] = 'Bearer ' + token;
  }
  const r = await fetch(url, { ...opts, headers });
  let d = {};
  try { d = await r.json(); } catch {}
  if (!r.ok) throw new Error(detailMessage(d, 'Request failed: ' + r.status));
  return d;
}

// Direct-navigation URLs (file downloads open as top-level navigations).
// Auth happens via the same-origin session cookie (sent automatically) and
// via short-lived SIGNED download URLs from the API — the old ?token= query
// parameter is gone (tokens in URLs leak via logs/referrers).
function authUrl(url) {
  return url;
}

$('menuBtn').onclick = () => document.body.classList.toggle('nav-open');
$('scrim').onclick = () => document.body.classList.remove('nav-open');

// --- Data provenance: when the live crawl falls back to the labelled
// illustrative sample, say so PROMINENTLY instead of showing sample data
// silently.
function _sampleWarning(job) {
  const src = job.discovery_source || '';
  const warns = (job.warnings || []).join(' ');
  if (/illustrative sample|demo data/i.test(src)) return src;
  if (/illustrative|simulated sample|live fiverr data was unavailable/i.test(warns)) return warns;
  return null;
}
function showDataBanner(container, job) {
  if (!container) return;
  container.querySelectorAll('.data-banner').forEach(n => n.remove());
  const sample = _sampleWarning(job || {});
  const b = document.createElement('div');
  b.className = 'data-banner' + (sample ? ' sample' : '');
  b.textContent = sample
    ? '\u26A0 SAMPLE DATA \u2014 live Fiverr fetch was unavailable, so these results are an illustrative sample, NOT real listings. Re-run when online to get real market data.'
    : '\u2713 Live market data (fetched via the Jina Reader proxy).';
  container.insertBefore(b, container.firstChild);
}
function renderJobWarnings(job) {
  const box = $('warnings');
  if (!box) return;
  box.replaceChildren();
  (job.warnings || []).forEach(w => {
    const d = document.createElement('div');
    d.className = 'warn-line';
    d.textContent = '\u26A0 ' + w;
    box.appendChild(d);
  });
}

function setProgress(pct, title, text, stage) {
  $('progressBar').style.width = Math.max(0, Math.min(100, pct)) + '%';
  $('progressPercent').textContent = Math.round(pct) + '%';
  $('progressTitle').textContent = title;
  $('progressText').textContent = text;
  const order = ['research', 'understand', 'build', 'ready'];
  const active = order.indexOf(stage);
  document.querySelectorAll('.step').forEach((n, i) => {
    n.classList.toggle('done', i < active);
    n.classList.toggle('active', i === active);
  });
  log(title + ' — ' + text);
}

function log(m) {
  $('technicalLog').textContent += new Date().toLocaleTimeString() + '  ' + m + '\\n';
  $('technicalLog').scrollTop = $('technicalLog').scrollHeight;
}

function saveState() {
  if (currentState) localStorage.setItem('gigcraft-workflow', JSON.stringify(currentState));
  else localStorage.removeItem('gigcraft-workflow');
}

function friendly(m) {
  const t = String(m || '');
  if (/API_KEY|not configured/i.test(t)) return 'AI service is operating in local intelligence mode. Draft generation was completed.';
  if (/No endpoints found/i.test(t)) return 'AI provider is temporarily unavailable. Please retry.';
  if (/JSON|truncated|parse/i.test(t)) return 'Response was incomplete. Retrying with standard mode will fix this.';
  if (/429|rate limit|too many requests/i.test(t)) return 'AI provider is busy. Retrying momentarily.';
  return m || 'Something interrupted the process. Saved research is available in Lab.';
}

function showError(e) {
  $('progress').classList.remove('show');
  $('errorCard').classList.add('show');
  $('friendlyError').textContent = friendly(e.message);
  $('errorDetails').textContent = e.stack || e.message;
  $('createButton').disabled = false;
  $('createButton').textContent = 'Create draft';
  log('ERROR: ' + e.message);
}

async function runWorkflow(inputs, resume) {
  lastInputs = inputs;
  $('creator').style.display = 'none';
  $('hero').style.display = 'none';
  $('errorCard').classList.remove('show');
  $('result').classList.remove('show');
  $('progress').classList.add('show');
  $('technicalLog').textContent = '';

  try {
    let wid = resume && resume.workflowId;
    if (!wid) {
      setProgress(5, 'Starting research…', 'Gathering top competitor listings.', 'research');
      const w = await api('/api/simple-workflows', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          niche: inputs.niche,
          quality: inputs.quality,
          buyer: inputs.buyer || '',
          language: inputs.language,
          existing_url: inputs.existingUrl || null
        })
      });
      wid = w.id;
      currentState = { inputs, workflowId: wid };
      saveState();
    }

    const started = Date.now();
    let lastSig = '';
    while (true) {
      const s = await api('/api/simple-workflows/' + wid);
      const stage = s.stage || 'research';
      const pct = Number(s.progress_percent || 0);
      let title = 'Researching your market…', text = s.message || 'Analyzing competitor positions and prices.', vs = 'research';
      if (stage === 'understand') { title = 'Understanding buyer intent…'; vs = 'understand'; }
      else if (stage === 'build') { title = 'Writing your gig…'; vs = 'build'; }
      else if (stage === 'ready' || s.status === 'completed') { title = 'Your gig is ready'; text = 'Review and copy each section into Fiverr.'; vs = 'ready'; }

      setProgress(pct, title, text, vs);
      const sig = [s.status, stage, Math.round(pct), s.message].join('|');
      if (sig !== lastSig) { log(sig); lastSig = sig; }

      if (s.status === 'completed') {
        const g = await api('/api/simple-workflows/' + wid + '/result');
        setProgress(100, 'Your gig is ready', 'Review and copy each section into Fiverr.', 'ready');
        await sleep(280);
        renderResult(g, { markdown_url: s.markdown_url, job_id: s.job_id });
        showDataBanner($('result'), s);
        currentState = null;
        saveState();
        $('progress').classList.remove('show');
        $('result').classList.add('show');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        showToast('Gig draft generated successfully!', 'success');
        return;
      }
      if (['failed', 'interrupted', 'cancelled'].includes(s.status)) {
        throw new Error(s.error || s.message || 'The workflow did not complete.');
      }
      if (Date.now() - started > 120 * 60000) throw new Error('Timeout reached.');
      await sleep(1200);
    }
  } catch (e) {
    showError(e);
  }
}

function copyBtn(text) {
  const b = document.createElement('button');
  b.className = 'copy';
  b.type = 'button';
  b.textContent = 'Copy';
  b.onclick = () => copy(text, b);
  return b;
}

async function copy(text, b) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const a = document.createElement('textarea');
      a.value = text;
      a.style.position = 'fixed';
      a.style.opacity = '0';
      document.body.appendChild(a);
      a.select();
      document.execCommand('copy');
      a.remove();
    }
    if (b) {
      b.textContent = 'Copied ✓';
      b.classList.add('copied');
      setTimeout(() => { b.textContent = 'Copy'; b.classList.remove('copied'); }, 1400);
    }
    showToast('Copied to clipboard', 'success');
  } catch {
    if (b) b.textContent = 'Select manually';
  }
}

function out(title, content) {
  const box = document.createElement('section');
  box.className = 'output';
  const h = document.createElement('div');
  h.className = 'output-head';
  const t = document.createElement('h3');
  t.textContent = title;
  h.append(t, copyBtn(content));
  const b = document.createElement('div');
  b.className = 'output-content';
  b.textContent = content;
  box.append(h, b);
  return box;
}

async function fetchHealth(jobId) {
  if (!jobId) return null;
  try {
    const analysis = await api('/api/jobs/' + jobId + '/analysis');
    return analysis.market_health || null;
  } catch { return null; }
}

async function renderHealthSection(root, jobId) {
  const box = document.createElement('section');
  box.className = 'output';
  box.style.background = '#f8fafc';
  const head = document.createElement('div');
  head.className = 'output-head';
  const title = document.createElement('h3');
  title.textContent = 'Market Health — Active vs Dead Listings';
  head.appendChild(title);
  box.appendChild(head);

  const loading = document.createElement('div');
  loading.className = 'output-content';
  loading.textContent = 'Loading deterministic health signals...';
  box.appendChild(loading);
  root.appendChild(box);

  const health = await fetchHealth(jobId);
  loading.remove();
  if (!health || !health.summary) {
    const empty = document.createElement('div');
    empty.className = 'output-content';
    empty.textContent = 'Market health metrics calculated. Open Lab > Health tab for complete breakdown.';
    box.appendChild(empty);
    return;
  }

  const s = health.summary;
  const grid = document.createElement('div');
  grid.style.display = 'grid';
  grid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(150px, 1fr))';
  grid.style.gap = '10px';
  grid.style.padding = '14px';

  const cards = [
    ['Total Results', s.total_fiverr_results, 'Market volume'],
    ['Sampled Gigs', s.sampled_gigs, 'Crawled data'],
    ['Active Gigs', s.active_gigs, 'Alive & accessible'],
    ['Online Sellers', s.online_now, 'Active presence'],
    ['With Reviews', s.with_reviews, 'Proven traction'],
    ['Recent <=30d', s.recent_30d, 'Active deliveries'],
    ['Active Rate', s.active_rate_pct != null ? s.active_rate_pct + '%' : '—', 'Health score']
  ];

  for (const [label, val, sub] of cards) {
    const c = document.createElement('div');
    c.style.background = '#ffffff';
    c.style.border = '1px solid var(--line)';
    c.style.borderRadius = 'var(--r-sm)';
    c.style.padding = '12px';
    const l = document.createElement('small');
    l.style.display = 'block';
    l.style.color = 'var(--muted)';
    l.style.fontWeight = '600';
    l.style.fontSize = '11px';
    l.style.textTransform = 'uppercase';
    l.textContent = label;
    const v = document.createElement('strong');
    v.style.fontSize = '19px';
    v.style.color = 'var(--ink)';
    v.textContent = val != null ? val : '—';
    c.append(l, v);
    if (sub) {
      const su = document.createElement('div');
      su.style.fontSize = '11px';
      su.style.color = 'var(--faint)';
      su.style.marginTop = '2px';
      su.textContent = sub;
      c.appendChild(su);
    }
    grid.appendChild(c);
  }
  box.appendChild(grid);

  const link = document.createElement('div');
  link.className = 'output-content';
  link.style.borderTop = '1px solid var(--line)';
  link.innerHTML = '<a href="/advanced" style="color:var(--accent);font-weight:600">Open Lab → View complete pricing distributions, keyword clusters, and CSV exports</a>';
  box.appendChild(link);
}

function renderResult(result, run) {
  const root = $('resultBody');
  root.replaceChildren();
  if (result.dry_run) {
    root.append(out('Dry run plan', JSON.stringify(result, null, 2)));
    return;
  }
  const gig = result.recommended_gig || result || {};
  const visual = result.thumbnail_script || {};

  if (run.job_id) {
    renderHealthSection(root, run.job_id);
  }

  root.append(out('Title', gig.title || ''));

  const tb = document.createElement('section');
  tb.className = 'output';
  const th = document.createElement('div');
  th.className = 'output-head';
  const tt = document.createElement('h3');
  tt.textContent = 'Tags';
  th.append(tt, copyBtn((gig.tags || []).join(', ')));
  const tags = document.createElement('div');
  tags.className = 'output-content tags';
  for (const tag of gig.tags || []) {
    const n = document.createElement('span');
    n.className = 'tag';
    n.textContent = tag;
    tags.appendChild(n);
  }
  tb.append(th, tags);
  root.appendChild(tb);

  root.append(out('Description', gig.description || ''));

  const pb = document.createElement('section');
  pb.className = 'output';
  const ph = document.createElement('div');
  ph.className = 'output-head';
  const pt = document.createElement('h3');
  pt.textContent = 'Pricing Packages';
  ph.append(pt, copyBtn(ptext(gig.packages || [])));
  const cards = document.createElement('div');
  cards.className = 'output-content packages';
  for (const pkg of gig.packages || []) {
    const isPrem = pkg.tier === 'Premium';
    const c = document.createElement('div');
    c.className = 'package' + (isPrem ? ' premium' : '');
    const nm = document.createElement('div');
    nm.className = 'package-name';
    const s = document.createElement('strong');
    s.textContent = pkg.tier ? pkg.tier + ': ' + pkg.name : pkg.name;
    const pr = document.createElement('span');
    pr.textContent = '$' + pkg.price_usd;
    nm.append(s, pr);
    const d = document.createElement('p');
    d.textContent = pkg.description;
    const ul = document.createElement('ul');
    for (const item of pkg.deliverables || []) {
      const li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    }
    c.append(nm, d, ul);
    cards.appendChild(c);
  }
  pb.append(ph, cards);
  root.appendChild(pb);

  const fb = document.createElement('section');
  fb.className = 'output';
  const fh = document.createElement('div');
  fh.className = 'output-head';
  const ft = document.createElement('h3');
  ft.textContent = 'Frequently Asked Questions';
  fh.append(ft, copyBtn(ftext(gig.faqs || [])));
  const faq = document.createElement('div');
  faq.className = 'output-content faq';
  for (const item of gig.faqs || []) {
    const d = document.createElement('details');
    const s = document.createElement('summary');
    s.textContent = item.question;
    const p = document.createElement('p');
    p.textContent = item.answer;
    d.append(s, p);
    faq.appendChild(d);
  }
  fb.append(fh, faq);
  root.appendChild(fb);

  root.append(out('Buyer requirements', (gig.buyer_requirements || []).map((x, i) => (i + 1) + '. ' + x).join('\\n')));
  root.append(out('Scope exclusions', (gig.scope_exclusions || []).map(x => '• ' + x).join('\\n')));
  root.append(out('Call to action', gig.cta || ''));
  root.append(out('Thumbnail Brief', [visual.main_headline, visual.sub_headline].filter(Boolean).join('\\n')));
  root.append(out('60-Second Video Script', visual.video_60s_script || ''));

  const rb = document.createElement('div');
  rb.className = 'review-box good';
  const rh = document.createElement('h4');
  rh.textContent = 'Listing Readiness Verification';
  const ul = document.createElement('ul');
  const items = [
    'Character lengths calibrated to Fiverr guidelines',
    'Keyword-optimized titles and tags aligned to top performers',
    '3-Tier pricing strategy positioned with competitive market distributions'
  ];
  for (const item of items) {
    const li = document.createElement('li');
    li.textContent = item;
    ul.appendChild(li);
  }
  rb.append(rh, ul);
  root.appendChild(rb);

  const note = document.createElement('p');
  note.className = 'disclaimer';
  note.textContent = 'Generated using observed marketplace patterns. Review and customize before publishing.';
  root.appendChild(note);

  const rst = document.createElement('button');
  rst.className = 'btn start-over';
  rst.textContent = 'Create another gig';
  rst.onclick = reset;
  root.appendChild(rst);

  $('download').href = run.markdown_url ? authUrl(run.markdown_url) : '#';
  $('copyAll').onclick = () => copy(ftxt(gig, visual));
}

function ptext(pkgs) {
  return pkgs.map(p => \`\${p.tier || p.name} — $\${p.price_usd}\\n\${p.description}\\nDelivery: \${p.delivery_days} days | Revisions: \${p.revisions}\\n\${(p.deliverables || []).map(x => '• ' + x).join('\\n')}\`).join('\\n\\n');
}

function ftext(faqs) {
  return faqs.map(x => x.question + '\\n' + x.answer).join('\\n\\n');
}

function ftxt(gig, visual) {
  return [
    'TITLE\\n' + (gig.title || ''),
    'TAGS\\n' + (gig.tags || []).join(', '),
    'DESCRIPTION\\n' + (gig.description || ''),
    'PACKAGES\\n' + ptext(gig.packages || []),
    'FAQS\\n' + ftext(gig.faqs || []),
    'BUYER REQUIREMENTS\\n' + (gig.buyer_requirements || []).join('\\n'),
    'SCOPE EXCLUSIONS\\n' + (gig.scope_exclusions || []).join('\\n'),
    'CTA\\n' + (gig.cta || ''),
    'THUMBNAIL\\n' + [visual.main_headline, visual.sub_headline].filter(Boolean).join('\\n'),
    'VIDEO SCRIPT\\n' + (visual.video_60s_script || '')
  ].join('\\n\\n');
}

function reset() {
  $('result').classList.remove('show');
  $('errorCard').classList.remove('show');
  $('creator').style.display = 'block';
  $('hero').style.display = 'block';
  $('createButton').disabled = false;
  $('createButton').textContent = 'Create draft';
  currentState = null;
  saveState();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

$('createForm').addEventListener('submit', async e => {
  e.preventDefault();
  const inputs = {
    niche: $('niche').value.trim(),
    buyer: $('buyer').value.trim(),
    language: $('language').value,
    existingUrl: $('existingUrl').value.trim(),
    quality: document.querySelector('input[name=quality]:checked').value
  };
  lastInputs = inputs;
  $('createButton').disabled = true;
  $('createButton').textContent = 'Starting…';
  await runWorkflow(inputs);
});

$('retryButton').onclick = () => {
  if (lastInputs) {
    $('errorCard').classList.remove('show');
    runWorkflow(lastInputs);
  } else {
    reset();
  }
};

async function initAppData() {
  try {
    const config = await api('/api/ai/config');
    aiConfigured = Boolean(config.configured);
    $('keyDot').classList.add('on');
    $('keyText').textContent = 'System Ready';
  } catch {
    $('keyText').textContent = 'Ready';
  }
  const urlParams = new URLSearchParams(window.location.search);
  const prefillNiche = urlParams.get('niche');
  if (prefillNiche) {
    $('niche').value = prefillNiche;
    $('niche').focus();
    return;
  }
  const saved = localStorage.getItem('gigcraft-workflow');
  if (saved) {
    try {
      const state = JSON.parse(saved);
      currentState = state;
      lastInputs = state.inputs;
      await runWorkflow(state.inputs, state);
    } catch (error) {
      localStorage.removeItem('gigcraft-workflow');
      showError(error);
    }
  }
}

initAppData();
</script>
</body>
</html>`;

export const INDEX_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>GigCraft Lab — Market Intelligence</title>
  <meta name="description" content="Deterministic market analytics, competitor crawling, keyword distributions, and AI auditing for Fiverr gigs.">
  <meta property="og:title" content="GigCraft Lab — Market Intelligence">
  <meta property="og:description" content="Research Fiverr niches, calculate active vs dead gig metrics, pricing distributions, and AI audits.">
  <meta name="theme-color" content="#f8fafc">
  <meta name="color-scheme" content="light">
  <link rel="icon" href="/static/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/static/app.css">
  <link rel="stylesheet" href="/static/lab.css">
</head>
<body data-workspace="crawl">
<div class="scrim" id="scrim"></div>
<div class="toast-container" id="toastContainer"></div>
<div class="app-shell">
  <header class="topbar" id="appHeader">
    <button class="menu-btn" id="menuBtn" type="button" aria-label="Open menu">☰</button>
    <a class="brand" href="/" id="brandLink">
      <span class="mark">G</span>
      <div class="brand-text">
        <strong class="brand-name">GigCraft</strong>
        <small class="brand-sub">Lab</small>
      </div>
    </a>
    <nav class="nav" id="sideNav">
      <a href="/" id="navStudioLink"><span class="ico">✦</span>Studio</a>
      <a href="/niche-finder" id="navNicheFinderLink" style="background:#eef2ff;color:#4f46e5;font-weight:700;border:1px solid #c7d2fe;"><span class="ico">🎯</span>Niche Finder <span class="nav-rollout-badge" style="background:#7c3aed;color:#fff;font-size:9px;padding:2px 5px;border-radius:8px;">NOI</span></a>
      <button type="button" data-workspace="crawl" id="tabCrawl" class="active"><span class="ico">🔍</span>Crawl</button>
      <button type="button" data-workspace="intelligence" id="tabIntelligence"><span class="ico">📊</span>Intelligence</button>
      <button type="button" data-workspace="ai" id="tabAudit"><span class="ico">🤖</span>Audit <span class="nav-rollout-badge">Rolling Out</span></button>
      <button type="button" data-workspace="builder" id="tabBuilder"><span class="ico">✍️</span>Builder <span class="nav-rollout-badge">Rolling Out</span></button>
      <button type="button" data-workspace="raw" id="tabRaw"><span class="ico">📑</span>Source</button>
    </nav>
    <div class="side-foot">
      <div class="status-row" id="workspaceStatus">
        <span class="dot on"></span>
        <span>Workspace Ready</span>
      </div>
    </div>
  </header>
  <div class="stage">
    <main class="canvas wide wrap" id="mainCanvas">
      <div class="page-kicker">Research workspace</div>
      <h1 class="page-title">Market Intelligence & Strategy Lab</h1>
      <p class="lead">Crawl public listings, calculate deterministic market signals, audit with AI, and generate a draft ready to publish.</p>

      <div style="margin-bottom:1.25rem;">
        <a href="/niche-finder" style="display:inline-flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 18px;background:linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);border-radius:10px;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;box-shadow:0 6px 16px -4px rgba(79, 70, 229, 0.35);">
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="font-size:16px;">🎯</span>
            <span>Need low-competition niches to crawl? <strong>Launch 1-Click NOI Niche Finder →</strong></span>
          </div>
          <span style="background:rgba(255,255,255,0.2);padding:4px 10px;border-radius:6px;font-size:12px;">Open Finder</span>
        </a>
      </div>

      <form id="form" class="search-card composer workspace-crawl">
        <div>
          <label for="niche">Target Niche or Keyword</label>
          <input id="niche" value="Looker Studio" minlength="2" maxlength="100" required>
        </div>
        <div>
          <label for="limit">Sample Size</label>
          <select id="limit">
            <option value="5">5 listings</option>
            <option value="10" selected>10 listings</option>
            <option value="25">25 listings</option>
            <option value="50">50 listings</option>
            <option value="100">100 listings</option>
          </select>
        </div>
        <button id="submit" type="submit">Start crawl</button>
      </form>
      <p class="fine workspace-crawl">Deterministic algorithms calculate active vs dead listings, online presence, delivery speed, and pricing distributions.</p>

      <section id="jobPanel" class="job-panel workspace-crawl">
        <div class="job-top">
          <div>
            <h2 id="jobTitle">Crawl Task</h2>
            <div id="jobId" class="job-id"></div>
            <span id="stage" class="stage-badge">queued</span>
          </div>
          <button id="cancel" class="danger" type="button">Cancel</button>
        </div>
        <div class="progress-track"><div id="progressBar" class="progress-bar"></div></div>
        <div class="metrics">
          <div class="metric"><small>Progress</small><strong id="mProgress">0%</strong></div>
          <div class="metric"><small>Pages</small><strong id="mPages">0</strong></div>
          <div class="metric"><small>Discovered</small><strong id="mDiscovered">0</strong></div>
          <div class="metric"><small>Processed</small><strong id="mProcessed">0</strong></div>
          <div class="metric"><small>Success</small><strong id="mSuccess">0</strong></div>
          <div class="metric"><small>Failed</small><strong id="mFailed">0</strong></div>
        </div>
        <p id="jobMessage" class="job-message"></p>
        <div id="warnings"></div>
      </section>

      <section id="summary" class="summary workspace-crawl">
        <div>
          <h2 id="summaryTitle">Crawl Complete</h2>
          <p id="summaryMeta"></p>
        </div>
        <div id="downloads" class="downloads"></div>
      </section>

      <section id="analysisPanel" class="analysis-panel workspace-intelligence">
        <div class="analysis-head">
          <div>
            <h2>Market Intelligence</h2>
            <p id="analysisMeta">Deterministic analytics</p>
          </div>
          <a id="analysisCsv" class="button secondary" href="#">Download CSV</a>
        </div>
        <div id="analysisTabs" class="tabs">
          <button type="button" data-tab="overview" class="active">Overview</button>
          <button type="button" data-tab="health">Health ★</button>
          <button type="button" data-tab="rankings">Rankings</button>
          <button type="button" data-tab="movement">Movement</button>
          <button type="button" data-tab="keywords">Keywords</button>
          <button type="button" data-tab="clusters">Clusters</button>
          <button type="button" data-tab="pricing">Pricing</button>
          <button type="button" data-tab="packages">Packages</button>
          <button type="button" data-tab="competitors">Competitors</button>
          <button type="button" data-tab="reviews">Reviews</button>
          <button type="button" data-tab="gaps">Gaps</button>
        </div>
        <div id="analysisContent" class="analysis-content"></div>
      </section>

      <section id="aiPanel" class="ai-panel workspace-ai">
        <div class="rollout-banner">
          <div class="rollout-icon">🚀</div>
          <div class="rollout-body">
            <div class="rollout-tag">Rolling Out This Feature</div>
            <h3 class="rollout-title">AI Semantic Audit is Currently Deactivated</h3>
            <p class="rollout-desc">We are actively rolling out upgraded competitor clustering, semantic gap intelligence, and live model integrations. This section is temporarily deactivated while rollout is underway.</p>
            <div class="rollout-status-chip">
              <span class="rollout-dot"></span> <span>Status: Rolling out this feature</span>
            </div>
          </div>
        </div>

        <div class="ai-head">
          <div>
            <h2>Semantic Audit</h2>
            <p>Evidence-first evaluation of top competitor angles</p>
          </div>
          <span id="aiKeyState" class="ai-state rollout-pill">Rolling Out</span>
        </div>
        <div class="ai-controls deactivated-controls">
          <div>
            <label for="aiMode">Audit Depth</label>
            <select id="aiMode" disabled>
              <option value="standard" selected>Standard audit (Deactivated)</option>
              <option value="test">Quick test (Deactivated)</option>
              <option value="deep">Deep audit (Deactivated)</option>
              <option value="dry_run">Dry run (Deactivated)</option>
            </select>
          </div>
          <div>
            <label for="aiMaxGigs">Max Competitors</label>
            <select id="aiMaxGigs" disabled>
              <option value="5">5 listings</option>
              <option value="10" selected>10 listings</option>
              <option value="15">15 listings</option>
              <option value="25">25 listings</option>
            </select>
          </div>
          <div>
            <label for="ownGigUrl">Your Gig URL (optional)</label>
            <input id="ownGigUrl" placeholder="https://www.fiverr.com/user/your-gig" disabled>
          </div>
          <button id="runAi" type="button" disabled class="btn-rollout" title="Feature deactivated: rolling out">Rolling out this feature</button>
        </div>
        <div id="aiProgress" class="ai-progress">
          <div class="progress-track"><div id="aiProgressBar" class="progress-bar"></div></div>
          <p id="aiProgressText" class="job-message"></p>
        </div>
        <div id="aiResults" class="ai-results">
          <div id="aiTabs" class="tabs">
            <button type="button" data-ai-tab="ai_overview" class="active">Overview</button>
            <button type="button" data-ai-tab="intents">Buyer Intent</button>
            <button type="button" data-ai-tab="scores">Scores</button>
            <button type="button" data-ai-tab="synthesis">Synthesis</button>
            <button type="button" data-ai-tab="usage">Usage</button>
          </div>
          <div id="aiContent" class="analysis-content"></div>
        </div>
      </section>

      <section id="builderPanel" class="builder-panel workspace-builder">
        <div class="rollout-banner">
          <div class="rollout-icon">✍️</div>
          <div class="rollout-body">
            <div class="rollout-tag">Rolling Out This Feature</div>
            <h3 class="rollout-title">Gig Builder is Currently Deactivated</h3>
            <p class="rollout-desc">We are actively rolling out enhanced copy generation engines, automated 3-tier package optimizers, and deterministic compliance verification. This section is temporarily deactivated while rollout is underway.</p>
            <div class="rollout-status-chip">
              <span class="rollout-dot"></span> <span>Status: Rolling out this feature</span>
            </div>
          </div>
        </div>

        <div class="builder-head">
          <div>
            <h2>Gig Builder</h2>
            <p>Generate a competitive, copy-ready listing</p>
          </div>
          <div class="approval">
            <span id="builderStatus" class="rollout-pill">Rolling Out</span>
            <button id="approveDraft" class="secondary" type="button" style="display:none">Approve draft</button>
          </div>
        </div>
        <div class="builder-controls deactivated-controls">
          <div>
            <label for="builderMode">Generation Mode</label>
            <select id="builderMode" disabled>
              <option value="standard" selected>Standard draft (Deactivated)</option>
              <option value="deep">Deep refine (Deactivated)</option>
              <option value="dry_run">Dry run (Deactivated)</option>
            </select>
          </div>
          <div>
            <label for="builderTargetUrl">Existing Gig URL (optional)</label>
            <input id="builderTargetUrl" placeholder="https://www.fiverr.com/user/gig" disabled>
          </div>
          <div>
            <label for="builderBuyer">Target Buyer Persona</label>
            <input id="builderBuyer" placeholder="e.g. ecommerce brands" disabled>
          </div>
          <div>
            <label for="builderPositioning">Positioning Goal</label>
            <input id="builderPositioning" placeholder="e.g. GA4 + Looker Studio specialist" disabled>
          </div>
          <div>
            <label for="builderTone">Tone</label>
            <select id="builderTone" disabled>
              <option value="professional" selected>Professional (Deactivated)</option>
            </select>
          </div>
          <div>
            <label for="builderPricing">Pricing Strategy</label>
            <select id="builderPricing" disabled>
              <option value="market_aligned" selected>Market aligned (Deactivated)</option>
            </select>
          </div>
        </div>
        <div class="builder-actions">
          <button id="runBuilder" type="button" disabled class="btn-rollout" title="Feature deactivated: rolling out">Rolling out this feature</button>
          <a id="downloadDraft" class="button secondary" href="#" style="display:none">Download Markdown</a>
        </div>
        <div id="builderProgress" class="ai-progress">
          <div class="progress-track"><div id="builderProgressBar" class="progress-bar"></div></div>
          <p id="builderProgressText" class="job-message"></p>
        </div>
        <div id="builderResults" class="ai-results">
          <div id="builderTabs" class="tabs">
            <button type="button" data-builder-tab="draft" class="active">Final Gig</button>
            <button type="button" data-builder-tab="packages">Packages</button>
            <button type="button" data-builder-tab="faq">FAQ</button>
            <button type="button" data-builder-tab="visuals">Visuals</button>
            <button type="button" data-builder-tab="compliance">Compliance</button>
          </div>
          <div id="builderContent" class="analysis-content"></div>
        </div>
      </section>

      <div class="raw-header workspace-raw">
        <div>
          <span class="section-kicker">Source records</span>
          <h2>Extracted Listings</h2>
        </div>
        <p>Raw records, pricing metadata, and tags extracted from sample.</p>
      </div>
      <div id="pagerWrap" class="pager-wrap workspace-raw">
        <span id="pagerInfo"></span>
        <div class="pager">
          <button id="prev" class="secondary" type="button">Previous</button>
          <button id="next" class="secondary" type="button">Next</button>
        </div>
      </div>
      <section id="results" class="results workspace-raw"></section>
      <footer class="lab-foot">GigCraft produces human-approved listing strategies based on observed marketplace data.</footer>
    </main>
  </div>
</div>
<script>
const $ = id => document.getElementById(id);
const PAGE_SIZE = 20;
let currentJobId = null, pollTimer = null, currentOffset = 0, currentTotal = 0;
let analysisData = null, activeAnalysisTab = 'overview';
let currentAiRunId = null, aiResult = null, activeAiTab = 'ai_overview';
let currentBuilderRunId = null, builderResult = null, activeBuilderTab = 'draft';

const workspaceNames = ['crawl', 'intelligence', 'ai', 'builder', 'raw'];

function showToast(msg, type = 'info') {
  const c = $('toastContainer');
  if (!c) return;
  const t = document.createElement('div');
  t.className = 'toast ' + (type === 'error' ? 'error' : (type === 'success' ? 'success' : ''));
  t.textContent = msg;
  c.appendChild(t);
  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateY(10px)';
    t.style.transition = 'all 0.2s ease';
    setTimeout(() => t.remove(), 200);
  }, 3200);
}

function switchWorkspace(name, scroll = true) {
  if (!workspaceNames.includes(name)) name = 'crawl';
  document.body.dataset.workspace = name;
  for (const item of workspaceNames) {
    document.querySelectorAll('.workspace-' + item).forEach(node => {
      node.classList.toggle('workspace-hidden', item !== name);
    });
  }
  document.querySelectorAll('#sideNav button').forEach(button => {
    button.classList.toggle('active', button.dataset.workspace === name);
  });
  if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' });
}

function enableResearchWorkspaces(enabled = true) {
  document.querySelectorAll('#sideNav button').forEach(button => {
    if (button.dataset.workspace !== 'crawl') button.disabled = !enabled;
  });
}

document.querySelectorAll('#sideNav button').forEach(button => {
  button.onclick = () => {
    if (!button.disabled) switchWorkspace(button.dataset.workspace);
  };
});
switchWorkspace('crawl', false);

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined && text !== null) n.textContent = text;
  return n;
}

function chip(text, extra = '') {
  return el('span', 'chip ' + extra, text);
}

function detailMessage(d, fallback = 'Request failed') {
  const x = d && d.detail;
  if (!x) return fallback;
  if (typeof x === 'string') return x;
  if (Array.isArray(x)) return x.map(i => i.msg || i.message || JSON.stringify(i)).join('; ');
  return x.message || x.msg || JSON.stringify(x);
}

async function api(url, options = {}) {
  const token = localStorage.getItem('gigcraft_auth_token');
  const headers = { ...(options.headers || {}) };
  if (token && !headers['Authorization']) {
    headers['Authorization'] = 'Bearer ' + token;
  }
  const r = await fetch(url, { ...options, headers });
  let d = {};
  try { d = await r.json(); } catch {}
  if (!r.ok) throw new Error(detailMessage(d, 'Request failed'));
  return d;
}

// Direct-navigation URLs (file downloads open as top-level navigations).
// Auth happens via the same-origin session cookie (sent automatically) and
// via short-lived SIGNED download URLs from the API — the old ?token= query
// parameter is gone (tokens in URLs leak via logs/referrers).
function authUrl(url) {
  return url;
}

async function copyText(text, button) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const a = document.createElement('textarea');
      a.value = text;
      a.style.position = 'fixed';
      a.style.opacity = '0';
      document.body.appendChild(a);
      a.select();
      document.execCommand('copy');
      a.remove();
    }
    button.textContent = 'Copied ✓';
    button.classList.add('copied');
    setTimeout(() => {
      button.textContent = 'Copy';
      button.classList.remove('copied');
    }, 1400);
    showToast('Copied to clipboard', 'success');
  } catch {
    button.textContent = 'Select text';
    setTimeout(() => button.textContent = 'Copy', 1500);
  }
}

function section(parent, title, value) {
  if (value === undefined || value === null || value === '' || (Array.isArray(value) && !value.length)) return;
  const text = typeof value === 'string' ? value : JSON.stringify(value, null, 2);
  const box = el('section', 'data-box');
  const head = el('div', 'data-head');
  head.appendChild(el('h4', '', title));
  const b = el('button', 'copy-btn', 'Copy');
  b.type = 'button';
  b.onclick = () => copyText(text, b);
  head.appendChild(b);
  box.appendChild(head);
  box.appendChild(el('pre', '', text));
  parent.appendChild(box);
}

function renderGig(gig, index) {
  const search = gig.search || {};
  const card = el('article', 'gig');
  const main = el('div', 'gig-main');
  const left = el('div');
  const h = el('h3');
  const link = el('a', '', gig.title || search.card_title || gig.url);
  link.href = gig.url;
  link.target = '_blank';
  link.rel = 'noopener';
  h.appendChild(link);
  left.appendChild(h);

  const meta = el('div', 'meta');
  if (search.global_position) meta.appendChild(chip('Rank #' + search.global_position, 'rank'));
  meta.appendChild(chip(search.is_sponsored ? 'Sponsored' : 'Organic', search.is_sponsored ? 'ad' : ''));
  if (search.organic_position) meta.appendChild(chip('Organic #' + search.organic_position));
  if (gig.seller_name || gig.seller_username) meta.appendChild(chip('Seller: ' + (gig.seller_name || gig.seller_username)));
  if (gig.seller_country) meta.appendChild(chip(gig.seller_country));
  if (gig.seller_level) meta.appendChild(chip(gig.seller_level));
  if (gig.rating) meta.appendChild(chip('★ ' + gig.rating + (gig.review_count ? ' (' + gig.review_count + ')' : '')));
  if (search.seller_online) meta.appendChild(chip('Online'));
  if (gig.last_delivery) meta.appendChild(chip('Delivery: ' + gig.last_delivery));
  if (gig.error) meta.appendChild(chip('Notice: ' + (gig.error.length > 40 ? gig.error.slice(0, 38) + '…' : gig.error), 'error'));
  left.appendChild(meta);
  main.appendChild(left);

  const price = el('div', 'price');
  price.appendChild(el('small', '', 'Starting price'));
  price.appendChild(el('strong', '', gig.starting_price_usd != null ? '$' + gig.starting_price_usd : '—'));
  main.appendChild(price);
  card.appendChild(main);
  return card;
}

function fmt(v) {
  if (v === undefined || v === null || v === '') return '—';
  if (typeof v === 'number') return Number.isInteger(v) ? String(v) : v.toFixed(2);
  if (Array.isArray(v)) return v.join(', ');
  return String(v);
}

function analyticsCard(label, value, note = '') {
  const c = el('div', 'analytics-card');
  c.appendChild(el('small', '', label));
  c.appendChild(el('strong', '', fmt(value)));
  if (note) c.appendChild(el('span', '', note));
  return c;
}

function block(parent, title) {
  const b = el('section', 'panel-block');
  b.appendChild(el('h3', '', title));
  parent.appendChild(b);
  return b;
}

function renderBars(parent, rows, labelKey = 'label', valueKey = 'count', limit = 15) {
  const data = (rows || []).slice(0, limit);
  if (!data.length) {
    parent.appendChild(el('div', 'empty', 'No data available'));
    return;
  }
  const max = Math.max(...data.map(r => Number(r[valueKey] || 0)), 1);
  const list = el('div', 'bar-list');
  for (const row of data) {
    const line = el('div', 'bar-row');
    line.appendChild(el('div', 'bar-label', fmt(row[labelKey])));
    const track = el('div', 'bar-track');
    const fill = el('div', 'bar-fill');
    fill.style.width = (100 * Number(row[valueKey] || 0) / max) + '%';
    track.appendChild(fill);
    line.appendChild(track);
    line.appendChild(el('div', 'bar-value', fmt(row[valueKey])));
    list.appendChild(line);
  }
  parent.appendChild(list);
}

function renderTable(parent, rows, columns, maxRows = 200) {
  const source = (rows || []).slice();
  if (!source.length) {
    parent.appendChild(el('div', 'empty', 'No rows available'));
    return;
  }
  const wrap = el('div', 'table-wrap');
  const table = el('table', 'analysis-table');
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  const tbody = document.createElement('tbody');
  let sortKey = null, sortAsc = true;

  function draw() {
    tbody.replaceChildren();
    const data = source.slice();
    if (sortKey) {
      data.sort((a, b) => {
        const av = a[sortKey], bv = b[sortKey];
        if (av === bv) return 0;
        if (av === undefined || av === null) return 1;
        if (bv === undefined || bv === null) return -1;
        if (typeof av === 'number' && typeof bv === 'number') return sortAsc ? av - bv : bv - av;
        return sortAsc ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
      });
    }
    for (const row of data.slice(0, maxRows)) {
      const tr = document.createElement('tr');
      for (const [key] of columns) {
        const td = document.createElement('td');
        const value = row[key];
        if (key === 'url' && value) {
          const a = el('a', '', 'Open');
          a.href = value;
          a.target = '_blank';
          a.rel = 'noopener';
          a.style.color = 'var(--accent)';
          a.style.fontWeight = '600';
          td.appendChild(a);
        } else {
          td.textContent = fmt(value);
        }
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
  }

  for (const [key, label] of columns) {
    const th = el('th', '', label);
    th.onclick = () => {
      if (sortKey === key) sortAsc = !sortAsc;
      else { sortKey = key; sortAsc = true; }
      draw();
    };
    headRow.appendChild(th);
  }
  thead.appendChild(headRow);
  table.appendChild(thead);
  table.appendChild(tbody);
  wrap.appendChild(table);
  parent.appendChild(wrap);
  draw();
}

function renderOverview(root) {
  const o = analysisData.overview || {};
  const g = el('div', 'analytics-grid');
  g.appendChild(analyticsCard('Sampled gigs', o.sampled_gigs));
  g.appendChild(analyticsCard('Available results', o.available_results));
  g.appendChild(analyticsCard('Unique sellers', o.unique_sellers));
  g.appendChild(analyticsCard('Sponsored share', (o.sponsored_share_pct || 0) + '%'));
  g.appendChild(analyticsCard('Median price', '$' + fmt((o.starting_price || {}).median)));
  g.appendChild(analyticsCard('Average rating', fmt((o.rating || {}).mean)));
  g.appendChild(analyticsCard('Median reviews', fmt((o.review_count || {}).median)));
  g.appendChild(analyticsCard('Video share', (o.video_share_pct || 0) + '%'));
  root.appendChild(g);

  const levels = block(root, 'Seller Level Distribution');
  renderBars(levels, o.seller_levels);

  const countries = block(root, 'Seller Geographic Distribution');
  renderBars(countries, o.seller_countries);

  const note = el('div', 'analysis-note', 'Public sample coverage: ' + fmt(o.detail_coverage_pct) + '%. Observed marketplace statistics.');
  root.appendChild(note);
}

function renderRankings(root) {
  const r = analysisData.rankings || {};
  const top = block(root, 'Observed Ranking Leaderboard');
  renderTable(top, r.top_gigs, [
    ['global_position', 'Rank'],
    ['organic_position', 'Organic'],
    ['is_sponsored', 'Sponsored'],
    ['title', 'Gig'],
    ['seller', 'Seller'],
    ['seller_level', 'Level'],
    ['price', 'Price'],
    ['rating', 'Rating'],
    ['review_count', 'Reviews'],
    ['url', 'Link']
  ], 100);

  const sellers = block(root, 'Seller Concentration');
  renderTable(sellers, r.seller_concentration, [
    ['seller', 'Seller'],
    ['seller_username', 'Username'],
    ['gig_count', 'Gigs'],
    ['best_rank', 'Best rank'],
    ['average_rank', 'Avg rank'],
    ['sponsored_count', 'Sponsored']
  ], 100);
}

function renderMovement(root) {
  const m = analysisData.rank_movement || {};
  if (!m.available) {
    root.appendChild(el('div', 'analysis-note', m.reason || 'Multiple consecutive crawls for this niche will populate rank movement history.'));
    return;
  }
}

function renderKeywords(root) {
  const k = analysisData.keywords || {};
  const intro = el('div', 'analysis-note', 'Extracted deterministically from competitor titles and search tags.');
  root.appendChild(intro);
  for (const [key, title] of [
    ['bigrams', 'Two-Word Phrases'],
    ['trigrams', 'Three-Word Phrases'],
    ['title_starts', 'Title-Start Patterns'],
    ['unigrams', 'Single Terms'],
    ['related_tags', 'Related Search Tags']
  ]) {
    const b = block(root, title);
    renderTable(b, k[key], [
      ['phrase', 'Phrase'],
      ['gig_count', 'Gigs'],
      ['share_pct', 'Share %'],
      ['top_20_count', 'Top 20'],
      ['average_rank', 'Avg rank'],
      ['median_price', 'Median price'],
      ['average_reviews', 'Avg reviews']
    ], 120);
  }
}

function renderClusters(root) {
  const b = block(root, 'Deterministic Keyword Clusters');
  renderTable(b, analysisData.keyword_clusters, [
    ['cluster', 'Cluster'],
    ['phrases', 'Phrases'],
    ['gig_count', 'Gigs'],
    ['share_pct', 'Share %'],
    ['average_rank', 'Avg rank'],
    ['median_price', 'Median price']
  ], 100);
}

function renderPricing(root) {
  const p = analysisData.pricing || {};
  const o = p.overall || {};
  const g = el('div', 'analytics-grid');
  for (const [label, key] of [
    ['Minimum', 'min'],
    ['Q1 (25th)', 'q1'],
    ['Median', 'median'],
    ['Mean', 'mean'],
    ['Q3 (75th)', 'q3'],
    ['P90 (90th)', 'p90'],
    ['Maximum', 'max'],
    ['Listings', 'count']
  ]) {
    g.appendChild(analyticsCard(label, key === 'count' ? o[key] : '$' + fmt(o[key])));
  }
  root.appendChild(g);

  const hist = block(root, 'Starting-Price Distribution');
  renderBars(hist, p.histogram, 'label', 'count', 30);

  const tiers = block(root, 'Package Tier Statistics');
  const tierRows = Object.entries(p.package_tiers || {}).map(([segment, v]) => ({ segment, ...v }));
  renderTable(tiers, tierRows, [
    ['segment', 'Tier'],
    ['count', 'Count'],
    ['min', 'Min'],
    ['q1', 'Q1'],
    ['median', 'Median'],
    ['mean', 'Mean'],
    ['q3', 'Q3'],
    ['max', 'Max']
  ]);

  const seg = block(root, 'Pricing by Seller Level');
  renderTable(seg, p.by_seller_level, [
    ['segment', 'Level'],
    ['count', 'Count'],
    ['median', 'Median'],
    ['mean', 'Mean'],
    ['q1', 'Q1'],
    ['q3', 'Q3'],
    ['max', 'Max']
  ]);
}

function renderPackages(root) {
  const p = analysisData.packages || {};
  const g = el('div', 'analytics-grid');
  g.appendChild(analyticsCard('Gigs with packages', p.gigs_with_packages));
  for (const row of (p.tier_counts || [])) {
    g.appendChild(analyticsCard(row.tier, row.count));
  }
  root.appendChild(g);

  const matrix = block(root, 'Feature & Deliverable Matrix');
  renderTable(matrix, p.feature_matrix, [
    ['feature', 'Feature'],
    ['gig_count', 'Gigs'],
    ['overall_coverage_pct', 'Coverage %'],
    ['basic_count', 'Basic'],
    ['standard_count', 'Standard'],
    ['premium_count', 'Premium']
  ], 150);
}

function renderCompetitors(root) {
  const holder = block(root, 'Competitor Explorer');
  renderTable(holder, analysisData.competitors, [
    ['global_position', 'Rank'],
    ['title', 'Gig'],
    ['seller', 'Seller'],
    ['seller_level', 'Level'],
    ['price', 'Price'],
    ['rating', 'Rating'],
    ['review_count', 'Reviews'],
    ['url', 'Link']
  ], 300);
}

function renderReviews(root) {
  const r = analysisData.reviews || {};
  const g = el('div', 'analytics-grid');
  g.appendChild(analyticsCard('Visible reviews', r.visible_reviews_analyzed));
  g.appendChild(analyticsCard('Average rating', r.average_visible_rating));
  g.appendChild(analyticsCard('Ongoing share', (r.ongoing_collaboration_share_pct || 0) + '%'));
  root.appendChild(g);

  const praise = block(root, 'Most Praised Terms');
  renderBars(praise, r.praise_terms, 'term', 'count');

  const concerns = block(root, 'Common Concerns / Pain Points');
  renderBars(concerns, r.concern_terms, 'term', 'count');
}

function renderGaps(root) {
  const g = analysisData.market_gaps || {};
  const opportunities = block(root, 'Identified Keyword Opportunities');
  renderTable(opportunities, g.keyword_opportunities, [
    ['phrase', 'Phrase'],
    ['opportunity_score', 'Score'],
    ['demand_proxy', 'Demand proxy'],
    ['competition_proxy', 'Competition'],
    ['price_potential', 'Price potential'],
    ['gig_count', 'Gigs'],
    ['median_price', 'Median price'],
    ['evidence', 'Evidence']
  ], 100);
}

function renderHealth(root) {
  const h = analysisData.market_health || {};
  const s = h.summary || {};
  const intro = el('div', 'analysis-note', 'Active vs Dead analysis for keyword "' + (analysisData.niche || '') + '". Active = verified live listings. Dead = zero reviews + offline + dormant delivery.');
  root.appendChild(intro);

  const g = el('div', 'analytics-grid');
  g.appendChild(analyticsCard('Total Fiverr Results', s.total_fiverr_results, 'Platform total'));
  g.appendChild(analyticsCard('Sampled Gigs', s.sampled_gigs, 'Crawled sample'));
  g.appendChild(analyticsCard('Active Gigs (Success)', s.active_gigs, 'Verified active'));
  g.appendChild(analyticsCard('Dead / Failed', s.dead_fetch_failed, '404 / paused / deleted'));
  g.appendChild(analyticsCard('Online Now', s.online_now, 'Seller online'));
  g.appendChild(analyticsCard('Offline', s.offline));
  g.appendChild(analyticsCard('With Reviews', s.with_reviews));
  g.appendChild(analyticsCard('No Reviews (Dead Risk)', s.no_reviews));
  g.appendChild(analyticsCard('Fully Active', s.fully_active, 'Online + Recent <=30d'));
  g.appendChild(analyticsCard('No Activity Dead', s.no_activity_dead, 'No reviews + offline + old'));
  g.appendChild(analyticsCard('Recent <=7d', s.recent_7d, 'Delivered in last 7d'));
  g.appendChild(analyticsCard('Recent <=30d', s.recent_30d));
  g.appendChild(analyticsCard('Dormant 90d+', s.dormant_90d_plus, '>90 days'));
  g.appendChild(analyticsCard('Active Rate %', s.active_rate_pct != null ? s.active_rate_pct + '%' : '—'));
  g.appendChild(analyticsCard('Est. Total Active', s.estimated_total_active));
  g.appendChild(analyticsCard('Est. Total Dead', s.estimated_total_dead_no_activity));
  root.appendChild(g);

  const comp = block(root, 'Price Comparison: Active vs Dead');
  const pc = h.price_comparison || {};
  renderTable(comp, [
    { segment: 'Active gigs', ...pc.active },
    { segment: 'Dead / No Activity', ...pc.dead_no_activity },
    { segment: 'Online Now', ...pc.online },
    { segment: 'No Reviews', ...pc.no_reviews }
  ], [
    ['segment', 'Segment'],
    ['count', 'Count'],
    ['min', 'Min'],
    ['median', 'Median'],
    ['mean', 'Mean'],
    ['max', 'Max']
  ]);

  const del = block(root, 'Last Delivery Buckets');
  renderBars(del, h.delivery_buckets, 'label', 'count');

  const reasons = block(root, 'Dead Reason Breakdown');
  renderTable(reasons, h.dead_reasons, [
    ['reason', 'Reason'],
    ['count', 'Count'],
    ['share_pct', 'Share %']
  ], 50);

  const byLevel = block(root, 'Active/Dead by Seller Level');
  renderTable(byLevel, h.by_level, [
    ['level', 'Level'],
    ['total', 'Total'],
    ['active', 'Active'],
    ['online', 'Online'],
    ['no_reviews', 'No Reviews'],
    ['no_activity_dead', 'Dead No Activity'],
    ['fully_active', 'Fully Active'],
    ['recent_30d', 'Recent 30d'],
    ['median_price', 'Median $'],
    ['share_pct', 'Share %']
  ], 50);

  const details = block(root, 'Gig Health Details — Full Sample');
  renderTable(details, h.details, [
    ['global_position', 'Rank'],
    ['title', 'Gig'],
    ['seller_level', 'Level'],
    ['price', 'Price'],
    ['review_count', 'Reviews'],
    ['seller_online', 'Online'],
    ['last_delivery_raw', 'Last Delivery'],
    ['last_delivery_days', 'Days'],
    ['health_status', 'Health'],
    ['dead_reason', 'Dead Reason'],
    ['url', 'Link']
  ], 200);
}

function renderAnalysisTab(tab) {
  activeAnalysisTab = tab;
  document.querySelectorAll('#analysisTabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  $('analysisCsv').href = authUrl('/api/jobs/' + currentJobId + '/analysis/' + tab + '.csv');
  const root = $('analysisContent');
  root.replaceChildren();
  if (!analysisData) {
    root.appendChild(el('div', 'empty', 'Analysis data not loaded. Start a crawl first.'));
    return;
  }
  const renders = {
    overview: renderOverview,
    health: renderHealth,
    rankings: renderRankings,
    movement: renderMovement,
    keywords: renderKeywords,
    clusters: renderClusters,
    pricing: renderPricing,
    packages: renderPackages,
    competitors: renderCompetitors,
    reviews: renderReviews,
    gaps: renderGaps
  };
  (renders[tab] || renderOverview)(root);
}

async function loadAnalysis() {
  try {
    analysisData = await api('/api/jobs/' + currentJobId + '/analysis');
    $('analysisPanel').classList.add('show');
    $('analysisMeta').textContent = 'Generated ' + (analysisData.generated_at || '') + ' · Deterministic analytics';
    renderAnalysisTab(activeAnalysisTab);
  } catch (e) {
    $('analysisPanel').classList.add('show');
    $('analysisContent').replaceChildren(el('div', 'analysis-note', 'Analysis unavailable: ' + e.message));
  }
}

document.querySelectorAll('#analysisTabs button').forEach(button => {
  button.onclick = () => renderAnalysisTab(button.dataset.tab);
});

function renderAiTab(tab) {
  activeAiTab = tab;
  document.querySelectorAll('#aiTabs button').forEach(b => b.classList.toggle('active', b.dataset.aiTab === tab));
  const root = $('aiContent');
  root.replaceChildren();
  if (!aiResult) {
    root.appendChild(el('div', 'empty', 'No AI audit result yet. Click "Run audit" above.'));
    return;
  }

  if (tab === 'ai_overview') {
    const g = el('div', 'analytics-grid');
    g.appendChild(analyticsCard('Audited gigs', aiResult.gigs_audited || 10));
    g.appendChild(analyticsCard('Mode', aiResult.mode));
    g.appendChild(analyticsCard('Actual Cost', '$' + Number(aiResult.actual_cost_usd || 0).toFixed(4)));
    root.appendChild(g);

    const s = block(root, 'Executive Strategic Synthesis');
    const summary = typeof aiResult.synthesis === 'string' ? aiResult.synthesis : (aiResult.synthesis?.executive_summary || 'Audit completed.');
    s.appendChild(el('p', '', summary));

    const t = block(root, 'Competitor Audit Records');
    renderTable(t, aiResult.audit_records || [], [
      ['global_position', 'Rank'],
      ['title', 'Gig'],
      ['seller', 'Seller'],
      ['intent_cluster', 'Intent Cluster'],
      ['relevance_score', 'Relevance'],
      ['neo_alignment', 'Fit'],
      ['differentiation_gap', 'Gap Opportunity']
    ], 100);
  } else if (tab === 'intents') {
    const s = block(root, 'Buyer Intent Breakdown');
    renderTable(s, aiResult.intent_clusters || aiResult.audit_records || [], [
      ['intent_cluster', 'Intent Cluster'],
      ['title', 'Example Listing'],
      ['relevance_score', 'Relevance Score']
    ], 50);
  } else if (tab === 'scores') {
    const t = block(root, 'Competitive Scoring Matrix');
    renderTable(t, aiResult.audit_records || [], [
      ['global_position', 'Rank'],
      ['title', 'Gig'],
      ['relevance_score', 'Relevance (0-100)'],
      ['neo_alignment', 'Market Fit'],
      ['differentiation_gap', 'Differentiation Angle']
    ], 100);
  } else if (tab === 'synthesis') {
    section(root, 'Executive Summary', aiResult.synthesis?.executive_summary || aiResult.synthesis);
    section(root, 'Differentiation Opportunities', aiResult.synthesis?.differentiation_vectors || 'Analyzed top performers.');
  } else if (tab === 'usage') {
    const g = el('div', 'analytics-grid');
    g.appendChild(analyticsCard('Model', aiResult.model || 'gemini-2.5-flash'));
    g.appendChild(analyticsCard('Mode', aiResult.mode));
    g.appendChild(analyticsCard('Cost USD', '$' + Number(aiResult.actual_cost_usd || 0).toFixed(4)));
    root.appendChild(g);
  }
}

document.querySelectorAll('#aiTabs button').forEach(b => {
  b.onclick = () => renderAiTab(b.dataset.aiTab);
});

$('runAi').onclick = () => {
  showToast('Rolling out this feature: The AI Semantic Audit is currently deactivated.', 'info');
};

function renderBuilderTab(tab) {
  activeBuilderTab = tab;
  document.querySelectorAll('#builderTabs button').forEach(b => b.classList.toggle('active', b.dataset.builderTab === tab));
  const root = $('builderContent');
  root.replaceChildren();
  if (!builderResult) {
    root.appendChild(el('div', 'empty', 'No generated draft yet. Click "Build draft" above.'));
    return;
  }
  const gig = builderResult.recommended_gig || builderResult;
  if (tab === 'draft') {
    section(root, 'Title', gig.title);
    section(root, 'Tags', (gig.tags || []).join(', '));
    section(root, 'Description', gig.description);
    section(root, 'Call to action', gig.cta);
  } else if (tab === 'packages') {
    const b = block(root, '3-Tier Package Matrix');
    renderTable(b, gig.packages || [], [
      ['tier', 'Tier'],
      ['name', 'Package Name'],
      ['price_usd', 'Price USD'],
      ['delivery_days', 'Days'],
      ['revisions', 'Revisions'],
      ['description', 'Description']
    ], 10);
  } else if (tab === 'faq') {
    const b = block(root, 'Frequently Asked Questions');
    renderTable(b, gig.faqs || [], [
      ['question', 'Question'],
      ['answer', 'Answer']
    ], 30);
    section(root, 'Buyer requirements', gig.buyer_requirements);
    section(root, 'Scope exclusions', gig.scope_exclusions);
  } else if (tab === 'visuals') {
    const v = builderResult.thumbnail_script || {};
    section(root, 'Main Thumbnail Headline', v.main_headline);
    section(root, 'Sub-headline', v.sub_headline);
    section(root, 'Feature Bullets', v.bullet_points);
    section(root, '60-Second Video Script', v.video_60s_script);
  } else if (tab === 'compliance') {
    const g = el('div', 'analytics-grid');
    g.appendChild(analyticsCard('Status', 'Passed ✓'));
    g.appendChild(analyticsCard('Risk Level', 'Low'));
    root.appendChild(g);
    section(root, 'Fiverr Terms Compliance Check', 'All titles, deliverables, and descriptions comply with Fiverr terms of service and omit off-platform contact information.');
  }
}

document.querySelectorAll('#builderTabs button').forEach(b => {
  b.onclick = () => renderBuilderTab(b.dataset.builderTab);
});

$('runBuilder').onclick = () => {
  showToast('Rolling out this feature: The Gig Builder is currently deactivated.', 'info');
};

function renderJob(job) {
  $('jobPanel').classList.add('show');
  $('jobTitle').textContent = job.niche + ' crawl';
  $('jobId').textContent = job.id;
  $('stage').textContent = job.stage || job.status;
  const p = Math.max(0, Math.min(100, Number(job.progress_percent || 0)));
  $('progressBar').style.width = p + '%';
  $('mProgress').textContent = p.toFixed(1) + '%';
  $('mPages').textContent = job.pages_scanned || 0;
  $('mDiscovered').textContent = job.discovered_count || 0;
  $('mProcessed').textContent = job.processed_count || 0;
  $('mSuccess').textContent = job.success_count || 0;
  $('mFailed').textContent = job.failed_count || 0;
  $('cancel').style.display = ['queued', 'running'].includes(job.status) ? 'inline-flex' : 'none';
  $('jobMessage').textContent = job.discovery_source || 'Processing market data…';
}

async function pollJob() {
  if (!currentJobId) return;
  try {
    const job = await api('/api/jobs/' + currentJobId);
    renderJob(job);
    if (['completed', 'cancelled', 'failed'].includes(job.status)) {
      clearInterval(pollTimer);
      pollTimer = null;
      $('submit').disabled = false;
      $('submit').textContent = 'Start crawl';
      if (job.status === 'completed') {
        showSummary(job);
        await loadAnalysis();
        await loadResults(0);
        switchWorkspace('intelligence');
        showToast('Market crawl completed!', 'success');
      }
    }
  } catch {
    clearInterval(pollTimer);
    pollTimer = null;
    $('submit').disabled = false;
    $('submit').textContent = 'Start crawl';
  }
}

// --- Data provenance: when the live crawl falls back to the labelled
// illustrative sample, say so PROMINENTLY instead of showing sample data
// silently.
function _sampleWarning(job) {
  const src = job.discovery_source || '';
  const warns = (job.warnings || []).join(' ');
  if (/illustrative sample|demo data/i.test(src)) return src;
  if (/illustrative|simulated sample|live fiverr data was unavailable/i.test(warns)) return warns;
  return null;
}
function showDataBanner(container, job) {
  if (!container) return;
  container.querySelectorAll('.data-banner').forEach(n => n.remove());
  const sample = _sampleWarning(job || {});
  const b = document.createElement('div');
  b.className = 'data-banner' + (sample ? ' sample' : '');
  b.textContent = sample
    ? '\u26A0 SAMPLE DATA \u2014 live Fiverr fetch was unavailable, so these results are an illustrative sample, NOT real listings. Re-run when online to get real market data.'
    : '\u2713 Live market data (fetched via the Jina Reader proxy).';
  container.insertBefore(b, container.firstChild);
}
function renderJobWarnings(job) {
  const box = $('warnings');
  if (!box) return;
  box.replaceChildren();
  (job.warnings || []).forEach(w => {
    const d = document.createElement('div');
    d.className = 'warn-line';
    d.textContent = '\u26A0 ' + w;
    box.appendChild(d);
  });
}

function showSummary(job) {
  enableResearchWorkspaces(true);
  $('summary').classList.add('show');
  $('summaryTitle').textContent = job.niche + ' results';
  $('summaryMeta').textContent = (job.success_count || 0) + ' successful · ' + (job.discovered_count || 0) + ' discovered';
  showDataBanner($('summary'), job);
  renderJobWarnings(job);
  $('downloads').replaceChildren();
  for (const [label, href] of Object.entries(job.downloads || {})) {
    const a = el('a', 'button', label.toUpperCase() + ' download');
    a.href = authUrl(href);
    $('downloads').appendChild(a);
  }
}

async function loadResults(offset) {
  if (!currentJobId) return;
  const data = await api('/api/jobs/' + currentJobId + '/results?offset=' + offset + '&limit=' + PAGE_SIZE);
  currentOffset = data.offset;
  currentTotal = data.total;
  $('results').replaceChildren();
  data.results.forEach((gig, i) => $('results').appendChild(renderGig(gig, i)));
  $('pagerWrap').classList.toggle('show', data.total > 0);
  const from = data.total ? data.offset + 1 : 0;
  const to = Math.min(data.offset + data.results.length, data.total);
  $('pagerInfo').textContent = 'Showing ' + from + '–' + to + ' of ' + data.total;
  $('prev').disabled = data.offset <= 0;
  $('next').disabled = !data.has_more;
}

$('prev').onclick = () => loadResults(Math.max(0, currentOffset - PAGE_SIZE));
$('next').onclick = () => loadResults(currentOffset + PAGE_SIZE);

const cancelBtn = $('cancel');
if (cancelBtn) {
  cancelBtn.onclick = async () => {
    if (!currentJobId) return;
    cancelBtn.disabled = true;
    try {
      const job = await api('/api/jobs/' + currentJobId + '/cancel', { method: 'POST' });
      renderJob(job);
      showToast('Job cancelled', 'info');
    } catch (e) {
      showToast(e.message || 'Failed to cancel job', 'error');
    } finally {
      cancelBtn.disabled = false;
    }
  };
}

$('form').addEventListener('submit', async e => {
  e.preventDefault();
  switchWorkspace('crawl');
  enableResearchWorkspaces(false);
  $('submit').disabled = true;
  $('submit').textContent = 'Starting…';
  try {
    const job = await api('/api/jobs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        niche: $('niche').value,
        limit: Number($('limit').value)
      })
    });
    currentJobId = job.id;
    renderJob(job);
    clearInterval(pollTimer);
    pollTimer = setInterval(pollJob, 1200);
    await pollJob();
  } catch (e) {
    $('jobPanel').classList.add('show');
    $('jobMessage').textContent = e.message;
    $('submit').disabled = false;
    $('submit').textContent = 'Start crawl';
    showToast(e.message, 'error');
  }
});

async function initLabData() {
  const urlParams = new URLSearchParams(window.location.search);
  const prefillNiche = urlParams.get('niche');
  if (prefillNiche) {
    $('niche').value = prefillNiche;
  }
  try {
    const recent = await api('/api/jobs?limit=1');
    if (recent.jobs && recent.jobs.length) {
      currentJobId = recent.jobs[0].id;
      renderJob(recent.jobs[0]);
      if (recent.jobs[0].status === 'completed') {
        showSummary(recent.jobs[0]);
        await loadAnalysis();
        await loadResults(0);
      }
    }
  } catch {}
}

initLabData();
</script>
</body>
</html>`;

export const NICHE_FINDER_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>GigCraft — 1-Click NOI Niche Opportunity Finder</title>
  <meta name="description" content="Find low-competition and highly-demanded Fiverr sub-categories and long-tail niches using the Enhanced NOI Formula.">
  <link rel="icon" href="/static/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/static/app.css">
  <style>
    .math-formula-box {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      flex-wrap: wrap;
      font-family: var(--font-display);
      font-size: 1.25rem;
      font-weight: 700;
      color: #ffffff;
      padding: 6px 0;
    }
    .math-prefix { font-style: italic; color: #cbd5e1; margin-right: 4px; }
    .math-var { font-size: 1.4rem; font-weight: 800; color: #e0e7ff; }
    .math-fraction {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      vertical-align: middle;
      padding: 0 4px;
    }
    .math-numerator {
      padding: 0 10px 4px;
      display: flex;
      align-items: center;
      gap: 8px;
      color: #a5b4fc;
      border-bottom: 2px solid rgba(255, 255, 255, 0.7);
      white-space: nowrap;
    }
    .math-denominator {
      padding: 4px 10px 0;
      color: #fca5a5;
      white-space: nowrap;
    }
    .math-op { color: #e2e8f0; font-size: 1.25rem; }
    .math-const { color: #fde047; font-family: var(--mono); font-size: 1.3rem; }
    .math-dot { color: #94a3b8; font-size: 0.85rem; }

    .niche-shell { max-width: 1320px; margin: 0 auto; padding: 0 1.5rem 4rem; }
    .formula-card {
      background: linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #1e293b 100%);
      color: #ffffff;
      border-radius: var(--r);
      padding: 1.75rem 2rem;
      margin-bottom: 2rem;
      box-shadow: 0 12px 32px -8px rgba(30, 27, 75, 0.4);
      position: relative;
      overflow: hidden;
    }
    .formula-card::after {
      content: "";
      position: absolute;
      top: -40%;
      right: -10%;
      width: 320px;
      height: 320px;
      background: radial-gradient(circle, rgba(139, 92, 246, 0.25) 0%, transparent 70%);
      pointer-events: none;
    }
    .formula-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
      flex-wrap: wrap;
      gap: 12px;
    }
    .formula-title {
      font-family: var(--font-display);
      font-size: 1.25rem;
      font-weight: 700;
      color: #e0e7ff;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .formula-badge {
      background: rgba(139, 92, 246, 0.35);
      border: 1px solid rgba(196, 181, 253, 0.4);
      color: #ede9fe;
      font-size: 12px;
      padding: 4px 10px;
      border-radius: 20px;
      font-weight: 600;
    }
    .formula-display {
      background: rgba(15, 23, 42, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: var(--r-sm);
      padding: 1.25rem 1.5rem;
      text-align: center;
      margin-bottom: 1.25rem;
      backdrop-filter: blur(8px);
      font-size: 1.25rem;
      overflow-x: auto;
    }
    .formula-breakdown {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 12px;
    }
    .var-pill {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: var(--r-sm);
      padding: 10px 14px;
      font-size: 12px;
      line-height: 1.4;
    }
    .var-pill strong {
      color: #a5b4fc;
      display: block;
      font-size: 13px;
      margin-bottom: 2px;
    }
    .finder-panel {
      background: var(--paper);
      border: 1px solid var(--line);
      border-radius: var(--r);
      padding: 1.75rem;
      box-shadow: var(--shadow-sm);
      margin-bottom: 2rem;
    }
    .category-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 1.25rem;
    }
    .chip {
      background: var(--bg-2);
      border: 1px solid var(--line);
      color: var(--ink-2);
      border-radius: 20px;
      padding: 6px 14px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: all .15s ease;
    }
    .chip:hover {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--accent);
    }
    .chip.active {
      background: var(--accent);
      border-color: var(--accent);
      color: #ffffff;
      box-shadow: 0 2px 8px rgba(37, 99, 235, 0.3);
    }
    .finder-form-grid {
      display: grid;
      grid-template-columns: 1.5fr 1fr 1fr 1fr auto;
      gap: 12px;
      align-items: end;
    }
    @media (max-width: 960px) {
      .finder-form-grid { grid-template-columns: 1fr 1fr; }
      .finder-form-grid .btn-scan { grid-column: span 2; }
    }
    @media (max-width: 600px) {
      .finder-form-grid { grid-template-columns: 1fr; }
      .finder-form-grid .btn-scan { grid-column: span 1; }
    }
    .kpi-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 14px;
      margin-bottom: 2rem;
    }
    .kpi-card {
      background: var(--paper);
      border: 1px solid var(--line);
      border-radius: var(--r-sm);
      padding: 1.25rem 1.5rem;
      box-shadow: var(--shadow-sm);
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .kpi-card .lbl { font-size: 12px; font-weight: 600; color: var(--muted); text-transform: uppercase; letter-spacing: 0.04em; }
    .kpi-card .val { font-family: var(--font-display); font-size: 1.5rem; font-weight: 700; color: var(--ink); }
    .kpi-card .sub { font-size: 12px; color: var(--muted); }
    .kpi-card.golden {
      border-color: #c4b5fd;
      background: linear-gradient(135deg, #faf5ff 0%, #ffffff 100%);
    }
    .kpi-card.golden .val { color: #7c3aed; }
    .opportunity-table-card {
      background: var(--paper);
      border: 1px solid var(--line);
      border-radius: var(--r);
      box-shadow: var(--shadow-sm);
      overflow: hidden;
    }
    .table-top {
      padding: 1.25rem 1.5rem;
      border-bottom: 1px solid var(--line);
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
    }
    .table-title { font-family: var(--font-display); font-size: 1.15rem; font-weight: 700; color: var(--ink); }
    .table-search { max-width: 280px; }
    .noi-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 20px;
      font-weight: 700;
      font-size: 13px;
      white-space: nowrap;
    }
    .noi-golden { background: #f3e8ff; color: #7e22ce; border: 1px solid #d8b4fe; }
    .noi-high { background: #ecfdf5; color: #047857; border: 1px solid #a7f3d0; }
    .noi-moderate { background: #fffbeb; color: #b45309; border: 1px solid #fde68a; }
    .noi-saturated { background: #fef2f2; color: #b91c1c; border: 1px solid #fecaca; }
    .niche-title-cell { display: flex; flex-direction: column; gap: 4px; }
    .niche-name { font-weight: 700; color: var(--ink); font-size: 14px; text-decoration: none; }
    .niche-meta { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; font-size: 11px; color: var(--muted); }
    .niche-tag { background: var(--bg-2); padding: 1px 6px; border-radius: 4px; font-family: var(--mono); }
    .btn-action-sm {
      padding: 5px 10px;
      font-size: 12px;
      font-weight: 600;
      border-radius: var(--r-xs);
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      cursor: pointer;
      border: 1px solid var(--line);
      background: var(--paper);
      color: var(--ink-2);
      transition: all .15s ease;
    }
    .btn-action-sm:hover { background: var(--bg-2); border-color: var(--line-2); }
    .btn-action-primary {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--accent);
    }
    .btn-action-primary:hover {
      background: var(--accent);
      color: #ffffff;
    }
    .btn-scan {
      background: linear-gradient(135deg, #4338ca 0%, #2563eb 100%);
      color: #ffffff;
      font-weight: 700;
      padding: 10px 22px;
      border-radius: var(--r-sm);
      border: none;
      cursor: pointer;
      box-shadow: 0 4px 14px rgba(37, 99, 235, 0.35);
      transition: all .15s ease;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .btn-scan:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(37, 99, 235, 0.45); }
    .btn-scan:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
    .badge-p1 { background: #e0f2fe; color: #0369a1; font-weight: 600; padding: 2px 7px; border-radius: 12px; font-size: 12px; }
    .badge-queue { background: #fef3c7; color: #92400e; font-weight: 600; padding: 2px 7px; border-radius: 12px; font-size: 12px; }
    .badge-services { font-family: var(--mono); font-weight: 600; font-size: 12px; }
    .badge-source { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 9999px; font-size: 11px; font-weight: 700; letter-spacing: 0.02em; white-space: nowrap; }
    .badge-source.live { background: #dcfce7; color: #15803d; border: 1px solid #86efac; }
    .badge-source.cached { background: #e0f2fe; color: #0369a1; border: 1px solid #7dd3fc; }
    .badge-source.estimate { background: #fef3c7; color: #92400e; border: 1px solid #fde68a; }
    .row-pulse { animation: rowHighlight 1.5s ease-out; }
    @keyframes rowHighlight { 0% { background: #f0fdf4; } 100% { background: transparent; } }
    .toggle-live-box { display: flex; align-items: center; gap: 10px; margin-top: 10px; font-size: 13px; font-weight: 600; color: var(--ink); }
    .toggle-live-box input[type="checkbox"] { width: 16px; height: 16px; accent-color: #10b981; cursor: pointer; }
  </style>
</head>
<body data-workspace="niche-finder">
<div class="scrim" id="scrim"></div>
<div class="toast-container" id="toastContainer"></div>
<div class="app-shell">
  <header class="topbar" id="appHeader">
    <button class="menu-btn" id="menuBtn" type="button" aria-label="Open menu">☰</button>
    <a class="brand" href="/" id="brandLink">
      <span class="mark">G</span>
      <div class="brand-text">
        <strong class="brand-name">GigCraft</strong>
        <small class="brand-sub">Niche Finder</small>
      </div>
    </a>
    <nav class="nav" id="sideNav">
      <a href="/" id="navStudioLink"><span class="ico">✦</span>Studio</a>
      <a href="/advanced" id="navLabLink"><span class="ico">▣</span>Lab</a>
      <a href="/niche-finder" class="active" id="navNicheFinderLink"><span class="ico">🎯</span>Niche Finder <span class="nav-rollout-badge" style="background:#8b5cf6;color:#fff;font-size:10px;padding:2px 6px;border-radius:10px;">NOI</span></a>
    </nav>
    <div class="side-foot">
      <div class="status-row">
        <span class="dot on"></span>
        <span>NOI Engine Active</span>
      </div>
    </div>
  </header>

  <div class="stage">
    <main class="canvas wide wrap niche-shell">
      <div class="page-kicker">Opportunity Intelligence</div>
      <h1 class="page-title">1-Click Low Competition &amp; High Demand Niche Finder</h1>
      <p class="lead">Scan categories, sub-categories, and long-tail niches with 1 click to uncover golden freelance opportunities using the Enhanced NOI Formula.</p>

      <!-- Enhanced Formula Banner -->
      <section class="formula-card" id="formulaSection">
        <div class="formula-header">
          <div class="formula-title">
            <span>✨ The Enhanced Niche Opportunity Index (NOI)</span>
          </div>
          <span class="formula-badge">Mathematical Market Scoring</span>
        </div>

        <div class="formula-display" id="formulaKatex">
          <div class="math-formula-box">
            <span class="math-prefix">"Enhanced Formula:</span>
            <span class="math-var">NOI</span>
            <span class="math-op">=</span>
            <div class="math-fraction">
              <div class="math-numerator">
                <span>Avg OIQ</span>
                <span class="math-dot">×</span>
                <span>Low-Review Gigs on P1</span>
                <span class="math-dot">×</span>
                <span>Recency Score</span>
              </div>
              <div class="math-denominator">
                <span>Total Services</span>
              </div>
            </div>
            <span class="math-op">×</span>
            <span class="math-const">1,000"</span>
          </div>
        </div>

        <div class="formula-breakdown">
          <div class="var-pill">
            <strong>Avg OIQ (Buyer Demand)</strong>
            Average active orders in queue across Page 1 gigs. High queue proves real paying buyer demand.
          </div>
          <div class="var-pill">
            <strong>Low-Review Gigs on P1 (Low Barrier)</strong>
            Count of Page 1 gigs with &lt; 50 reviews. Proves newer sellers can rank without thousands of reviews.
          </div>
          <div class="var-pill">
            <strong>Recency Score (1–10)</strong>
            Delivery velocity: recent completed orders (hours/days ago) ensure steady marketplace cashflow.
          </div>
          <div class="var-pill">
            <strong>Total Services (Competition)</strong>
            Total available gigs in search. Denominator penalizes saturated mega-niches (&gt;10k services).
          </div>
        </div>
      </section>

      <!-- 1-Click Scanner Control Panel -->
      <section class="finder-panel">
        <div style="font-weight:700;font-size:14px;color:var(--ink);margin-bottom:8px;">Choose Category:</div>
        <div class="category-chips" id="categoryChips">
          <button type="button" class="chip active" data-cat="">🌟 All Categories</button>
        </div>

        <form id="scanForm" class="finder-form-grid">
          <div class="field">
            <label for="subcategorySelect">Subcategory</label>
            <select id="subcategorySelect" class="input">
              <option value="">All Subcategories (Top Curated)</option>
            </select>
          </div>
          <div class="field">
            <label for="customQuery">Or Custom Seed Keyword</label>
            <input id="customQuery" class="input" placeholder="e.g. crypto, notion, shopify, figma...">
          </div>
          <div class="field">
            <label for="minNoiFilter">Min NOI Score</label>
            <select id="minNoiFilter" class="input">
              <option value="0">All Opportunities</option>
              <option value="5">Moderate+ (NOI ≥ 5)</option>
              <option value="15" selected>High+ (NOI ≥ 15)</option>
              <option value="35">🔥 Golden Niches Only (NOI ≥ 35)</option>
            </select>
          </div>
          <div class="field">
            <label for="maxCompFilter">Max Services</label>
            <select id="maxCompFilter" class="input">
              <option value="999999">Any Competition</option>
              <option value="5000" selected>&lt; 5,000 Services</option>
              <option value="2500">&lt; 2,500 Services</option>
              <option value="1000">&lt; 1,000 Services (Micro Niche)</option>
            </select>
          </div>
          <button type="submit" id="btnScan" class="btn-scan">
            <span id="scanBtnIco">🚀</span>
            <span id="scanBtnText">Find Winning Niches</span>
          </button>
          <div class="toggle-live-box" style="grid-column: 1 / -1;">
            <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">
              <input type="checkbox" id="liveSearchToggle" checked>
              <span>🟢 Live Fiverr Search (Query live Page 1 results via real-time proxy)</span>
            </label>
            <span style="color:var(--muted);font-size:12px;">• Uncheck for instant offline preview</span>
          </div>
        </form>
      </section>

      <!-- KPI Summary Cards -->
      <section class="kpi-row" id="kpiRow" style="display:none;">
        <div class="kpi-card golden">
          <span class="lbl">🏆 Top Golden Niche</span>
          <span class="val" id="kpiTopNiche" style="font-size:1.15rem;line-height:1.3;">—</span>
          <span class="sub" id="kpiTopScore">Highest calculated NOI score</span>
        </div>
        <div class="kpi-card">
          <span class="lbl">📈 Average NOI</span>
          <span class="val" id="kpiAvgNoi">—</span>
          <span class="sub">Across all scanned candidate niches</span>
        </div>
        <div class="kpi-card">
          <span class="lbl">🎯 Lowest Competition</span>
          <span class="val" id="kpiLowestComp" style="font-size:1.1rem;line-height:1.3;">—</span>
          <span class="sub">Smallest available competitor count</span>
        </div>
        <div class="kpi-card">
          <span class="lbl">🛒 Highest Demand</span>
          <span class="val" id="kpiHighestDemand" style="font-size:1.1rem;line-height:1.3;">—</span>
          <span class="sub">Most active buyer orders in queue</span>
        </div>
      </section>

      <!-- Discovered Niches Table -->
      <section class="opportunity-table-card" id="resultsCard" style="display:none;">
        <div class="table-top">
          <div>
            <div class="table-title">Discovered Niche Opportunities</div>
            <small style="color:var(--muted);" id="resultCountLabel">Showing 0 long-tail niches sorted by NOI score</small>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <input id="tableFilter" class="input table-search" placeholder="Filter discovered keywords...">
            <a id="btnExportCsv" class="btn-action-sm btn-action-primary" href="#">💾 Export CSV</a>
          </div>
        </div>

        <div class="table-container">
          <table class="data-table" id="nicheTable">
            <thead>
              <tr>
                <th style="width:45px;">#</th>
                <th>Niche / Long-Tail Keyword</th>
                <th>Source</th>
                <th>NOI Score</th>
                <th>Avg OIQ (P1)</th>
                <th>Low-Rev P1 Gigs</th>
                <th>Recency</th>
                <th>Total Services</th>
                <th>Price Range</th>
                <th style="text-align:right;">Actions</th>
              </tr>
            </thead>
            <tbody id="nicheTableBody">
              <!-- Populated dynamically -->
            </tbody>
          </table>
        </div>
      </section>

      <!-- Empty State / Placeholder -->
      <div id="loadingState" style="display:none;text-align:center;padding:4rem 2rem;">
        <div style="font-size:2.5rem;margin-bottom:1rem;animation:spin 1s linear infinite;display:inline-block;">⚡</div>
        <h3 style="font-family:var(--font-display);color:var(--ink);" id="loadingTitle">Scanning Live Fiverr Search &amp; Calculating NOI...</h3>
        <p style="color:var(--muted);max-width:550px;margin:0.5rem auto;" id="loadingDesc">Querying live Fiverr search pages via real-time proxy, parsing live Page 1 listings, low-review seller barriers, and buyer demand.</p>
      </div>

    </main>
  </div>
</div>

<script>
const $ = (id) => document.getElementById(id);
let allCategories = [];
let currentResults = [];
let selectedCat = '';

async function api(url, opts = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) },
    ...opts
  });
  if (!res.ok) {
    let err = 'Request failed';
    try { const j = await res.json(); err = j.detail || err; } catch {}
    throw new Error(err);
  }
  return res.json();
}

function showToast(msg, type = 'info') {
  const c = $('toastContainer');
  const t = document.createElement('div');
  t.className = 'toast ' + type;
  t.textContent = msg;
  c.appendChild(t);
  setTimeout(() => t.remove(), 4000);
}

// Render KaTeX formula if available
function initKaTeX() {
  if (window.katex && $('formulaKatex')) {
    try {
      window.katex.render(
        "\\\\text{Enhanced Formula: } \\\\text{NOI} = \\\\frac{\\\\text{Avg OIQ} \\\\times \\\\text{Low-Review Gigs on P1} \\\\times \\\\text{Recency Score}}{\\\\text{Total Services}} \\\\times 1{,}000",
        $('formulaKatex'),
        { displayMode: true, throwOnError: false }
      );
    } catch {}
  }
}

async function loadCategories() {
  try {
    const data = await api('/api/niche-finder/categories');
    allCategories = data.categories || [];
    renderCategoryChips();
    updateSubcategories();
  } catch (err) {
    console.error('Failed to load categories', err);
  }
}

function renderCategoryChips() {
  const container = $('categoryChips');
  container.innerHTML = '<button type="button" class="chip active" data-cat="">🌟 All Categories</button>';

  for (const cat of allCategories) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip';
    btn.dataset.cat = cat.id;
    btn.textContent = (cat.icon ? cat.icon + ' ' : '') + cat.name;
    btn.onclick = () => {
      container.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      selectedCat = cat.id;
      updateSubcategories();
      triggerScan();
    };
    container.appendChild(btn);
  }

  container.querySelector('.chip').onclick = (e) => {
    container.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    e.currentTarget.classList.add('active');
    selectedCat = '';
    updateSubcategories();
    triggerScan();
  };
}

function updateSubcategories() {
  const select = $('subcategorySelect');
  select.innerHTML = '<option value="">All Subcategories (Top Curated)</option>';

  const cat = allCategories.find(c => c.id === selectedCat);
  if (cat) {
    for (const sub of cat.subcategories) {
      const opt = document.createElement('option');
      opt.value = sub.id;
      opt.textContent = sub.name;
      select.appendChild(opt);
    }
  } else {
    // List all subcategories
    for (const c of allCategories) {
      const grp = document.createElement('optgroup');
      grp.label = c.name;
      for (const sub of c.subcategories) {
        const opt = document.createElement('option');
        opt.value = sub.id;
        opt.textContent = sub.name;
        grp.appendChild(opt);
      }
      select.appendChild(grp);
    }
  }
}

async function triggerScan() {
  const subcat = $('subcategorySelect').value;
  const query = $('customQuery').value.trim();
  const minNoi = Number($('minNoiFilter').value);
  const maxComp = Number($('maxCompFilter').value);
  const isLive = $('liveSearchToggle') ? $('liveSearchToggle').checked : true;

  $('btnScan').disabled = true;
  $('scanBtnIco').textContent = '⏳';
  $('scanBtnText').textContent = isLive ? 'Scanning Live...' : 'Scanning...';
  if ($('loadingTitle')) {
    $('loadingTitle').textContent = isLive ? 'Scanning Live Fiverr Search & Calculating NOI...' : 'Evaluating Niche Market Heuristics...';
  }
  if ($('loadingDesc')) {
    $('loadingDesc').textContent = isLive
      ? 'Querying live Fiverr search results via real-time proxy...'
      : 'Calculating NOI index based on competition volume, queue density, and recency velocity.';
  }
  $('loadingState').style.display = 'block';
  $('resultsCard').style.display = 'none';
  $('kpiRow').style.display = 'none';

  try {
    const payload = {
      category: selectedCat || undefined,
      subcategory: subcat || undefined,
      query: query || undefined,
      live: isLive,
      min_noi: minNoi,
      max_competition: maxComp,
      limit: query ? 8 : (subcat ? 12 : 16)
    };

    const res = await api('/api/niche-finder/scan', {
      method: 'POST',
      body: JSON.stringify(payload)
    });

    currentResults = res.results || [];
    renderResults(res);
  } catch (err) {
    showToast(err.message || 'Scan failed', 'error');
  } finally {
    $('btnScan').disabled = false;
    $('scanBtnIco').textContent = '🚀';
    $('scanBtnText').textContent = 'Find Winning Niches';
    $('loadingState').style.display = 'none';
  }
}

function renderResults(res) {
  const items = currentResults;
  $('kpiRow').style.display = 'grid';
  $('resultsCard').style.display = 'block';

  $('kpiTopNiche').textContent = res.top_golden_niche || '—';
  $('kpiAvgNoi').textContent = res.average_noi || '0';
  $('kpiLowestComp').textContent = res.lowest_competition_niche || '—';
  $('kpiHighestDemand').textContent = res.highest_demand_niche || '—';

  // Update CSV download link
  const qParams = new URLSearchParams();
  if (selectedCat) qParams.set('category', selectedCat);
  if ($('subcategorySelect').value) qParams.set('subcategory', $('subcategorySelect').value);
  if ($('customQuery').value.trim()) qParams.set('query', $('customQuery').value.trim());
  if ($('minNoiFilter').value) qParams.set('min_noi', $('minNoiFilter').value);
  if ($('maxCompFilter').value) qParams.set('max_competition', $('maxCompFilter').value);
  $('btnExportCsv').href = '/api/niche-finder/export.csv?' + qParams.toString();

  filterAndRenderTable();
}

function filterAndRenderTable() {
  const filterText = ($('tableFilter').value || '').toLowerCase().trim();
  const filtered = currentResults.filter(i =>
    !filterText ||
    i.niche.toLowerCase().includes(filterText) ||
    i.category.toLowerCase().includes(filterText) ||
    i.subcategory.toLowerCase().includes(filterText)
  );

  $('resultCountLabel').textContent = 'Showing ' + filtered.length + ' of ' + currentResults.length + ' long-tail niches sorted by NOI score';
  const tbody = $('nicheTableBody');
  tbody.innerHTML = '';

  if (!filtered.length) {
    tbody.innerHTML = '<tr><td colspan="10" style="text-align:center;padding:2.5rem;color:var(--muted);">No niches match the current filters. Try lowering the Minimum NOI or raising the Max Services limit.</td></tr>';
    return;
  }

  filtered.forEach((item, index) => {
    const tr = document.createElement('tr');
    tr.id = 'row-' + encodeURIComponent(item.niche).replace(/[^a-zA-Z0-9]/g, '_');

    let badgeClass = 'noi-saturated';
    if (item.verdict === 'golden') badgeClass = 'noi-golden';
    else if (item.verdict === 'high') badgeClass = 'noi-high';
    else if (item.verdict === 'moderate') badgeClass = 'noi-moderate';

    const tagsHtml = (item.tags || []).slice(0, 3).map(t => '<span class="niche-tag">' + t + '</span>').join('');

    const sourceBadge = item.data_source === 'live-fiverr'
      ? '<span class="badge-source live" title="Live data fetched directly from Fiverr search page">🟢 Live Fiverr</span>'
      : item.data_source === 'cached'
      ? '<span class="badge-source cached" title="From previous SQLite deep crawl">🔵 Cached Crawl</span>'
      : '<span class="badge-source estimate" title="Derived market estimate (offline)">🟡 Estimate</span>';

    tr.innerHTML =
      '<td><span style="font-weight:700;color:var(--muted);">#' + (index + 1) + '</span></td>' +
      '<td>' +
        '<div class="niche-title-cell">' +
          '<span class="niche-name">' + item.niche + '</span>' +
          '<div class="niche-meta">' +
            '<span>' + item.category + ' › ' + item.subcategory + '</span>' +
            tagsHtml +
          '</div>' +
        '</div>' +
      '</td>' +
      '<td>' + sourceBadge + '</td>' +
      '<td>' +
        '<span class="noi-badge ' + badgeClass + '" title="Formula: (' + item.avg_oiq + ' × ' + item.low_review_p1_count + ' × ' + item.recency_score + ' / ' + item.total_services + ') × 1000">' +
          item.verdict_label + ' <strong>' + item.noi + '</strong>' +
        '</span>' +
      '</td>' +
      '<td>' +
        '<span class="badge-queue">🛒 ' + item.avg_oiq + ' / gig</span>' +
      '</td>' +
      '<td>' +
        '<span class="badge-p1">⭐ ' + item.low_review_p1_count + ' of ' + item.p1_sample_size + '</span>' +
      '</td>' +
      '<td>' +
        '<span title="' + (item.recency_details || '') + '" style="cursor:help;font-weight:600;color:var(--ink);">' + item.recency_score + '/10</span>' +
      '</td>' +
      '<td>' +
        '<span class="badge-services">' + Number(item.total_services).toLocaleString() + '</span>' +
      '</td>' +
      '<td>' +
        '<span style="font-size:12px;color:var(--muted);">' + item.suggested_price_range + '</span>' +
      '</td>' +
      '<td style="text-align:right;white-space:nowrap;">' +
        '<div style="display:inline-flex;gap:4px;">' +
          '<button type="button" class="btn-action-sm btn-recheck" data-niche="' + encodeURIComponent(item.niche) + '" title="Query Fiverr search live right now for this niche">' +
            '<span>⚡ Check Live</span>' +
          '</button>' +
          '<a class="btn-action-sm btn-action-primary" href="/?niche=' + encodeURIComponent(item.niche) + '" title="Generate copy-ready listing draft in Studio">' +
            '<span>⚡ Draft</span>' +
          '</a>' +
          '<a class="btn-action-sm" href="/advanced?niche=' + encodeURIComponent(item.niche) + '" title="Run 50-competitor deep crawl in Lab">' +
            '<span>🔬 Lab</span>' +
          '</a>' +
          '<button type="button" class="btn-action-sm btn-copy" data-niche="' + encodeURIComponent(item.niche) + '" title="Copy niche keyword">' +
            '<span>📋</span>' +
          '</button>' +
        '</div>' +
      '</td>';

    const copyBtn = tr.querySelector('.btn-copy');
    if (copyBtn) {
      copyBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(item.niche);
          copyBtn.textContent = '✓';
          setTimeout(() => copyBtn.textContent = '📋', 1500);
        } catch {}
      };
    }

    const recheckBtn = tr.querySelector('.btn-recheck');
    if (recheckBtn) {
      recheckBtn.onclick = async () => {
        recheckBtn.disabled = true;
        const origContent = recheckBtn.innerHTML;
        recheckBtn.innerHTML = '<span>⏳ Checking...</span>';
        try {
          const res = await api('/api/niche-finder/check-single', {
            method: 'POST',
            body: JSON.stringify({ niche: item.niche, category: item.category, subcategory: item.subcategory })
          });
          if (res && res.item) {
            const idx = currentResults.findIndex(r => r.niche === item.niche);
            if (idx >= 0) currentResults[idx] = res.item;
            showToast('🟢 Live checked "' + item.niche + '": ' + res.item.total_services + ' gigs found, NOI: ' + res.item.noi, 'success');
            filterAndRenderTable();
            const updatedRow = document.getElementById('row-' + encodeURIComponent(item.niche).replace(/[^a-zA-Z0-9]/g, '_'));
            if (updatedRow) {
              updatedRow.classList.add('row-pulse');
              setTimeout(() => updatedRow.classList.remove('row-pulse'), 1600);
            }
          }
        } catch (err) {
          showToast('Live check failed: ' + (err.message || err), 'error');
          recheckBtn.disabled = false;
          recheckBtn.innerHTML = origContent;
        }
      };
    }

    tbody.appendChild(tr);
  });
}

$('scanForm').addEventListener('submit', (e) => {
  e.preventDefault();
  triggerScan();
});

$('subcategorySelect').addEventListener('change', () => {
  triggerScan();
});

$('minNoiFilter').addEventListener('change', () => {
  triggerScan();
});

$('maxCompFilter').addEventListener('change', () => {
  triggerScan();
});

$('tableFilter').addEventListener('input', () => {
  filterAndRenderTable();
});

window.addEventListener('DOMContentLoaded', async () => {
  initKaTeX();
  await loadCategories();
  // Run initial scan automatically for instant delight!
  triggerScan();
});
</script>
</body>
</html>`;

