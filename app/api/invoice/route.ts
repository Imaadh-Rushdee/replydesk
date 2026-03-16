import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { clientName, clientEmail, businessName, items, dueDate } = await req.json();

    const total = items.reduce(
      (sum: number, item: any) => sum + item.quantity * item.price,
      0
    );

    const invoiceNumber = "INV-" + Date.now().toString().slice(-6);

    return NextResponse.json({
      invoiceNumber,
      businessName,
      clientName,
      clientEmail,
      items,
      total,
      dueDate,
      createdAt: new Date().toLocaleDateString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Something went wrong" },
      { status: 500 }
    );
  }
}