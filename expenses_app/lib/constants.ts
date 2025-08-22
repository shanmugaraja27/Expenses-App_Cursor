export type ExpenseStatusKey =
  | "pending_submission"
  | "saved"
  | "submitted"
  | "manager_approval_pending"
  | "auditor_approval_pending"
  | "rejected"
  | "approved_for_disbursement";

export interface LookupItem {
  value: string;
  label: string;
}

export const EXPENSE_STATUS_MAP: Record<ExpenseStatusKey, LookupItem> = {
  pending_submission: { value: "pending_submission", label: "Pending submission" },
  saved: { value: "saved", label: "Saved" },
  submitted: { value: "submitted", label: "Submitted" },
  manager_approval_pending: { value: "manager_approval_pending", label: "Manager Approval Pending" },
  auditor_approval_pending: { value: "auditor_approval_pending", label: "Auditor Approval Pending" },
  rejected: { value: "rejected", label: "Rejected" },
  approved_for_disbursement: { value: "approved_for_disbursement", label: "Approved for Disbursement" },
} as const;

export type ExpenseTypeKey = "meals" | "accommodation" | "travel_airfare" | "miscellaneous";

export const EXPENSE_TYPE_MAP: Record<ExpenseTypeKey, LookupItem> = {
  meals: { value: "meals", label: "Meals" },
  accommodation: { value: "accommodation", label: "Accommodation" },
  travel_airfare: { value: "travel_airfare", label: "Travel/Airfare" },
  miscellaneous: { value: "miscellaneous", label: "Miscellaneous" },
} as const;

export type CurrencyCode = "USD" | "INR" | "EUR";

export const CURRENCY_MAP: Record<CurrencyCode, LookupItem> = {
  USD: { value: "USD", label: "USD" },
  INR: { value: "INR", label: "INR" },
  EUR: { value: "EUR", label: "EUR" },
} as const;

// Derived arrays for components that expect array options
export const EXPENSE_TYPES: ReadonlyArray<LookupItem> = Object.values(EXPENSE_TYPE_MAP);
export const CURRENCIES: ReadonlyArray<LookupItem> = Object.values(CURRENCY_MAP);
export const EXPENSE_STATUSES: ReadonlyArray<LookupItem> = Object.values(EXPENSE_STATUS_MAP);
