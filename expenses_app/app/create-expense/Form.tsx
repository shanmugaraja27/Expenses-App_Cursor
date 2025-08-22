"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { EXPENSE_TYPES, CURRENCIES } from "@/lib/constants";
import { Paperclip, Calendar } from "lucide-react";

const schema = z.object({
  title: z.string().min(2, "Title is required"),
  description: z.string().min(2, "Description is required"),
  date: z.string().min(1, "Date is required"),
  expenseType: z.string().min(1, "Select a type"),
  amount: z.string().min(1, "Amount is required"),
  currency: z.string().min(1, "Select a currency"),
});

export type ExpenseFormValues = z.infer<typeof schema>;

export default function CreateExpenseForm() {
  const router = useRouter();
  const [submitted, setSubmitted] = React.useState(false);

  const form = useForm<ExpenseFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      description: "",
      date: "",
      expenseType: "",
      amount: "",
      currency: "USD",
    },
  });

  async function onSubmit(values: ExpenseFormValues) {
    const res = await fetch("/api/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...values,
        amount: parseFloat(values.amount) || 0,
      }),
    });
    if (res.ok) {
      setSubmitted(true);
      router.push("/dashboard");
      router.refresh();
    }
  }

  return (
    <div className="rounded-xl border border-[--color-border] bg-[--color-card] p-6 shadow-sm">
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-medium text-[--color-foreground]">Title</label>
            <input
              type="text"
              {...form.register("title")}
              className="w-full rounded-md border border-[--color-border] bg-[--color-panel] px-3 py-2 text-sm text-[--color-foreground] outline-none focus:ring-2 focus:ring-[--color-accent]"
              placeholder="e.g., Client dinner"
            />
            {form.formState.errors.title && (
              <p className="mt-1 text-xs text-rose-300">{form.formState.errors.title.message}</p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-medium text-[--color-foreground]">Description</label>
            <textarea
              rows={3}
              {...form.register("description")}
              className="w-full rounded-md border border-[--color-border] bg-[--color-panel] px-3 py-2 text-sm text-[--color-foreground] outline-none focus:ring-2 focus:ring-[--color-accent]"
              placeholder="Short details for this expense"
            />
            {form.formState.errors.description && (
              <p className="mt-1 text-xs text-rose-300">{form.formState.errors.description.message}</p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[--color-foreground]">Date</label>
            <div className="relative">
              <input
                type="date"
                {...form.register("date")}
                className="w-full rounded-md border border-[--color-border] bg-[--color-panel] px-3 pr-10 py-2 text-sm text-[--color-foreground] outline-none focus:ring-2 focus:ring-[--color-accent]"
              />
              <Calendar className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-4 text-white z-10" strokeWidth={2.5} />
            </div>
            {form.formState.errors.date && (
              <p className="mt-1 text-xs text-rose-300">{form.formState.errors.date.message}</p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[--color-foreground]">Expense Type</label>
            <select
              {...form.register("expenseType")}
              className="w-full rounded-md border border-[--color-border] bg-[--color-panel] px-3 py-2 text-sm text-[--color-foreground] outline-none focus:ring-2 focus:ring-[--color-accent]"
            >
              <option value="">Select type…</option>
              {EXPENSE_TYPES.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            {form.formState.errors.expenseType && (
              <p className="mt-1 text-xs text-rose-300">{form.formState.errors.expenseType.message}</p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[--color-foreground]">Amount</label>
            <input
              type="number"
              step="0.01"
              {...form.register("amount")}
              className="w-full rounded-md border border-[--color-border] bg-[--color-panel] px-3 py-2 text-sm text-[--color-foreground] outline-none focus:ring-2 focus:ring-[--color-accent]"
              placeholder="0.00"
            />
            {form.formState.errors.amount && (
              <p className="mt-1 text-xs text-rose-300">{form.formState.errors.amount.message}</p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[--color-foreground]">Currency</label>
            <select
              {...form.register("currency")}
              className="w-full rounded-md border border-[--color-border] bg-[--color-panel] px-3 py-2 text-sm text-[--color-foreground] outline-none focus:ring-2 focus:ring-[--color-accent]"
            >
              {CURRENCIES.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            {form.formState.errors.currency && (
              <p className="mt-1 text-xs text-rose-300">{form.formState.errors.currency.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[--color-foreground]">Receipts</label>
          <button type="button" className="inline-flex items-center gap-2 rounded-md border border-[--color-border] bg-[--color-panel] px-3 py-2 text-sm text-[--color-foreground]">
            <Paperclip className="size-4" />
            Attach receipt
          </button>
        </div>

        <div className="pt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg bg-zinc-400 px-5 py-2.5 text-sm font-semibold text-zinc-900 shadow-sm transition hover:bg-zinc-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[--color-card]"
          >
            Save
          </button>
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-lg bg-emerald-300 px-5 py-2.5 text-sm font-semibold text-emerald-950 shadow-lg transition hover:bg-emerald-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[--color-card] sm:w-auto"
          >
            Submit
          </button>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center rounded-lg bg-rose-400 px-5 py-2.5 text-sm font-semibold text-rose-950 shadow-sm transition hover:bg-rose-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[--color-card]"
          >
            Cancel
          </Link>
          {submitted && (
            <p className="sm:ml-3 text-sm text-emerald-200">Expense submitted successfully (mock).</p>
          )}
        </div>
      </form>
    </div>
  );
}
