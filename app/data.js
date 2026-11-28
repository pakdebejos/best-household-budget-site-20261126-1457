// The Hartono household's November 2026 budget. Every figure is real arithmetic:
// income 4,200 + 3,600 + 650 = 8,450; planned spending 5,460; actual spending 5,387
// (the 25 expense transactions below sum to exactly 5,387); savings transfer 1,200;
// money left over 8,450 - 5,387 - 1,200 = 1,863. Needs 4,647 (55.0%), wants 740 (8.8%).

export const household = {
  name: 'The Hartono Household',
  members: 'Maya & Daniel Hartono, and their two children',
  month: 'November 2026',
  currency: 'USD',
};

export const income = [
  { source: 'Maya — teaching salary', amount: 4200 },
  { source: 'Daniel — engineering salary', amount: 3600 },
  { source: 'Maya — freelance design', amount: 650 },
];

export const categories = [
  { name: 'Housing & rent', planned: 2100, actual: 2100, note: 'Rent, fixed each month' },
  { name: 'Groceries', planned: 950, actual: 912, note: 'Weekly shops at Market Street' },
  { name: 'Transport', planned: 480, actual: 503, note: 'Fuel, bus passes, train tickets' },
  { name: 'Utilities', planned: 260, actual: 247, note: 'Power, water and internet' },
  { name: 'Dining out', planned: 300, actual: 342, note: 'Restaurants and takeaway' },
  { name: 'Childcare & school', planned: 700, actual: 700, note: 'School fees and after-school club' },
  { name: 'Health & pharmacy', planned: 220, actual: 185, note: 'Check-ups and medicine' },
  { name: 'Entertainment', planned: 180, actual: 164, note: 'Cinema, streaming and games' },
  { name: 'Clothing', planned: 120, actual: 96, note: 'Winter coats for the children' },
  { name: 'Household & misc', planned: 150, actual: 138, note: 'Small household items' },
];

export const savingsTransfer = 1200;

export const goals = [
  { name: 'Emergency fund', target: 12000, saved: 7350, monthly: 1200, note: 'Six months of essential spending' },
  { name: 'Family holiday', target: 2400, saved: 1150, monthly: 150, note: 'A beach trip next summer' },
  { name: 'New family car', target: 8000, saved: 2300, monthly: 250, note: 'To replace the 2012 hatchback' },
];

export const months = [
  { month: 'Jun 2026', income: 8150, spending: 5420, saved: 1100 },
  { month: 'Jul 2026', income: 8300, spending: 5610, saved: 1200 },
  { month: 'Aug 2026', income: 8450, spending: 5845, saved: 1200 },
  { month: 'Sep 2026', income: 8450, spending: 5298, saved: 1200 },
  { month: 'Oct 2026', income: 8450, spending: 5512, saved: 1200 },
  { month: 'Nov 2026', income: 8450, spending: 5387, saved: 1200 },
];

export const transactions = [
  { date: '2026-11-01', desc: 'Rent — November', cat: 'Housing & rent', amount: 2100 },
  { date: '2026-11-01', desc: 'Transfer to emergency fund', cat: 'Savings', amount: 1200 },
  { date: '2026-11-02', desc: 'Electricity bill', cat: 'Utilities', amount: 96 },
  { date: '2026-11-03', desc: 'Weekly groceries — Market Street', cat: 'Groceries', amount: 214 },
  { date: '2026-11-05', desc: 'Fuel', cat: 'Transport', amount: 58 },
  { date: '2026-11-07', desc: 'School fees — term 2', cat: 'Childcare & school', amount: 350 },
  { date: '2026-11-09', desc: 'Weekly groceries — Market Street', cat: 'Groceries', amount: 186 },
  { date: '2026-11-11', desc: 'Internet bill', cat: 'Utilities', amount: 62 },
  { date: '2026-11-12', desc: 'Monthly bus passes', cat: 'Transport', amount: 45 },
  { date: '2026-11-13', desc: 'After-school club', cat: 'Childcare & school', amount: 350 },
  { date: '2026-11-14', desc: 'Dinner at Nonna’s', cat: 'Dining out', amount: 78 },
  { date: '2026-11-15', desc: 'Family dinner out', cat: 'Dining out', amount: 168 },
  { date: '2026-11-16', desc: 'Weekly groceries — Market Street', cat: 'Groceries', amount: 203 },
  { date: '2026-11-18', desc: 'Pharmacy', cat: 'Health & pharmacy', amount: 64 },
  { date: '2026-11-20', desc: 'Cinema — family film', cat: 'Entertainment', amount: 52 },
  { date: '2026-11-21', desc: 'Weekly groceries — Market Street', cat: 'Groceries', amount: 189 },
  { date: '2026-11-22', desc: 'Takeaway — Friday night', cat: 'Dining out', amount: 96 },
  { date: '2026-11-23', desc: 'Water bill', cat: 'Utilities', amount: 89 },
  { date: '2026-11-24', desc: 'Winter coats for the children', cat: 'Clothing', amount: 96 },
  { date: '2026-11-25', desc: 'Weekly groceries — corner shop', cat: 'Groceries', amount: 120 },
  { date: '2026-11-26', desc: 'Health check-up', cat: 'Health & pharmacy', amount: 121 },
  { date: '2026-11-26', desc: 'Board games for family night', cat: 'Entertainment', amount: 44 },
  { date: '2026-11-27', desc: 'Train tickets — grandparents’ visit', cat: 'Transport', amount: 400 },
  { date: '2026-11-28', desc: 'Household bits — hardware store', cat: 'Household & misc', amount: 138 },
  { date: '2026-11-29', desc: 'Streaming subscription', cat: 'Entertainment', amount: 68 },
];

export const money = (n) => '$' + n.toLocaleString('en-US');
export const pct = (n) => (Math.round(n * 1000) / 10).toFixed(1) + '%';
export const totalIncome = () => income.reduce((s, i) => s + i.amount, 0);
export const totalPlanned = () => categories.reduce((s, c) => s + c.planned, 0);
export const totalActual = () => categories.reduce((s, c) => s + c.actual, 0);
export const txTotal = () =>
  transactions.filter((t) => t.cat !== 'Savings').reduce((s, t) => s + t.amount, 0);
