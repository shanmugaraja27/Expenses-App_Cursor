import Link from "next/link";
import { notFound } from "next/navigation";
import { getExpenseById } from "@/lib/store";

export default function ExpenseDetailPage({ params }: { params: { id: string } }) {
  const exp = getExpenseById(params.id);
  if (!exp) return notFound();

  const editable = exp.status === "pending_submission" || exp.status === "rejected";

  return (
    <section className="min-h-[calc(100svh-4rem)] w-full bg-background text-foreground grid place-items-center">
      <div className="mx-auto w-full max-w-3xl px-6 py-10">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Expense Details</h1>
          <Link 
            href="/dashboard" 
            className="inline-flex items-center justify-center rounded-lg bg-rose-400 px-5 py-2.5 text-sm font-semibold text-rose-950 shadow-sm transition hover:bg-rose-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[--color-card]"
          >
            Back to Dashboard
          </Link>
        </div>

        <div className="rounded-xl border border-[--color-border] bg-[--color-card] p-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <div className="text-xs text-[--color-muted-foreground]">Title</div>
              <div className="font-medium">{exp.title}</div>
            </div>
            <div>
              <div className="text-xs text-[--color-muted-foreground]">Date</div>
              <div className="font-medium">{new Date(exp.date).toLocaleDateString()}</div>
            </div>
            <div>
              <div className="text-xs text-[--color-muted-foreground]">Amount</div>
              <div className="font-medium">${exp.amount.toFixed(2)}</div>
            </div>
            <div>
              <div className="text-xs text-[--color-muted-foreground]">Status</div>
              <div className="font-medium">{exp.status}</div>
            </div>
          </div>

          <div>
            <div className="text-xs text-[--color-muted-foreground]">Description</div>
            <div className="font-medium">{exp.description}</div>
          </div>

          <div className="pt-2 flex gap-3">
            {editable ? (
              <Link
                href={`/expenses/${exp.id}/edit`}
                className="inline-flex items-center justify-center rounded-lg bg-emerald-300 px-5 py-2.5 text-sm font-semibold text-emerald-950 shadow-sm transition hover:bg-emerald-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[--color-card]"
              >
                Edit Expense
              </Link>
            ) : (
              <button
                disabled
                className="inline-flex items-center justify-center rounded-lg bg-zinc-400 px-5 py-2.5 text-sm font-semibold text-zinc-600 shadow-sm cursor-not-allowed opacity-50"
              >
                Edit Expense
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

