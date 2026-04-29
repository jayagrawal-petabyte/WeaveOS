// ========== SCREEN DATA ==========
const SCREENS = {
  cmd: {
    label: '⊞ Command Center',
    tab: 'Command Center',
    html: `<div class="scr-header"><h2>Operations Command Center</h2><p>Real-time overview of all plant operations</p></div>
      <div class="scr-kpi-row">
        <div class="scr-kpi" style="background:var(--yellow)"><div class="scr-kpi-label">Active Orders</div><div class="scr-kpi-val">47</div><div class="scr-kpi-sub">12 high priority</div></div>
        <div class="scr-kpi" style="background:var(--dark);color:#f0f0f0"><div class="scr-kpi-label" style="color:#aaa">Delay Alerts</div><div class="scr-kpi-val" style="color:var(--orange)">3</div><div class="scr-kpi-sub" style="color:#777">2 critical</div></div>
        <div class="scr-kpi"><div class="scr-kpi-label">Loom Utilization</div><div class="scr-kpi-val">84%</div><div class="scr-kpi-sub">126 of 150 active</div></div>
        <div class="scr-kpi" style="background:var(--green);color:#fff"><div class="scr-kpi-label" style="color:rgba(255,255,255,.7)">Margin Health</div><div class="scr-kpi-val">Good</div><div class="scr-kpi-sub" style="color:rgba(255,255,255,.6)">↑12% vs last week</div></div>
      </div>
      <div class="scr-grid">
        <div class="scr-panel"><h3>Recent Orders</h3>
          <div class="scr-row"><span style="font-weight:700">Order #312</span><span style="color:var(--muted)">Cotton Dobby · 5,000m</span><span style="color:var(--green);font-weight:600">On Track</span></div>
          <div class="scr-row"><span style="font-weight:700">Order #245</span><span style="color:var(--muted)">Polyester · 3,200m</span><span style="color:var(--orange);font-weight:600">Risk Flagged</span></div>
          <div class="scr-row"><span style="font-weight:700">Order #301</span><span style="color:var(--muted)">Silk Blend · 1,800m</span><span style="color:var(--green);font-weight:600">Dispatched</span></div>
          <div class="scr-row"><span style="font-weight:700">Order #289</span><span style="color:var(--muted)">Cotton Plain · 8,000m</span><span style="color:var(--blue);font-weight:600">In Progress</span></div>
        </div>
        <div class="scr-panel-dark"><h3 style="color:var(--orange)">System Alerts</h3>
          <div class="scr-alert scr-alert-red"><strong>Loom A7 Overload</strong><br>Predicted breakdown in 48h. Recommend maintenance.</div>
          <div class="scr-alert scr-alert-amber"><strong>Order #245 Delay Risk</strong><br>82% probability of missing deadline.</div>
          <div class="scr-alert scr-alert-green"><strong>Order #301 Dispatched</strong><br>Delivered 4 hours ahead of schedule.</div>
        </div>
      </div>`
  },
  allocation: {
    label: '🧵 Loom Allocation',
    tab: 'Loom Allocation',
    html: `<div class="scr-header"><h2>Smart Loom Allocation Engine</h2><p>AI-driven machine assignment based on fabric type, capacity, and deadline</p></div>
      <div class="scr-kpi-row">
        <div class="scr-kpi"><div class="scr-kpi-label">Unassigned Orders</div><div class="scr-kpi-val">4</div></div>
        <div class="scr-kpi" style="background:var(--yellow)"><div class="scr-kpi-label">Looms Available</div><div class="scr-kpi-val">24</div></div>
        <div class="scr-kpi"><div class="scr-kpi-label">Avg Utilization</div><div class="scr-kpi-val">84%</div></div>
        <div class="scr-kpi"><div class="scr-kpi-label">Auto-Assigned Today</div><div class="scr-kpi-val">12</div></div>
      </div>
      <div class="scr-panel" style="margin-bottom:1.5rem"><h3>Pending Allocation</h3>
        <div class="scr-row" style="padding:1.25rem"><div style="flex:1"><div style="font-weight:700;font-size:1.05rem">Order #312</div><div style="font-size:.85rem;color:var(--muted);margin-top:.2rem">5,000m Cotton Dobby · Deadline: 6 days · Priority: High</div></div><button class="btn-accent" style="font-size:.85rem;padding:.55rem 1.2rem" onclick="document.getElementById('alloc-result').style.display='block'">⚡ Auto Assign</button></div>
        <div class="scr-row"><div style="flex:1"><div style="font-weight:700">Order #330</div><div style="font-size:.85rem;color:var(--muted)">3,200m Polyester · Deadline: 4 days · Priority: Medium</div></div><button class="btn-accent" style="font-size:.85rem;padding:.55rem 1.2rem">⚡ Auto Assign</button></div>
      </div>
      <div id="alloc-result" style="display:none;background:rgba(16,185,129,.06);border:1.5px solid rgba(16,185,129,.25);border-radius:var(--r-md);padding:1.75rem;animation:scaleUp .3s ease">
        <h3 style="color:var(--green);margin-bottom:1.25rem;font-family:var(--font2)">✓ Allocation Result — Order #312</h3>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.25rem">
          <div class="scr-kpi" style="background:var(--yellow)"><div class="scr-kpi-label">Recommended Looms</div><div class="scr-kpi-val" style="font-size:1.3rem">A7 + A8</div></div>
          <div class="scr-kpi"><div class="scr-kpi-label">Est. Completion</div><div class="scr-kpi-val" style="font-size:1.3rem;color:var(--green)">5.2 Days</div></div>
          <div class="scr-kpi"><div class="scr-kpi-label">Capacity Impact</div><div class="scr-kpi-val" style="font-size:1.3rem">+14%</div></div>
        </div>
        <div class="scr-panel" style="margin:0"><h3>Alternative Machines</h3>
          <div class="scr-row"><span style="font-weight:600">Loom B3 + B4</span><span style="color:var(--muted)">5.8 days · Lower load</span><span style="color:var(--green)">Available</span></div>
          <div class="scr-row"><span style="font-weight:600">Loom C1 + C2</span><span style="color:var(--muted)">6.1 days · Backup option</span><span style="color:var(--amber)">Partial</span></div>
        </div>
      </div>`
  },
  delay: {
    label: '⚡ Delay Sentinel',
    tab: 'Delay Sentinel',
    html: `<div class="scr-header"><h2>Delay Risk Sentinel</h2><p>Predictive alerts and bottleneck detection</p></div>
      <div class="scr-kpi-row">
        <div class="scr-kpi" style="background:var(--red);color:#fff"><div class="scr-kpi-label" style="color:rgba(255,255,255,.7)">High Risk</div><div class="scr-kpi-val">2</div></div>
        <div class="scr-kpi" style="background:var(--orange);color:#fff"><div class="scr-kpi-label" style="color:rgba(255,255,255,.7)">Medium Risk</div><div class="scr-kpi-val">5</div></div>
        <div class="scr-kpi"><div class="scr-kpi-label">Low Risk</div><div class="scr-kpi-val">8</div></div>
        <div class="scr-kpi" style="background:var(--green);color:#fff"><div class="scr-kpi-label" style="color:rgba(255,255,255,.7)">On Track</div><div class="scr-kpi-val">32</div></div>
      </div>
      <div class="scr-panel-dark" style="border-left:4px solid var(--red);margin-bottom:1.25rem">
        <h3 style="color:var(--red)">🔴 Critical: Order #245</h3>
        <p style="font-size:.92rem;margin-bottom:1rem;color:#ccc">82% probability of missing deadline. Loom C2 bottleneck detected — machine running at 97% capacity for 72+ hours.</p>
        <div style="display:flex;gap:.75rem;flex-wrap:wrap">
          <button class="btn-accent" style="font-size:.82rem;padding:.5rem 1rem">Reallocate to Loom B3</button>
          <button class="btn-ghost-light" style="font-size:.82rem;padding:.5rem 1rem">View Details</button>
        </div>
      </div>
      <div class="scr-panel-dark" style="border-left:4px solid var(--orange);margin-bottom:1.25rem">
        <h3 style="color:var(--orange)">🟡 Warning: Order #289</h3>
        <p style="font-size:.92rem;color:#ccc">Yarn supply delay detected. Estimated 1.5 day impact. Alternate supplier available.</p>
      </div>
      <div class="scr-panel" style="margin-bottom:1.25rem">
        <h3>Bottleneck Analysis</h3>
        <div class="scr-row"><span style="font-weight:600">Loom Section A</span><div style="flex:1;max-width:200px;margin:0 1rem;height:8px;background:rgba(0,0,0,.06);border-radius:4px;overflow:hidden"><div style="width:95%;height:100%;background:var(--red);border-radius:4px"></div></div><span style="font-weight:600;color:var(--red)">95%</span></div>
        <div class="scr-row"><span style="font-weight:600">Loom Section B</span><div style="flex:1;max-width:200px;margin:0 1rem;height:8px;background:rgba(0,0,0,.06);border-radius:4px;overflow:hidden"><div style="width:62%;height:100%;background:var(--green);border-radius:4px"></div></div><span style="font-weight:600;color:var(--green)">62%</span></div>
        <div class="scr-row"><span style="font-weight:600">Loom Section C</span><div style="flex:1;max-width:200px;margin:0 1rem;height:8px;background:rgba(0,0,0,.06);border-radius:4px;overflow:hidden"><div style="width:78%;height:100%;background:var(--amber);border-radius:4px"></div></div><span style="font-weight:600;color:var(--amber)">78%</span></div>
      </div>`
  },
  dependency: {
    label: '🔗 Dependency Risk',
    tab: 'Dependency Risk',
    html: `<div class="scr-header"><h2>Dependency Risk Monitor</h2><p>Human dependency and approval bottleneck analysis</p></div>
      <div class="scr-kpi-row">
        <div class="scr-kpi" style="background:var(--red);color:#fff"><div class="scr-kpi-label" style="color:rgba(255,255,255,.7)">Critical Deps</div><div class="scr-kpi-val">3</div></div>
        <div class="scr-kpi" style="background:var(--purple);color:#fff"><div class="scr-kpi-label" style="color:rgba(255,255,255,.7)">Single-Point Failures</div><div class="scr-kpi-val">2</div></div>
        <div class="scr-kpi"><div class="scr-kpi-label">Approval Queue</div><div class="scr-kpi-val">7</div></div>
        <div class="scr-kpi" style="background:var(--yellow)"><div class="scr-kpi-label">Risk Score</div><div class="scr-kpi-val">68/100</div></div>
      </div>
      <div class="scr-panel" style="margin-bottom:1.5rem"><h3>Workflow Chokepoints</h3>
        <div class="scr-alert scr-alert-red"><strong>Quality Inspector — Rajesh K.</strong><br>Only authorized person for quality approvals. Avg wait: 14 hours. <strong style="color:var(--red)">Single-point failure risk.</strong></div>
        <div class="scr-alert scr-alert-amber"><strong>Supervisor Approval — Order Dispatch</strong><br>Manual sign-off required. 3 orders in queue. Avg delay: 6 hours.</div>
        <div class="scr-alert scr-alert-amber"><strong>Yarn Procurement — Suresh M.</strong><br>Sole decision maker for supplier selection. Backup needed.</div>
      </div>
      <div class="scr-panel-dark"><h3 style="color:var(--purple)">Risk Heatmap</h3>
        <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:.4rem;margin-bottom:1rem">
          <div style="padding:.75rem;border-radius:8px;background:rgba(239,68,68,.3);text-align:center;font-size:.72rem;font-weight:600;color:#fca5a5">Quality<br>Approval</div>
          <div style="padding:.75rem;border-radius:8px;background:rgba(245,158,11,.25);text-align:center;font-size:.72rem;font-weight:600;color:#fbbf24">Dispatch<br>Sign-off</div>
          <div style="padding:.75rem;border-radius:8px;background:rgba(245,158,11,.15);text-align:center;font-size:.72rem;font-weight:600;color:#fbbf24">Yarn<br>Procure</div>
          <div style="padding:.75rem;border-radius:8px;background:rgba(16,185,129,.15);text-align:center;font-size:.72rem;font-weight:600;color:#6ee7b7">Machine<br>Setup</div>
          <div style="padding:.75rem;border-radius:8px;background:rgba(16,185,129,.1);text-align:center;font-size:.72rem;font-weight:600;color:#6ee7b7">Packing<br>Stage</div>
        </div>
        <p style="font-size:.78rem;color:#aaa">Red = critical dependency · Amber = moderate risk · Green = distributed safely</p>
      </div>`
  },
  margin: {
    label: '💹 Margin Dashboard',
    tab: 'Margin Dashboard',
    html: `<div class="scr-header"><h2>Margin Protection Dashboard</h2><p>Profitability analytics and wastage monitoring</p></div>
      <div class="scr-kpi-row">
        <div class="scr-kpi" style="background:var(--green);color:#fff"><div class="scr-kpi-label" style="color:rgba(255,255,255,.7)">Net Margin Today</div><div class="scr-kpi-val">₹42,500</div></div>
        <div class="scr-kpi" style="background:var(--orange)"><div class="scr-kpi-label">Wastage Leakage</div><div class="scr-kpi-val">2.4%</div></div>
        <div class="scr-kpi" style="background:var(--yellow)"><div class="scr-kpi-label">Machine Efficiency</div><div class="scr-kpi-val">87%</div></div>
        <div class="scr-kpi" style="background:var(--dark);color:#f0f0f0"><div class="scr-kpi-label" style="color:#aaa">Margin Leakage</div><div class="scr-kpi-val" style="color:var(--red)">₹3,800</div></div>
      </div>
      <div class="scr-panel" style="margin-bottom:1.5rem"><h3>Profitability per Order</h3>
        <div class="scr-row"><span style="font-weight:700">Order #312</span><div style="flex:1;max-width:180px;margin:0 1rem;height:10px;background:rgba(0,0,0,.06);border-radius:5px;overflow:hidden"><div style="width:82%;height:100%;background:var(--green);border-radius:5px"></div></div><span style="font-weight:700;color:var(--green)">18.2%</span><span style="font-size:.75rem;padding:.2rem .5rem;border-radius:99px;background:rgba(16,185,129,.1);color:var(--green);font-weight:600;margin-left:.5rem">Healthy</span></div>
        <div class="scr-row"><span style="font-weight:700">Order #245</span><div style="flex:1;max-width:180px;margin:0 1rem;height:10px;background:rgba(0,0,0,.06);border-radius:5px;overflow:hidden"><div style="width:35%;height:100%;background:var(--red);border-radius:5px"></div></div><span style="font-weight:700;color:var(--red)">6.1%</span><span style="font-size:.75rem;padding:.2rem .5rem;border-radius:99px;background:rgba(239,68,68,.1);color:var(--red);font-weight:600;margin-left:.5rem">At Risk</span></div>
        <div class="scr-row"><span style="font-weight:700">Order #289</span><div style="flex:1;max-width:180px;margin:0 1rem;height:10px;background:rgba(0,0,0,.06);border-radius:5px;overflow:hidden"><div style="width:68%;height:100%;background:var(--amber);border-radius:5px"></div></div><span style="font-weight:700;color:var(--amber)">14.5%</span><span style="font-size:.75rem;padding:.2rem .5rem;border-radius:99px;background:rgba(245,158,11,.1);color:var(--amber);font-weight:600;margin-left:.5rem">Fair</span></div>
      </div>
      <div class="scr-panel-dark"><h3 style="color:var(--amber)">Optimization Recommendations</h3>
        <div class="scr-alert scr-alert-amber"><strong>Reduce yarn wastage on Loom Section A</strong><br>Current: 3.1% · Target: 2.0% · Potential savings: ₹1,200/day</div>
        <div class="scr-alert scr-alert-green"><strong>Increase Loom B3 utilization</strong><br>Currently at 52%. Shifting orders could save ₹800/day in idle costs.</div>
      </div>`
  },
  lifecycle: {
    label: '📋 Order Lifecycle',
    tab: 'Order Lifecycle',
    html: `<div class="scr-header"><h2>Order Lifecycle Tracking</h2><p>End-to-end order visibility from intake to dispatch</p></div>
      <div class="scr-panel" style="margin-bottom:1.5rem">
        <h3>Order #312 — Cotton Dobby 5,000m</h3>
        <div style="margin-top:1.5rem;padding-left:2rem;border-left:2.5px solid var(--yellow)">
          <div style="margin-bottom:1.5rem;position:relative"><div style="position:absolute;left:-1.75rem;top:.15rem;width:14px;height:14px;border-radius:50%;background:var(--green);border:2px solid var(--bg)"></div><strong>Order Received</strong><br><span style="font-size:.85rem;color:var(--muted)">Apr 23, 10:30 AM · Auto-ingested from Tally</span></div>
          <div style="margin-bottom:1.5rem;position:relative"><div style="position:absolute;left:-1.75rem;top:.15rem;width:14px;height:14px;border-radius:50%;background:var(--green);border:2px solid var(--bg)"></div><strong>Loom Allocated</strong><br><span style="font-size:.85rem;color:var(--muted)">Apr 23, 10:31 AM · Auto-assigned Looms A7+A8</span></div>
          <div style="margin-bottom:1.5rem;position:relative"><div style="position:absolute;left:-1.75rem;top:.15rem;width:14px;height:14px;border-radius:50%;background:var(--orange);border:2px solid var(--bg);box-shadow:0 0 0 4px rgba(255,140,66,.15)"></div><strong>Production In Progress</strong><br><span style="font-size:.85rem;color:var(--muted)">62% complete · Estimated 2.1 days remaining</span></div>
          <div style="margin-bottom:1.5rem;position:relative"><div style="position:absolute;left:-1.75rem;top:.15rem;width:14px;height:14px;border-radius:50%;background:rgba(0,0,0,.1);border:2px solid var(--bg)"></div><span style="color:var(--muted)">Quality Check — Pending</span></div>
          <div style="position:relative"><div style="position:absolute;left:-1.75rem;top:.15rem;width:14px;height:14px;border-radius:50%;background:rgba(0,0,0,.1);border:2px solid var(--bg)"></div><span style="color:var(--muted)">Dispatch — Pending</span></div>
        </div>
      </div>`
  }
};

