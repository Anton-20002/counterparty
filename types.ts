
export enum CounterpartyStatus {
  ACTIVE = 'Active',
  PENDING = 'Pending',
  BLOCKED = 'Blocked',
  UNDER_REVIEW = 'Under Review'
}

export enum RiskLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CRITICAL = 'Critical'
}

export interface Counterparty {
  id: string;
  name: string;
  inn: string;
  kpp: string;
  type: 'Legal Entity' | 'Individual Entrepreneur';
  status: CounterpartyStatus;
  balance: number;
  lastActivity: string;
  riskLevel: RiskLevel;
  industry: string;
  manager: string;
  email: string;
  phone: string;
  address: string;
  financialScore: number; // 0-100
  tags: string[];
}

export interface DashboardStats {
  totalActive: number;
  totalBalance: number;
  pendingReviews: number;
  averageRiskScore: number;
}
