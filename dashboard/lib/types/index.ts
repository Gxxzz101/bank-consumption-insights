export type BankCard = {
  id: string;
  balance: number;
  holder: string;
  validThru: string;
  number: string;
  variant: "primary" | "secondary";
};

export type Transaction = {
  id: string;
  title: string;
  date: string;
  amount: number;
  iconColor: string;
};

export type TransferContact = {
  id: string;
  name: string;
  role: string;
  avatar: string;
};

export type WeeklyActivityPoint = {
  day: string;
  deposit: number;
  withdraw: number;
};

export type ExpenseCategory = {
  name: string;
  value: number;
  color: string;
};

export type BalanceHistoryPoint = {
  month: string;
  balance: number;
};

export type OverviewData = {
  cards: BankCard[];
  transactions: Transaction[];
  weeklyActivity: WeeklyActivityPoint[];
  expenseStats: ExpenseCategory[];
  transferContacts: TransferContact[];
  balanceHistory: BalanceHistoryPoint[];
};

export type SegmentStat = {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
};

export type SegmentRow = {
  id: string;
  name: string;
  customers: number;
  avgBalance: string;
  growth: string;
  risk: "Low" | "Medium" | "High";
};

export type RfmClusterId = "champions" | "loyal" | "at-risk";

export type RfmPoint = {
  id: string;
  recency: number;
  frequency: number;
  monetary: number;
  cluster: RfmClusterId;
};

export type RfmClusterSummary = {
  id: RfmClusterId;
  name: string;
  tag: string;
  color: string;
  count: number;
  avgRecency: number;
  avgFrequency: number;
  avgMonetary: number;
};

export type RfmKMeansData = {
  points: RfmPoint[];
  clusters: RfmClusterSummary[];
  k: number;
};

export type SegmentationData = {
  stats: SegmentStat[];
  segments: SegmentRow[];
  distribution: { name: string; value: number; color: string }[];
  rfm: RfmKMeansData;
};

export type PropensityScore = {
  id: string;
  customer: string;
  product: string;
  score: number;
  trend: "up" | "down" | "stable";
  priority: "High" | "Medium" | "Low";
};

export type PropensityData = {
  summary: SegmentStat[];
  scores: PropensityScore[];
  modelAccuracy: number;
  recommendations: { title: string; description: string; impact: string }[];
};

export type NboOffer = {
  id: string;
  customer: string;
  product: string;
  propensity: number;
  expectedValue: string;
  channel: string;
  status: "Pending" | "Active" | "Completed";
};

export type NboData = {
  stats: SegmentStat[];
  offers: NboOffer[];
  topProducts: { name: string; count: number }[];
};

export type Customer = {
  id: string;
  name: string;
  code: string;
  tier: string;
  segment: string;
  balance: string;
  avatar: string;
  isVip?: boolean;
  email?: string;
  phone?: string;
  location?: string;
  joinDate?: string;
  lifetimeValue?: string;
  riskScore?: string;
  insights?: string[];
  recentActivity?: { label: string; date: string; amount: string }[];
};

export type CustomersData = {
  customers: Customer[];
};

export type ActionItem = {
  id: string;
  title: string;
  customer: string;
  type: string;
  priority: "High" | "Medium" | "Low";
  status: "Open" | "In Progress" | "Completed";
  dueDate: string;
  assignee: string;
};

export type ActionsData = {
  stats: SegmentStat[];
  actions: ActionItem[];
};
