// Pages for the dashboard-first variant. All totals are computed from data.js,
// so the figures on every page agree with each other.
import { household, income, categories, goals, months, transactions, savingsTransfer, money, pct, totalIncome, totalPlanned, totalActual, txTotal } from './data.js';
import { donut, monthBars, ring } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const over = (c) => c.actual - c.planned;

function kpis() {
  const inc = totalIncome(), spent = totalActual(), left = inc - spent - savingsTransfer;
  return `<div class="kpis">
    <div class="kpi"><div class="lab">Income · Nov</div><div class="val">${money(inc)}</div><div class="sub">3 sources, see Categories</div></div>
    <div class="kpi"><div class="lab">Spent · Nov</div><div class="val">${money(spent)}</div><div class="sub">of ${money(totalPlanned())} planned</div></div>
    <div class="kpi good"><div class="lab">Saved · Nov</div><div class="val">${money(savingsTransfer)}</div><div class="sub">${pct(savingsTransfer / inc)} of income</div></div>
    <div class="kpi good"><div class="lab">Left over</div><div class="val">${money(left)}</div><div class="sub">unspent at 29 Nov</div></div>
  </div>`;
}

function alerts() {
  const overs = categories.filter((c) => over(c) > 0);
  if (!overs.length) return '';
  return `<div class="alert"><b>Over budget in ${overs.length} categories:</b> ` +
    overs.map((c) => `${esc(c.name)} +${money(over(c))}`).join('; ') +
    `. Dining out ran $42 over after two family meals out — the plan for December caps it at $300 again.</div>`;
}

