const $ = id => document.getElementById(id);

// SAMPLE ABES CLOUD RATE CARD (INR). Replace these placeholders with the exact
// figures printed in the official CloudWise problem statement before submission.
const RATE_CARD = {
  iaas: { computePerHour: 5.00, storagePerGB: 1.20, transferPerGB: 0.80 },
  paas: { computePerHour: 7.00, storagePerGB: 1.50, transferPerGB: 0.60 },
  saas: { computePerHour: 9.00, storagePerGB: 0.50, transferPerGB: 0.30 }
};
const labels = { iaas: 'IaaS', paas: 'PaaS', saas: 'SaaS' };

function recommend() {
  const type = $('appType').value, users = $('users').value;
  const sensitivity = $('sensitivity').value, budget = $('budget').value;
  let service = 'PaaS', deployment = 'Public Cloud';
  let reason = 'A managed platform reduces server administration while supporting application deployment and scaling.';
  if (type === 'email') { service = 'SaaS'; reason = 'A ready-to-use application is the simplest option because users need the software, not control over its infrastructure.'; }
  else if (type === 'custom') { service = 'IaaS'; reason = 'Full control over the operating system, networking and runtime is important for this workload.'; }
  else if (type === 'storage') { service = 'SaaS'; reason = 'A managed file-sharing application provides ready-to-use collaboration features without infrastructure management.'; }
  else if (type === 'data') { service = budget === 'control' ? 'IaaS' : 'PaaS'; reason = 'A managed data-processing platform is suitable unless the workload requires custom infrastructure control.'; }
  if (sensitivity === 'sensitive') deployment = 'Private Cloud';
  else if (users === 'xlarge' && budget !== 'control') deployment = 'Hybrid Cloud';
  else if (users === 'large' && sensitivity === 'normal') deployment = 'Public Cloud';
  if (budget === 'control' && sensitivity === 'sensitive') deployment = 'Private Cloud';
  const out = $('recommendation');
  out.innerHTML = `<h3>Recommended: ${service} + ${deployment}</h3><p>${reason} ${sensitivity === 'sensitive' ? 'A private deployment is recommended to provide stronger control over sensitive information.' : 'A public deployment is a cost-effective starting point with provider-managed infrastructure.'}</p><div class="result-tags"><span class="tag">Service model: ${service}</span><span class="tag">Deployment: ${deployment}</span><span class="tag">${users.toUpperCase()} user scale</span></div>`;
  out.classList.remove('hidden');
}
$('recommendBtn').addEventListener('click', recommend);

function updateCost() {
  const h = Number($('hours').value), s = Number($('storage').value), t = Number($('transfer').value);
  $('hoursOut').textContent = h; $('storageOut').textContent = `${s} GB`; $('transferOut').textContent = `${t} GB`;
  const costs = Object.entries(RATE_CARD).map(([key, rate]) => ({ key, total: h * rate.computePerHour + s * rate.storagePerGB + t * rate.transferPerGB }));
  const min = Math.min(...costs.map(x => x.total));
  $('costRows').innerHTML = costs.map(x => `<div class="cost-row"><span>${labels[x.key]}</span><div class="bar"><span style="width:${Math.max(5, x.total / Math.max(...costs.map(c => c.total)) * 100)}%"></span></div><strong>₹${x.total.toFixed(2)}</strong></div>`).join('');
  const best = costs.find(x => x.total === min);
  $('bestCost').innerHTML = `<b>Lowest estimated cost: ${labels[best.key]}</b> at ₹${min.toFixed(2)} / month. This is a rate-card estimate, not a live provider bill.`;
}
['hours','storage','transfer'].forEach(id => $(id).addEventListener('input', updateCost));
updateCost();

const demand = [24,20,18,16,18,25,35,52,68,78,84,88,80,74,69,65,72,86,91,83,70,55,40,30];
function simulate() {
  let min = Math.max(1, Math.min(10, Number($('minInstances').value) || 1));
  let max = Math.max(min, Math.min(20, Number($('maxInstances').value) || 6));
  const threshold = Math.max(30, Math.min(95, Number($('threshold').value) || 70));
  let instances = min, scaleEvents = 0, total = 0, peak = min;
  const values = demand.map(cpu => {
    const required = Math.ceil(cpu / threshold * min);
    const next = Math.max(min, Math.min(max, required));
    if (next !== instances) scaleEvents++;
    instances = next; peak = Math.max(peak, instances); total += instances;
    return instances;
  });
  drawChart(demand, values, threshold);
  $('scaleSummary').innerHTML = `<div><strong>24</strong><span>hours simulated</span></div><div><strong>${peak}</strong><span>peak instances</span></div><div><strong>${scaleEvents}</strong><span>scale events</span></div><div><strong>${(total/24).toFixed(1)}</strong><span>average instances</span></div>`;
}
function drawChart(cpu, instances, threshold) {
  const canvas = $('scaleChart'), rect = canvas.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
  canvas.width = Math.max(300, rect.width) * dpr; canvas.height = 230 * dpr;
  const ctx = canvas.getContext('2d'); ctx.scale(dpr,dpr);
  const w = canvas.width/dpr, h = 230, left=34, right=12, top=12, bottom=28, plotW=w-left-right, plotH=h-top-bottom;
  ctx.clearRect(0,0,w,h); ctx.font='10px DM Sans'; ctx.fillStyle='#849087'; ctx.strokeStyle='#e7ece5'; ctx.lineWidth=1;
  [0,25,50,75,100].forEach(v=>{const y=top+plotH-(v/100)*plotH;ctx.beginPath();ctx.moveTo(left,y);ctx.lineTo(w-right,y);ctx.stroke();ctx.fillText(v+'%',2,y+3)});
  const x=i=>left+(i/(cpu.length-1))*plotW, y=v=>top+plotH-(v/100)*plotH;
  ctx.strokeStyle='#e5a06a';ctx.lineWidth=2.5;ctx.beginPath();cpu.forEach((v,i)=>i?ctx.lineTo(x(i),y(v)):ctx.moveTo(x(i),y(v)));ctx.stroke();
  ctx.strokeStyle='#568c70';ctx.lineWidth=2;ctx.beginPath();instances.forEach((v,i)=>{const yy=top+plotH-(v/20)*plotH;i?ctx.lineTo(x(i),yy):ctx.moveTo(x(i),yy)});ctx.stroke();
  ctx.fillStyle='#849087';[0,4,8,12,16,20,23].forEach(i=>ctx.fillText(String(i).padStart(2,'0')+':00',x(i)-12,h-8));
  const ty=y(threshold);ctx.setLineDash([4,4]);ctx.strokeStyle='#b7c4b8';ctx.beginPath();ctx.moveTo(left,ty);ctx.lineTo(w-right,ty);ctx.stroke();ctx.setLineDash([]);
}
$('simulateBtn').addEventListener('click', simulate);
simulate();
window.addEventListener('resize', simulate);
fetch('/health').then(r=>r.json()).then(d=>{$('apiStatus').textContent='API: '+d.status.toUpperCase()}).catch(()=>$('apiStatus').textContent='API: unavailable');
