import { NextResponse } from "next/server";
import { getExpenses, addExpense } from "@/lib/store";

export async function GET() {
  const expenses = getExpenses();
  return NextResponse.json({ data: expenses });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const newExpense = addExpense(body);
    return NextResponse.json({ data: newExpense }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

