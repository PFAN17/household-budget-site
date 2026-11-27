// HomeLedger data: the Alvarez household, June–November 2026, USD.
// Every figure below is reconciled: each month's category spending sums to
// that month's total spending, and income minus spending equals saved.

export const HOUSEHOLD = {
  name: 'The Alvarez Family',
  members: 'Daniel, Maria, Sofia (9) and Leo (6)',
  home: 'Maple Court, Springfield',
  currency: 'USD',
};

export const MONTHS = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
export const MONTH_LABELS = {
  Jun: 'June 2026',
  Jul: 'July 2026',
  Aug: 'August 2026',
  Sep: 'September 2026',
  Oct: 'October 2026',
  Nov: 'November 2026',
};

// Category order is the order pages list them in.
export const CATEGORIES = [
  { id: 'housing', name: 'Housing', budget: 1850 },
  { id: 'groceries', name: 'Groceries', budget: 650 },
  { id: 'dining', name: 'Dining out', budget: 300 },
  { id: 'transport', name: 'Transport', budget: 400 },
  { id: 'utilities', name: 'Utilities', budget: 320 },
  { id: 'entertainment', name: 'Entertainment', budget: 200 },
  { id: 'health', name: 'Health', budget: 250 },
  { id: 'kids', name: 'Kids & school', budget: 350 },
  { id: 'clothing', name: 'Clothing', budget: 150 },
  { id: 'home', name: 'Home & garden', budget: 200 },
  { id: 'subscriptions', name: 'Subscriptions', budget: 100 },
  { id: 'personal', name: 'Personal', budget: 250 },
  { id: 'misc', name: 'Misc', budget: 150 },
];

// Spent per category, per month. Each row sums to that month's spending total.
export const MONTHLY_SPENT = {
  Jun: { housing: 1850, groceries: 690, dining: 240, transport: 360, utilities: 295, entertainment: 150, health: 210, kids: 340, clothing: 120, home: 180, subscriptions: 97, personal: 230, misc: 218 },
  Jul: { housing: 1850, groceries: 710, dining: 280, transport: 375, utilities: 320, entertainment: 180, health: 240, kids: 360, clothing: 140, home: 195, subscriptions: 97, personal: 245, misc: 128 },
  Aug: { housing: 1850, groceries: 680, dining: 230, transport: 350, utilities: 300, entertainment: 165, health: 200, kids: 330, clothing: 110, home: 170, subscriptions: 97, personal: 235, misc: 173 },
  Sep: { housing: 1850, groceries: 730, dining: 290, transport: 390, utilities: 315, entertainment: 210, health: 260, kids: 390, clothing: 160, home: 210, subscriptions: 97, personal: 255, misc: 73 },
  Oct: { housing: 1850, groceries: 700, dining: 250, transport: 370, utilities: 305, entertainment: 175, health: 225, kids: 350, clothing: 130, home: 185, subscriptions: 97, personal: 240, misc: 228 },
  Nov: { housing: 1850, groceries: 720, dining: 260, transport: 380, utilities: 310, entertainment: 195, health: 230, kids: 380, clothing: 146, home: 218, subscriptions: 97, personal: 263, misc: 165 },
};

// Income per month, broken down by source.
export const MONTHLY_INCOME = {
  Jun: { salaries: 5400, freelance: 1000, other: 300 },
  Jul: { salaries: 5400, freelance: 1050, other: 300 },
  Aug: { salaries: 5400, freelance: 1100, other: 300 },
  Sep: { salaries: 5400, freelance: 1020, other: 300 },
  Oct: { salaries: 5400, freelance: 1100, other: 300 },
  Nov: { salaries: 5400, freelance: 1150, other: 300 },
};

