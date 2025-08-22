import Link from "next/link";
import { notFound } from "next/navigation";
import { getExpenseById } from "@/lib/store";
import EditExpenseForm from "./Form";

export default function EditExpensePage({ params }: { params: { id: string } }) {
  const expense = getExpenseById(params.id);
  if (!expense) return notFound();

  return (
    <section className="min-h-[calc(100svh-4rem)] w-full bg-background text-foreground grid place-items-center">
      <div className="mx-auto w-full max-w-4xl px-6 py-10">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl bg-gradient-to-r from-emerald-200 to-emerald-100 bg-clip-text text-transparent">
              Edit Expense
            </h1>
            <p className="mt-2 text-lg text-[--color-muted-foreground]">
              Update expense details and submit for approval
            </p>
          </div>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center rounded-lg bg-rose-400 px-6 py-3 text-base font-semibold text-rose-950 shadow-lg transition hover:bg-rose-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[--color-card]"
          >
            Back to Dashboard
          </Link>
        </div>

        <EditExpenseForm expense={expense} />
      </div>
    </section>
  );
}