export function dashboard() {
  const spent = totalActual();
  const top = [...categories].sort((a, b) => b.actual - a.actual).slice(0, 4);
  return `<h1>November 2026 at a glance</h1>
  <p class="lede">${esc(household.members)}. Income ${money(totalIncome())}, spending ${money(spent)}, savings ${money(savingsTransfer)} — and ${money(totalIncome() - spent - savingsTransfer)} still unspent with two days of the month left.</p>
  ${kpis()}
  ${alerts()}
  <div class="grid2">
    <div class="card"><h3>Where the money went</h3>${donut(categories, spent)}</div>
    <div class="card"><h3>Biggest categories</h3>
      ${top.map((c) => `<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;font-family:system-ui,sans-serif"><span>${esc(c.name)}</span><b>${money(c.actual)}</b></div><div class="bar"><i style="width:${(c.actual / spent * 100).toFixed(1)}%"></i></div></div>`).join('')}
      <p class="muted">Housing is ${pct(categories[0].actual / spent)} of all spending; groceries are next at ${pct(categories[1].actual / spent)}.</p>
      <p><a href="#/categories">See all ten categories &rarr;</a></p></div>
  </div>
  <div class="card" style="margin-top:18px"><h3>Spending and saving, June – November</h3>${monthBars(months)}</div>
  <div class="grid2" style="margin-top:18px">
    <div class="card"><h3>Emergency fund</h3>
      <div style="display:flex;gap:16px;align-items:center">${ring(goals[0].saved / goals[0].target)}
      <div><div class="big" style="font-size:22px;font-weight:700">${money(goals[0].saved)} of ${money(goals[0].target)}</div>
      <p class="muted">${money(goals[0].target - goals[0].saved)} to go — about 4 months at ${money(goals[0].monthly)} a month.</p></div></div>
      <p><a href="#/goals">All three savings goals &rarr;</a></p></div>
    <div class="card"><h3>Latest spending</h3>
      ${transactions.filter((t) => t.cat !== 'Savings').slice(-4).reverse().map((t) => `<div style="display:flex;justify-content:space-between;font-family:system-ui,sans-serif;padding:6px 0;border-bottom:1px solid #eee6d3"><span>${esc(t.desc)}</span><b>${money(t.amount)}</b></div>`).join('')}
      <p><a href="#/transactions">All 25 November transactions &rarr;</a></p></div>
  </div>`;
}

export function categoriesPage() {
  const spent = totalActual();
  const rows = categories.map((c) => {
    const d = over(c);
    return `<tr><td>${esc(c.name)}<div class="muted">${esc(c.note)}</div></td>
    <td class="num">${money(c.planned)}</td><td class="num">${money(c.actual)}</td>
    <td class="num ${d > 0 ? 'over' : 'under'}">${d > 0 ? '+' : ''}${money(d)}</td>
    <td class="num">${pct(c.actual / spent)}</td>
    <td><div class="bar"><i class="${d > 0 ? 'over' : ''}" style="width:${Math.min(100, c.actual / c.planned * 100).toFixed(1)}%"></i></div></td></tr>`;
  }).join('');
  const incRows = income.map((i) => `<tr><td>${esc(i.source)}</td><td class="num">${money(i.amount)}</td></tr>`).join('');
  return `<h1>Categories — November 2026</h1>
  <p class="lede">Ten spending categories against the plan the household set on 1 November. Planned ${money(totalPlanned())}, spent ${money(totalActual())} — ${money(totalPlanned() - totalActual())} under plan overall.</p>
  <table><thead><tr><th>Category</th><th class="num">Planned</th><th class="num">Actual</th><th class="num">Difference</th><th class="num">Share</th><th>Of plan</th></tr></thead><tbody>${rows}</tbody>
  <tfoot><tr><td><b>Total spending</b></td><td class="num"><b>${money(totalPlanned())}</b></td><td class="num"><b>${money(totalActual())}</b></td><td class="num under"><b>−${money(totalPlanned() - totalActual())}</b></td><td class="num"><b>100.0%</b></td><td></td></tr></tfoot></table>
  <h2>Income</h2>
  <table><thead><tr><th>Source</th><th class="num">Amount</th></tr></thead><tbody>${incRows}</tbody>
  <tfoot><tr><td><b>Total income</b></td><td class="num"><b>${money(totalIncome())}</b></td></tr></tfoot></table>
  <p class="muted">Transport ran $23 over plan (the grandparents' train tickets, $400) and dining out $42 over — both flagged on the dashboard. Every other category came in under plan.</p>`;
}

export function transactionsPage(filter = 'All') {
  const cats = ['All', ...new Set(transactions.map((t) => t.cat))];
  const rows = transactions.filter((t) => filter === 'All' || t.cat === filter);
  // Running balance, computed chronologically: balance after each transaction.
  const balAfter = [];
  let running = totalIncome();
  for (const t of transactions) { running -= t.amount; balAfter.push(running); }
  const body = [...transactions].map((t, i) => ({ t, bal: balAfter[i] })).reverse()
    .filter(({ t }) => filter === 'All' || t.cat === filter)
    .map(({ t, bal }) => `<tr><td>${t.date.slice(5)}</td><td>${esc(t.desc)}</td><td>${esc(t.cat)}</td><td class="num">${money(t.amount)}</td><td class="num">${money(bal)}</td></tr>`).join('');
  return `<h1>Transactions — November 2026</h1>
  <p class="lede">${transactions.length} transactions. Expense rows sum to ${money(txTotal())}, matching the Categories page exactly; the $1,200 savings transfer is shown separately. Balance starts at income ${money(totalIncome())} and falls as money goes out.</p>
  <p><label for="tx-filter" style="font-family:system-ui,sans-serif">Show category: </label>
  <select id="tx-filter">${cats.map((c) => `<option${c === filter ? ' selected' : ''}>${c}</option>`).join('')}</select>
  <span class="muted"> &nbsp;Showing ${rows.length} of ${transactions.length} rows.</span></p>
  <table><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th class="num">Balance left</th></tr></thead><tbody>${body}</tbody></table>
  <p class="muted">Balance after the last transaction: ${money(totalIncome() - txTotal() - savingsTransfer)} — the same $1,863 left over shown on the dashboard.</p>`;
}

export function goalsPage() {
  const cards = goals.map((g) => {
    const left = g.target - g.saved;
    const monthsToGo = Math.ceil(left / g.monthly);
    return `<div class="card goal"><div style="display:flex;gap:16px;align-items:center">${ring(g.saved / g.target)}
    <div><h3 style="margin:0">${esc(g.name)}</h3><div class="row"><span class="big">${money(g.saved)}</span><span class="muted">of ${money(g.target)}</span></div>
    <p class="muted" style="margin:4px 0">${esc(g.note)}. ${money(left)} to go — about ${monthsToGo} month${monthsToGo === 1 ? '' : 's'} at ${money(g.monthly)} a month.</p></div></div></div>`;
  }).join('');
  const totalSaved = goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = goals.reduce((s, g) => s + g.target, 0);
  return `<h1>Savings goals</h1>
  <p class="lede">Three goals, ${money(totalSaved)} saved of ${money(totalTarget)} combined (${pct(totalSaved / totalTarget)}). The emergency fund comes first — it is the only goal the monthly $1,200 transfer feeds.</p>
  ${cards}
  <p class="muted">Goals are funded in order: emergency fund until it reaches $12,000 (about 4 months), then the holiday, then the car. The $1,200 November transfer went to the emergency fund.</p>`;
}

export function plannerPage() {
  const inc = totalIncome();
  const needs = 4647, wants = 740, saved = savingsTransfer, unspent = inc - needs - wants - saved;
  const row = (label, target, actual) => `<tr><td>${label}</td><td class="num">${pct(target)}</td><td class="num">${money(target * inc)}</td><td class="num">${pct(actual)}</td><td class="num">${money(actual * inc)}</td><td class="num ${actual > target ? 'over' : 'under'}">${actual > target ? '+' : '−'}${money(Math.abs(actual - target) * inc)}</td></tr>`;
  return `<h1>The 50/30/20 plan, checked</h1>
  <p class="lede">The classic split — 50% needs, 30% wants, 20% savings — against what this household actually did in November on ${money(inc)} of income.</p>
  <table><thead><tr><th>Bucket</th><th class="num">Target %</th><th class="num">Target $</th><th class="num">Actual %</th><th class="num">Actual $</th><th class="num">Gap</th></tr></thead><tbody>
  ${row('Needs — housing, food, transport, bills, school, health', 0.5, needs / inc)}
  ${row('Wants — dining out, entertainment, clothing, misc', 0.3, wants / inc)}
  ${row('Savings — emergency fund transfer', 0.2, saved / inc)}
  </tbody></table>
  <div class="alert"><b>Needs ran 5.0 points over target</b> ($4,647 vs $4,225) because rent alone is 24.9% of income. Wants were only 8.8% — well under the 30% allowance — so the household still saved ${pct(saved / inc)} and left ${money(unspent)} unspent. The fix for December is not to cut wants further; it is to move the unspent ${money(unspent)} into savings on the 1st, before it can drift into wants.</div>
  <p class="muted">Needs here are housing $2,100, groceries $912, transport $503, utilities $247, childcare $700 and health $185. Wants are dining out $342, entertainment $164, clothing $96 and household &amp; misc $138.</p>`;
}

export function aboutPage() {
  return `<h1>About this budget</h1>
  <p class="lede">Hartono Home Budget is the Hartono household's own working budget for November 2026 — a family of four keeping track of one month's money in one place.</p>
  <h2>How the numbers are made</h2>
  <p>Income is Maya's teaching salary ($4,200), Daniel's engineering salary ($3,600) and Maya's freelance design work ($650). Spending is grouped into ten categories, each with a plan set on 1 November and the actual spend taken from the 25 transactions on the Transactions page — the two pages always agree, because both are computed from the same list. The savings transfer ($1,200) goes to the emergency fund on the 1st of the month, before any spending.</p>
  <h2>What each page does</h2>
  <p><b>Dashboard</b> — the month at a glance: income, spending, savings and what is left. <b>Categories</b> — every category against its plan. <b>Transactions</b> — each payment with a running balance. <b>Goals</b> — the three savings goals and how long each takes. <b>50/30/20</b> — the classic split checked against reality.</p>
  <h2>Method notes</h2>
  <p>Figures are in US dollars and cover 1–29 November 2026. Percentages are shares of the month's income or spending as labelled. Nothing on this site is sent anywhere: there is no account, no tracking and no network request — the whole budget lives in the files of this site.</p>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no page at this address. <a href="#/">Back to the dashboard</a>.</p>`;
}
