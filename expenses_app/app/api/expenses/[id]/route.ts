import { NextResponse } from "next/server";
import { getExpenseById, updateExpense } from "@/lib/store";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const exp = getExpenseById(params.id);
  if (!exp) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ data: exp });
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const curr = getExpenseById(params.id);
  if (!curr) return NextResponse.json({ error: "Not found" }, { status: 404 });
  // Only allow editing when pending_submission or rejected
  const editable = curr.status === "pending_submission" || curr.status === "rejected";
  if (!editable) return NextResponse.json({ error: "Locked" }, { status: 423 });

  const patch = (await req.json()) as any;
  const updated = updateExpense(params.id, patch);
  if (!updated) return NextResponse.json({ error: "Update failed" }, { status: 400 });
  return NextResponse.json({ data: updated });
}
