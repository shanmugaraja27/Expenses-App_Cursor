import Link from "next/link";
import CreateExpenseForm from "./Form";

export const metadata = {
  title: "Create Expense",
};

export default function CreateExpensePage() {
  return (
    <section className="min-h-[calc(100svh-4rem)] w-full bg-background text-foreground grid place-items-center">
      <div className="mx-auto w-full max-w-4xl px-6 py-12 sm:px-8 lg:px-12">
        <div className="mb-8 flex items-center justify-between rounded-xl border border-[--color-border] bg-[--color-panel] p-6 shadow-lg">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl bg-gradient-to-r from-emerald-200 to-emerald-100 bg-clip-text text-transparent">Create New Expense</h1>
          <Link href="/dashboard" className="inline-flex items-center rounded-lg bg-rose-400 px-6 py-3 text-base font-semibold text-rose-950 shadow-lg transition hover:bg-rose-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[--color-card]">
            Back to Dashboard
          </Link>
        </div>
        <CreateExpenseForm />
      </div>
    </section>
  );
}



