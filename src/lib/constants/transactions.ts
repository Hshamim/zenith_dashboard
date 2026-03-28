export const transactions = [
  { id: '1', customer: 'Alex Rivera', amount: 1299.00, status: 'Completed', date: '2026-03-12', email: 'alex@example.com' },
  { id: '2', customer: 'Sarah Johnson', amount: 450.00, status: 'Pending', date: '2026-03-12', email: 'sarah.j@example.com' },
  { id: '3', customer: 'Marcus Chen', amount: 2800.00, status: 'Completed', date: '2026-03-11', email: 'm.chen@example.com' },
  { id: '4', customer: 'Elena Rodriguez', amount: 725.00, status: 'Processing', date: '2026-03-11', email: 'elena.r@example.com' },
  { id: '5', customer: 'David Kim', amount: 150.00, status: 'Completed', date: '2026-03-10', email: 'david.k@example.com' },
  { id: '6', customer: 'Michael Chang', amount: 3400.00, status: 'Processing', date: '2026-03-09', email: 'm.chang@example.com' },
  { id: '7', customer: 'Jessica Smith', amount: 850.00, status: 'Completed', date: '2026-03-09', email: 'jess.smith@example.com' },
];

export type Transaction = typeof transactions[0];