// ========== TABS (inline page) ==========
function initTabs() {
  const bar = document.getElementById('tab-bar');
  const box = document.getElementById('screen-box');
  if (!bar || !box) return;
  const keys = Object.keys(SCREENS);
  bar.innerHTML = keys.map((k, i) =>
    `<button class="tab-btn${i === 0 ? ' active' : ''}" data-k="${k}">${SCREENS[k].tab}</button>`
  ).join('');
  box.innerHTML = SCREENS[keys[0]].html;
  bar.addEventListener('click', e => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    bar.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    box.style.opacity = '0';
    setTimeout(() => { box.innerHTML = SCREENS[btn.dataset.k].html; box.style.opacity = '1'; }, 150);
  });
}

// ========== OVERLAY DASHBOARD ==========
function openDash() {
  document.getElementById('overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  buildOverlayNav();
  showOverlayScreen('cmd');
}
function closeOverlay(e, force) {
  if (force || (e && e.target === document.getElementById('overlay'))) {
    document.getElementById('overlay').classList.remove('open');
    document.body.style.overflow = '';
  }
}
function buildOverlayNav() {
  const nav = document.getElementById('ov-nav');
  nav.innerHTML = Object.keys(SCREENS).map(k =>
    `<div class="ov-nav-item" data-k="${k}" onclick="showOverlayScreen('${k}')">${SCREENS[k].label}</div>`
  ).join('');
}
function showOverlayScreen(k) {
  document.querySelectorAll('.ov-nav-item').forEach(n => n.classList.toggle('active', n.dataset.k === k));
  const main = document.getElementById('ov-main');
  main.style.opacity = '0';
  setTimeout(() => { main.innerHTML = SCREENS[k].html; main.style.opacity = '1'; }, 120);
}
window.openScreen = function (k) { openDash(); setTimeout(() => showOverlayScreen(k), 100); };

// ========== DEMO FLOW ==========
const STEPS = [
  { icon: '📦', title: 'Order Received', desc: 'Order #312 ingested · 5,000m Cotton Dobby · 6-day deadline' },
  { icon: '🧵', title: 'Auto Loom Assignment', desc: 'Looms A7+A8 auto-assigned · Est. completion: 5.2 days' },
  { icon: '⚠️', title: 'Overload Detected', desc: 'Loom A7 at 98% capacity — breakdown risk flagged by Sentinel' },
  { icon: '🔄', title: 'Alternate Machine Suggested', desc: 'System recommends Loom B3 · Saves 1.1 days · Margin preserved' },
  { icon: '🔗', title: 'Dependency Bottleneck Flagged', desc: 'Supervisor approval bottleneck detected · Auto-escalation triggered' },
  { icon: '✅', title: 'Dispatched On Time', desc: 'Order #312 delivered Day 5.8 · Margin ₹4,200 protected · 0 penalty' }
];

function initFlow() {
  const wrap = document.getElementById('flow-list');
  if (!wrap) return;
  wrap.innerHTML = STEPS.map((s, i) =>
    `${i > 0 ? '<div class="fl-connector"></div>' : ''}` +
    `<div class="fl-step" id="fl${i}"><div class="fl-icon">${s.icon}</div><div class="fl-body"><h4>${s.title}</h4><p>${s.desc}</p></div><div class="fl-badge wait" id="flb${i}">Pending</div></div>`
  ).join('');
}

async function runDemo() {
  resetDemo();
  const status = document.getElementById('do-status');
  if (status) { status.textContent = 'Processing...'; status.style.background = 'var(--yellow)'; status.style.color = '#000'; }
  const wait = ms => new Promise(r => setTimeout(r, ms));
  for (let i = 0; i < STEPS.length; i++) {
    setFlowStep(i, 'running');
    await wait(1000 + Math.random() * 600);
    setFlowStep(i, 'done');
  }
  if (status) { status.textContent = 'Dispatched ✓'; status.style.background = 'var(--green)'; status.style.color = '#fff'; }
}
function setFlowStep(i, state) {
  const el = document.getElementById('fl' + i);
  const badge = document.getElementById('flb' + i);
  if (!el || !badge) return;
  el.className = 'fl-step ' + state;
  badge.className = 'fl-badge ' + state;
  badge.textContent = state === 'running' ? 'In Progress' : state === 'done' ? 'Completed' : 'Pending';
  if (state === 'running') el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
function resetDemo() {
  for (let i = 0; i < STEPS.length; i++) setFlowStep(i, 'wait');
  const status = document.getElementById('do-status');
  if (status) { status.textContent = 'Awaiting'; status.style.background = 'rgba(255,255,255,.1)'; status.style.color = '#f0f0f0'; }
}

// ========== SMOOTH SCROLL FOR NAV ==========
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ========== EARLY ACCESS FORM ==========
function openForm() {
  const overlay = document.getElementById('form-overlay');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  // Reset form to input state
  document.getElementById('early-access-form').style.display = '';
  document.getElementById('form-success').style.display = 'none';
  document.getElementById('early-access-form').reset();
}

function closeForm(e, force) {
  if (force || (e && e.target === document.getElementById('form-overlay'))) {
    document.getElementById('form-overlay').classList.remove('open');
    document.body.style.overflow = '';
  }
}

function submitForm(e) {
  e.preventDefault();

  // Collect form data
  const lead = {
    name: document.getElementById('ea-name').value.trim(),
    email: document.getElementById('ea-email').value.trim(),
    phone: document.getElementById('ea-phone').value.trim(),
    position: document.getElementById('ea-position').value.trim(),
    company: document.getElementById('ea-company').value.trim(),
    companySize: document.getElementById('ea-size').value,
    submittedAt: new Date().toISOString()
  };

  // Save to localStorage
  const existing = JSON.parse(localStorage.getItem('weaveos_leads') || '[]');
  existing.push(lead);
  localStorage.setItem('weaveos_leads', JSON.stringify(existing));

  // Log to console for easy access during demo
  console.log('✅ New Early Access Lead Saved:', lead);
  console.log('📋 All Leads:', existing);

  // Show success state
  document.getElementById('early-access-form').style.display = 'none';
  document.getElementById('form-success').style.display = '';
}

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', () => { initTabs(); initFlow(); });
