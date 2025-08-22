import fs from "node:fs";
import path from "node:path";
import { mockExpenses, type Expense } from "@/lib/data";

const DATA_DIR = path.join(process.cwd(), "var");
const DATA_FILE = path.join(DATA_DIR, "expenses.json");

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(mockExpenses, null, 2), "utf-8");
  }
}

function readAll(): Expense[] {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Expense[];
    return parsed;
  } catch {
    return [...mockExpenses];
  }
}

function writeAll(list: Expense[]) {
  ensureDataFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), "utf-8");
}

export type NewExpense = {
  title: string;
  description: string;
  date: string; // ISO
  amount: number;
};

export type UpdateExpense = Partial<NewExpense> & { status?: Expense["status"] };

export function getExpenses(): Expense[] {
  const list = readAll();
  return [...list].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getExpenseById(id: string): Expense | undefined {
  const list = readAll();
  return list.find((e) => e.id === id);
}

export function addExpense(input: NewExpense): Expense {
  const list = readAll();
  const created: Expense = {
    id: globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : `${Date.now()}`,
    title: input.title,
    description: input.description,
    date: input.date,
    amount: input.amount,
    status: "pending_submission",
  };
  const next = [created, ...list];
  writeAll(next);
  return created;
}

export function updateExpense(id: string, patch: UpdateExpense): Expense | undefined {
  const list = readAll();
  const idx = list.findIndex((e) => e.id === id);
  if (idx === -1) return undefined;
  const curr = list[idx];
  const nextItem: Expense = {
    ...curr,
    ...("title" in patch ? { title: patch.title as string } : {}),
    ...("description" in patch ? { description: patch.description as string } : {}),
    ...("date" in patch ? { date: patch.date as string } : {}),
    ...("amount" in patch ? { amount: patch.amount as number } : {}),
    ...("status" in patch ? { status: patch.status as Expense["status"] } : {}),
  };
  const next = [...list];
  next[idx] = nextItem;
  writeAll(next);
  return nextItem;
}