// November 2026 transactions. Per-category amounts sum exactly to MONTHLY_SPENT.Nov.
export const TRANSACTIONS_NOV = [
  { id: 't001', date: '2026-11-01', merchant: 'Maple Court Apartments', category: 'housing', amount: 1850.00, note: 'November rent' },
  { id: 't002', date: '2026-11-01', merchant: 'City Metro', category: 'transport', amount: 85.00, note: 'Monthly transit pass' },
  { id: 't003', date: '2026-11-02', merchant: 'Whole Foods Market', category: 'groceries', amount: 142.60, note: 'Weekly groceries' },
  { id: 't004', date: '2026-11-02', merchant: 'School Lunch Program', category: 'kids', amount: 96.00, note: 'November school lunches' },
  { id: 't005', date: '2026-11-02', merchant: 'Spotify', category: 'entertainment', amount: 11.99, note: 'Music subscription' },
  { id: 't006', date: '2026-11-03', merchant: 'Olive Garden', category: 'dining', amount: 68.40, note: 'Family dinner' },
  { id: 't007', date: '2026-11-03', merchant: 'FitLife Gym', category: 'health', amount: 39.00, note: 'Monthly membership' },
  { id: 't008', date: '2026-11-03', merchant: 'Netflix', category: 'subscriptions', amount: 15.49, note: 'Standard plan' },
  { id: 't009', date: '2026-11-04', merchant: 'Shell', category: 'transport', amount: 48.20, note: 'Fuel' },
  { id: 't010', date: '2026-11-05', merchant: 'CVS Pharmacy', category: 'health', amount: 42.80, note: 'Prescriptions' },
  { id: 't011', date: '2026-11-05', merchant: 'iCloud', category: 'subscriptions', amount: 9.99, note: 'Storage plan' },
  { id: 't012', date: '2026-11-06', merchant: 'City Electric', category: 'utilities', amount: 128.40, note: 'October usage bill' },
  { id: 't013', date: '2026-11-06', merchant: 'BrightPath Tutoring', category: 'kids', amount: 120.00, note: 'Math tutoring, Sofia' },
  { id: 't014', date: '2026-11-06', merchant: 'Shear Delight Salon', category: 'personal', amount: 68.00, note: 'Haircut, Maria' },
  { id: 't015', date: '2026-11-07', merchant: 'City Water', category: 'utilities', amount: 64.00, note: 'Water bill' },
  { id: 't016', date: '2026-11-07', merchant: 'AMC Theatres', category: 'entertainment', amount: 32.00, note: 'Family movie night' },
  { id: 't017', date: '2026-11-08', merchant: 'Chipotle', category: 'dining', amount: 24.50, note: 'Lunch' },
  { id: 't018', date: '2026-11-08', merchant: 'BrightNet Internet', category: 'utilities', amount: 79.00, note: 'Internet bill' },
  { id: 't019', date: '2026-11-08', merchant: 'Home Depot', category: 'home', amount: 86.40, note: 'Faucet repair parts' },
  { id: 't020', date: '2026-11-09', merchant: 'Costco', category: 'groceries', amount: 186.30, note: 'Bulk pantry and produce' },
  { id: 't021', date: '2026-11-09', merchant: 'Old Navy', category: 'clothing', amount: 58.90, note: 'Winter jackets for the kids' },
  { id: 't022', date: '2026-11-09', merchant: 'Amazon Prime', category: 'subscriptions', amount: 14.99, note: 'Prime membership' },
  { id: 't023', date: '2026-11-10', merchant: 'Shell', category: 'transport', amount: 48.10, note: 'Fuel' },
  { id: 't024', date: '2026-11-10', merchant: 'BrightSmile Dental', category: 'health', amount: 85.00, note: 'Check-up copay' },
  { id: 't025', date: '2026-11-10', merchant: 'Amazon', category: 'misc', amount: 58.20, note: 'Household odds and ends' },
  { id: 't026', date: '2026-11-11', merchant: 'NY Times', category: 'subscriptions', amount: 4.00, note: 'Digital subscription' },
  { id: 't027', date: '2026-11-12', merchant: 'City Gas', category: 'utilities', amount: 38.60, note: 'Gas bill' },
  { id: 't028', date: '2026-11-12', merchant: 'Office Depot', category: 'kids', amount: 58.40, note: 'School supplies' },
  { id: 't029', date: '2026-11-13', merchant: 'City Museum', category: 'entertainment', amount: 48.00, note: 'Family day tickets' },
  { id: 't030', date: '2026-11-13', merchant: 'QuickCuts Barber', category: 'personal', amount: 45.00, note: 'Haircut, Daniel and Leo' },
  { id: 't031', date: '2026-11-14', merchant: 'The Corner Bistro', category: 'dining', amount: 86.05, note: 'Date night dinner' },
  { id: 't032', date: '2026-11-14', merchant: 'Hulu', category: 'subscriptions', amount: 17.99, note: 'Streaming plan' },
  { id: 't033', date: '2026-11-15', merchant: 'Uber', category: 'transport', amount: 32.40, note: 'Ride to the airport' },
  { id: 't034', date: '2026-11-15', merchant: 'IKEA', category: 'home', amount: 74.25, note: 'Bookshelf for Leo' },
  { id: 't035', date: '2026-11-16', merchant: 'Trader Joe\u2019s', category: 'groceries', amount: 220.75, note: 'Weekly groceries, Thanksgiving prep' },
  { id: 't036', date: '2026-11-16', merchant: 'Target', category: 'clothing', amount: 41.25, note: 'Socks and basics' },
  { id: 't037', date: '2026-11-16', merchant: 'Post Office', category: 'misc', amount: 12.80, note: 'Parcel to grandma' },
  { id: 't038', date: '2026-11-17', merchant: 'Chevron', category: 'transport', amount: 47.30, note: 'Fuel' },
  { id: 't039', date: '2026-11-17', merchant: 'Audible', category: 'subscriptions', amount: 14.95, note: 'Audiobook credit' },
  { id: 't040', date: '2026-11-18', merchant: 'Walgreens', category: 'health', amount: 28.20, note: 'Vitamins and bandages' },
  { id: 't041', date: '2026-11-18', merchant: 'Gift Shop', category: 'personal', amount: 85.00, note: 'Birthday gift for Mia' },
  { id: 't042', date: '2026-11-19', merchant: 'Domino\u2019s Pizza', category: 'dining', amount: 42.30, note: 'Pizza night' },
  { id: 't043', date: '2026-11-19', merchant: 'Field Trip Fund', category: 'kids', amount: 45.60, note: 'Zoo trip, Sofia' },
  { id: 't044', date: '2026-11-20', merchant: 'Downtown Parking', category: 'transport', amount: 35.00, note: 'Downtown parking' },
  { id: 't045', date: '2026-11-20', merchant: 'Disney+', category: 'subscriptions', amount: 13.99, note: 'Streaming plan' },
  { id: 't046', date: '2026-11-21', merchant: 'ClearView Eye Care', category: 'health', amount: 35.00, note: 'Eye exam copay' },
  { id: 't047', date: '2026-11-21', merchant: 'Stationery Store', category: 'misc', amount: 24.00, note: 'Notebooks and pens' },
  { id: 't048', date: '2026-11-22', merchant: 'Uber', category: 'transport', amount: 37.00, note: 'Ride home from downtown' },
  { id: 't049', date: '2026-11-22', merchant: 'Shoe Barn', category: 'clothing', amount: 45.85, note: 'School shoes, Leo' },
  { id: 't050', date: '2026-11-23', merchant: 'Safeway', category: 'groceries', amount: 170.35, note: 'Weekly groceries' },
  { id: 't051', date: '2026-11-24', merchant: 'Starbucks', category: 'dining', amount: 18.75, note: 'Coffee and pastries' },
  { id: 't052', date: '2026-11-24', merchant: 'CloudDrive', category: 'subscriptions', amount: 5.60, note: 'Photo backup' },
  { id: 't053', date: '2026-11-24', merchant: 'Red Cross Donation', category: 'misc', amount: 50.00, note: 'Monthly donation' },
  { id: 't054', date: '2026-11-25', merchant: 'Chevron', category: 'transport', amount: 47.00, note: 'Fuel' },
  { id: 't055', date: '2026-11-25', merchant: 'Piano Lessons', category: 'kids', amount: 60.00, note: 'November lessons, Sofia' },
  { id: 't056', date: '2026-11-26', merchant: 'GreenThumb Garden', category: 'home', amount: 57.35, note: 'Fall garden supplies' },
  { id: 't057', date: '2026-11-26', merchant: 'Bowling Alley', category: 'entertainment', amount: 56.50, note: 'Family bowling night' },
  { id: 't058', date: '2026-11-27', merchant: 'Drugstore', category: 'personal', amount: 65.00, note: 'Personal care restock' },
  { id: 't059', date: '2026-11-27', merchant: 'Kindle Books', category: 'entertainment', amount: 12.99, note: 'E-book' },
  { id: 't060', date: '2026-11-28', merchant: 'Taco Bell', category: 'dining', amount: 20.00, note: 'Quick lunch' },
  { id: 't061', date: '2026-11-28', merchant: 'ATM Cash', category: 'misc', amount: 20.00, note: 'Cash withdrawal' },
  { id: 't062', date: '2026-11-29', merchant: 'Arcade', category: 'entertainment', amount: 33.52, note: 'Arcade tokens, Leo' },
];

