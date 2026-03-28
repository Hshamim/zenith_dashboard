export interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: string;
  joined: string;
  amount: string;
  lastLogin: string; // ISO date
  usageScore: number; // 0-100
  supportTickets: number;
}

export interface HealthScore {
  score: number;
  level: 'healthy' | 'neutral' | 'at-risk' | 'critical';
  factors: {
    engagement: number;
    financial: number;
    usage: number;
  };
}

/**
 * The Sentinel Health Engine logic
 * Calculates a 0-100 score based on 3 pillars:
 * 1. Engagement (Recency of login) - 30%
 * 2. Usage (Product adoption metric) - 40%
 * 3. Support/Stability (Status & Tickets) - 30%
 */
export function calculateHealthScore(customer: Customer): HealthScore {
  // 1. Engagement Score (30%)
  const lastLoginDate = new Date(customer.lastLogin);
  const daysSinceLogin = Math.floor((new Date().getTime() - lastLoginDate.getTime()) / (1000 * 60 * 60 * 24));
  let engagement = Math.max(0, 100 - (daysSinceLogin * 5)); // Lose 5 points per day of inactivity
  
  // 2. Usage Score (40%)
  const usage = customer.usageScore;

  // 3. Financial/Stability (30%)
  let financial = 100;
  if (customer.status === 'Inactive') financial = 40;
  if (customer.status === 'Banned') financial = 0;
  if (customer.status === 'Pending') financial = 70;
  
  // Penalty for support tickets (proxy for frustration)
  financial = Math.max(0, financial - (customer.supportTickets * 10));

  const totalScore = Math.round((engagement * 0.3) + (usage * 0.4) + (financial * 0.3));

  let level: HealthScore['level'] = 'neutral';
  if (totalScore >= 80) level = 'healthy';
  else if (totalScore < 40) level = 'critical';
  else if (totalScore < 60) level = 'at-risk';

  return {
    score: totalScore,
    level,
    factors: {
      engagement,
      financial,
      usage
    }
  };
}
