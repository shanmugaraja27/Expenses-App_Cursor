import Link from "next/link";
import { Suspense } from "react";
import { ExpensesDataTable } from "@/components/data-table/data-table";
import { getExpenses } from "@/lib/store";

export const metadata = {
  title: "Dashboard — Expenses",
};

async function getExpensesData() {
  return getExpenses();
}

export default async function DashboardPage() {
  const data = await getExpensesData();
  return (
    <section className="min-h-[calc(100svh-4rem)] w-full bg-background text-foreground grid place-items-center">
      <div className="mx-auto w-full max-w-7xl px-6 py-12 sm:px-8 lg:px-12">
        <div className="mb-10 flex items-center justify-between gap-6 rounded-xl border border-[--color-border] bg-[--color-panel] p-6 shadow-lg">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl bg-gradient-to-r from-emerald-200 to-emerald-100 bg-clip-text text-transparent">Expense Dashboard</h1>
            <p className="mt-3 text-sm text-[--color-muted-foreground]">Track submissions, approvals, and reimbursements at a glance.</p>
          </div>
          <Link
            href="/create-expense"
            className="inline-flex items-center rounded-lg bg-emerald-300 px-6 py-3 text-base font-semibold text-emerald-950 shadow-lg transition hover:bg-emerald-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[--color-card]"
          >
            Create New Expense
          </Link>
        </div>

        <div className="rounded-xl border border-[--color-border] bg-[--color-card] p-6 backdrop-blur supports-[backdrop-filter]:bg-[--color-card]">
          <Suspense fallback={<div className="p-6 text-sm text-[--color-muted-foreground]">Loading expenses…</div>}>
            <ExpensesDataTable data={data} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}