// Notable transactions from earlier months, shown on the dashboard when that
// month is selected (the full table covers November only).
export const MONTHLY_HIGHLIGHTS = {
  Jun: [
    { date: '2026-06-03', merchant: 'Whole Foods Market', category: 'groceries', amount: 138.20, note: 'Weekly groceries' },
    { date: '2026-06-12', merchant: 'Shell', category: 'transport', amount: 46.80, note: 'Fuel' },
    { date: '2026-06-20', merchant: 'Summer Camp', category: 'kids', amount: 150.00, note: 'Camp deposit, Sofia' },
  ],
  Jul: [
    { date: '2026-07-05', merchant: 'Costco', category: 'groceries', amount: 172.40, note: 'Bulk pantry and produce' },
    { date: '2026-07-14', merchant: 'City Electric', category: 'utilities', amount: 121.60, note: 'June usage bill' },
    { date: '2026-07-22', merchant: 'Lake Beach', category: 'entertainment', amount: 64.00, note: 'Beach day parking and snacks' },
  ],
  Aug: [
    { date: '2026-08-08', merchant: 'Trader Joe\u2019s', category: 'groceries', amount: 165.90, note: 'Weekly groceries' },
    { date: '2026-08-15', merchant: 'Office Depot', category: 'kids', amount: 88.40, note: 'Back-to-school supplies' },
    { date: '2026-08-27', merchant: 'AutoCare Center', category: 'transport', amount: 142.00, note: 'Car service' },
  ],
  Sep: [
    { date: '2026-09-04', merchant: 'Whole Foods Market', category: 'groceries', amount: 151.30, note: 'Weekly groceries' },
    { date: '2026-09-11', merchant: 'BrightSmile Dental', category: 'health', amount: 85.00, note: 'Check-up copay' },
    { date: '2026-09-18', merchant: 'School Lunch Program', category: 'kids', amount: 96.00, note: 'September school lunches' },
  ],
  Oct: [
    { date: '2026-10-06', merchant: 'Costco', category: 'groceries', amount: 178.55, note: 'Bulk pantry and produce' },
    { date: '2026-10-13', merchant: 'Costume Shop', category: 'clothing', amount: 62.00, note: 'Halloween costumes' },
    { date: '2026-10-21', merchant: 'WarmHome Heating', category: 'home', amount: 96.00, note: 'Heating service' },
  ],
};

