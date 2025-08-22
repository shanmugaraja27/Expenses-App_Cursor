"use client";

import * as React from "react";
import Link from "next/link";
import {
  ColumnDef,
  SortingState,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  flexRender,
} from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { useQueryStates, parseAsStringEnum, parseAsString } from "nuqs";
import type { Expense, ExpenseStatus } from "@/lib/data";

type SortKey = "date" | "amount";

const STATUS_OPTIONS: ("all" | ExpenseStatus)[] = [
  "all",
  "pending_submission",
  "saved",
  "submitted",
  "manager_approval_pending",
  "auditor_approval_pending",
  "rejected",
  "approved_for_disbursement",
];

function cn(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

function formatCurrency(amount: number) {
  try {
    return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(amount);
  } catch {
    return `$${amount.toFixed(2)}`;
  }
}

function StatusBadge({ status }: { status: ExpenseStatus }) {
  const color =
    status === "approved_for_disbursement"
      ? "bg-emerald-500/20 text-emerald-200 ring-emerald-500/40"
      : status === "rejected"
      ? "bg-rose-500/20 text-rose-200 ring-rose-500/40"
      : status === "manager_approval_pending"
      ? "bg-sky-500/20 text-sky-200 ring-sky-500/40"
      : status === "auditor_approval_pending"
      ? "bg-amber-500/20 text-amber-200 ring-amber-500/40"
      : "bg-zinc-500/20 text-zinc-200 ring-zinc-500/40";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ring-1 ring-inset",
        color
      )}
    >
      {status}
    </span>
  );
}

export function ExpensesDataTable({ data }: { data: Expense[] }) {
  const [query, setQuery] = useQueryStates({
    status: parseAsStringEnum(STATUS_OPTIONS).withDefault("all"),
    sort: parseAsString.withDefault("date:desc"),
  });

  const [sorting, setSorting] = React.useState<SortingState>(() => {
    const [key, dir] = query.sort.split(":") as [SortKey, "asc" | "desc"]; 
    return [{ id: key, desc: dir === "desc" }];
  });

  React.useEffect(() => {
    const [key, dir] = query.sort.split(":") as [SortKey, "asc" | "desc"]; 
    setSorting([{ id: key, desc: dir === "desc" }]);
  }, [query.sort]);

  const filteredData = React.useMemo(() => {
    if (!data) return [] as Expense[];
    if (query.status === "all") return data;
    return data.filter((e) => e.status === query.status);
  }, [data, query.status]);

  const columns = React.useMemo<ColumnDef<Expense>[]>(
    () => [
      {
        accessorKey: "title",
        header: () => <span className="text-left">Title / Description</span>,
        cell: ({ row }) => (
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-semibold text-[--color-foreground]">{row.original.title}</span>
            <span className="truncate text-xs text-[--color-muted-foreground]">{row.original.description}</span>
          </div>
        ),
      },
      {
        accessorKey: "date",
        id: "date",
        header: ({ column }) => (
          <button
            type="button"
            className="inline-flex items-center gap-1 text-left font-semibold text-black hover:opacity-90"
            onClick={() => toggleSort("date", column.getIsSorted() === "asc" ? "desc" : "asc")}
          >
            Date
            <ArrowUpDown className="size-3.5 opacity-80" />
          </button>
        ),
        cell: ({ getValue }) => (
            <span className="whitespace-nowrap text-[--color-foreground]">{new Date(getValue<string>()).toLocaleDateString()}</span>
        ),
        sortingFn: (a, b) => new Date(a.original.date).getTime() - new Date(b.original.date).getTime(),
      },
      {
        accessorKey: "amount",
        id: "amount",
        header: ({ column }) => (
          <button
            type="button"
            className="inline-flex items-center gap-1 text-left font-semibold text-black hover:opacity-90"
            onClick={() => toggleSort("amount", column.getIsSorted() === "asc" ? "desc" : "asc")}
          >
            Amount
            <ArrowUpDown className="size-3.5 opacity-80" />
          </button>
        ),
        cell: ({ getValue }) => (
          <span className="whitespace-nowrap text-[--color-foreground]">{formatCurrency(getValue<number>())}</span>
        ),
        sortingFn: (a, b) => a.original.amount - b.original.amount,
      },
      {
        accessorKey: "status",
        header: () => <span className="text-left">Status</span>,
        cell: ({ getValue }) => <StatusBadge status={getValue<ExpenseStatus>()} />,
      },
    ],
    [query.sort]
  );

  function toggleSort(key: SortKey, direction: "asc" | "desc") {
    const next = `${key}:${direction}`;
    setQuery({ sort: next }, { shallow: true });
  }

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { sorting },
    onSortingChange: (updater) => {
      const next = typeof updater === "function" ? updater(sorting) : updater;
      setSorting(next);
      const curr = next[0];
      if (curr) {
        setQuery({ sort: `${curr.id as SortKey}:${curr.desc ? "desc" : "asc"}` }, { shallow: true });
      }
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="w-full">
      <div className="flex flex-col gap-4 rounded-md border-2 border-black bg-[--color-panel] p-5 shadow-md sm:flex-row sm:items-center sm:justify-between sm:py-6">
        <div className="flex items-center gap-3">
          <label htmlFor="status" className="text-base font-bold text-zinc-100">Filter:</label>
          <select
            id="status"
            className="rounded-md border border-zinc-400 bg-zinc-200 px-3.5 py-2.5 text-sm text-zinc-900 shadow-sm outline-none transition focus:ring-2 focus:ring-zinc-500"
            value={query.status}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              setQuery({ status: e.target.value as (typeof STATUS_OPTIONS)[number] }, { shallow: true })
            }
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s === "all" ? "All Statuses" : s}
              </option>
            ))}
          </select>
        </div>
        <div className="text-xs font-semibold text-zinc-100">{filteredData.length} result(s)</div>
      </div>

      <div className="mt-6 overflow-hidden rounded-lg border border-[--color-border] shadow-lg">
        <table className="min-w-full divide-y divide-[--color-border]">
          <thead className="bg-yellow-300">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className={cn(
                      "px-4 py-3 text-left text-xs font-extrabold uppercase tracking-wider text-black",
                      header.id === "amount" || header.id === "date" ? "w-[140px]" : ""
                    )}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-[--color-border] bg-[--color-card]">
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="hover:bg-[--color-panel]">
                <td colSpan={row.getVisibleCells().length} className="p-0">
                  <Link
                    href={`/expenses/${row.original.id}`}
                    className="block px-4 py-3 text-sm hover:bg-[--color-panel] transition-colors"
                  >
                    <div className="grid grid-cols-4 gap-4 items-center">
                      <div className="flex min-w-0 flex-col">
                        <span className="truncate font-semibold text-[--color-foreground]">{row.original.title}</span>
                        <span className="truncate text-xs text-[--color-muted-foreground]">{row.original.description}</span>
                      </div>
                      <div className="text-[--color-foreground]">
                        {new Date(row.original.date).toLocaleDateString()}
                      </div>
                      <div className="text-[--color-foreground]">
                        {formatCurrency(row.original.amount)}
                      </div>
                      <div>
                        <StatusBadge status={row.original.status} />
                      </div>
                    </div>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


