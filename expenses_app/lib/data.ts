export type ExpenseStatus = "pending_submission" | "saved" | "submitted" | "manager_approval_pending" | "auditor_approval_pending" | "rejected" | "approved_for_disbursement";

export interface Expense {
  id: string;
  title: string;
  description: string;
  date: string; // ISO date string
  amount: number; // in USD for demo
  status: ExpenseStatus;
}

export const mockExpenses: Expense[] = [
  {
    id: "exp-1001",
    title: "Client dinner",
    description: "Dinner with Acme Corp stakeholders during QBR",
    date: new Date().toISOString(),
    amount: 128.5,
    status: "pending_submission",
  },
  {
    id: "exp-1002",
    title: "Conference ticket",
    description: "JSConf EU 2025",
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    amount: 499,
    status: "approved_for_disbursement",
  },
  {
    id: "exp-1003",
    title: "Hotel stay",
    description: "2 nights during client onsite",
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    amount: 342.12,
    status: "manager_approval_pending",
  },
  {
    id: "exp-1004",
    title: "Taxi from airport",
    description: "SFO → Downtown",
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8).toISOString(),
    amount: 68.75,
    status: "rejected",
  },
  {
    id: "exp-1005",
    title: "Laptop charger",
    description: "Replacement USB‑C 100W",
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString(),
    amount: 79.99,
    status: "approved_for_disbursement",
  },
];