// Savings goals. "current" is what the family has set aside so far.
export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', current: 8400, target: 12000, note: 'Six months of essentials, for peace of mind.' },
  { id: 'vacation', name: 'Family vacation', current: 1850, target: 3000, note: 'A week at the lake next summer.' },
  { id: 'car', name: 'New car', current: 4200, target: 9000, note: 'Replace the 2012 sedan before next winter.' },
  { id: 'repairs', name: 'Home repairs', current: 650, target: 1500, note: 'Roof patch and gutter work in spring.' },
];

// Bills due in December 2026.
export const BILLS = [
  { id: 'b-rent', name: 'Rent — Maple Court', amount: 1850, due: '2026-12-01' },
  { id: 'b-electric', name: 'City Electric', amount: 132, due: '2026-12-05' },
  { id: 'b-internet', name: 'BrightNet Internet', amount: 79, due: '2026-12-08' },
  { id: 'b-water', name: 'City Water', amount: 64, due: '2026-12-12' },
  { id: 'b-phone', name: 'Mobile Phone', amount: 112, due: '2026-12-15' },
  { id: 'b-insurance', name: 'Home Insurance', amount: 210, due: '2026-12-18' },
];

// Plain-text insights for the Reports page; every number matches the data.
export const INSIGHTS = [
  'November spending was $5,214, up $109 (2.1%) from October\u2019s $5,105. Income was $6,850, so the household still saved $1,636.',
  'Home & garden rose the most versus October, up $33 to $218, after the faucet repair and the new bookshelf. Kids & school was next, up $30 to $380.',
  'Misc spending fell the most, down $63 to $165, after October\u2019s one-off $228. Groceries stayed the steadiest big category at $720.',
  'Housing is the largest slice at $1,850 — 35.5% of November spending — and it is exactly on budget. Groceries ran $70 over budget at $720 of $650.',
  'Over the last six months the household saved $10,081 in total, an average of $1,680 a month. The best month was August at $1,910 saved.',
  'The emergency fund stands at $8,400 of its $12,000 target. At November\u2019s saving pace of $1,636 a month, the remaining $3,600 takes just over two months.',
];
