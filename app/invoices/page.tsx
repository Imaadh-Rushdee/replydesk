"use client";
import { useState } from "react";

interface Item {
  description: string;
  quantity: number;
  price: number;
}

interface Invoice {
  invoiceNumber: string;
  businessName: string;
  clientName: string;
  clientEmail: string;
  items: Item[];
  total: number;
  dueDate: string;
  createdAt: string;
}

export default function InvoicesPage() {
  const [businessName, setBusinessName] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [items, setItems] = useState<Item[]>([
    { description: "", quantity: 1, price: 0 },
  ]);
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [loading, setLoading] = useState(false);

  function addItem() {
    setItems([...items, { description: "", quantity: 1, price: 0 }]);
  }

  function removeItem(index: number) {
    setItems(items.filter((_, i) => i !== index));
  }

  function updateItem(index: number, field: keyof Item, value: string | number) {
    const updated = [...items];
    updated[index] = { ...updated[index], [field]: value };
    setItems(updated);
  }

  const total = items.reduce((sum, item) => sum + item.quantity * item.price, 0);

  async function generateInvoice() {
    if (!clientName.trim() || !businessName.trim()) return;
    setLoading(true);

    try {
      const res = await fetch("/api/invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clientName, clientEmail, businessName, items, dueDate }),
      });
      const data = await res.json();
      if (data.error) alert("Error: " + data.error);
      else setInvoice(data);
    } catch {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  function printInvoice() {
    window.print();
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Invoice Creator</h1>
        <p className="text-gray-500 mt-1">Create and print professional invoices in seconds.</p>
      </div>

      {!invoice ? (
        <>
          {/* Business + Client */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 mb-4">
            <h2 className="text-sm font-medium text-gray-700 mb-3">Details</h2>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Your business name</label>
                <input
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="e.g. Nimal's Salon"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Client name</label>
                <input
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="e.g. John Perera"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Client email</label>
                <input
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="john@email.com"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Due date</label>
                <input
                  type="date"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Line Items */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 mb-4">
            <h2 className="text-sm font-medium text-gray-700 mb-3">Items</h2>
            <div className="space-y-3">
              {items.map((item, index) => (
                <div key={index} className="flex gap-2 items-center">
                  <input
                    className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Description"
                    value={item.description}
                    onChange={(e) => updateItem(index, "description", e.target.value)}
                  />
                  <input
                    type="number"
                    className="w-16 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Qty"
                    value={item.quantity}
                    onChange={(e) => updateItem(index, "quantity", Number(e.target.value))}
                  />
                  <input
                    type="number"
                    className="w-24 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Price"
                    value={item.price}
                    onChange={(e) => updateItem(index, "price", Number(e.target.value))}
                  />
                  {items.length > 1 && (
                    <button
                      onClick={() => removeItem(index)}
                      className="text-red-400 hover:text-red-600 text-sm px-2"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between mt-4">
              <button
                onClick={addItem}
                className="text-sm text-green-600 hover:text-green-700 font-medium"
              >
                + Add item
              </button>
              <div className="text-sm font-medium text-gray-900">
                Total: <span className="text-green-600">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <button
            onClick={generateInvoice}
            disabled={loading || !clientName.trim() || !businessName.trim()}
            className="w-full bg-green-600 text-white text-sm py-3 rounded-xl hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
          >
            {loading ? "Creating invoice..." : "Create invoice"}
          </button>
        </>
      ) : (
        /* Invoice Preview */
        <div className="bg-white rounded-xl border border-gray-200 p-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">{invoice.businessName}</h2>
              <p className="text-sm text-gray-400 mt-1">Invoice #{invoice.invoiceNumber}</p>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-400">Created: {invoice.createdAt}</div>
              <div className="text-xs text-gray-400 mt-1">Due: {invoice.dueDate || "On receipt"}</div>
            </div>
          </div>

          <div className="mb-6">
            <div className="text-xs text-gray-400 mb-1">Billed to</div>
            <div className="text-sm font-medium text-gray-800">{invoice.clientName}</div>
            <div className="text-sm text-gray-500">{invoice.clientEmail}</div>
          </div>

          <table className="w-full mb-6">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left text-xs text-gray-400 pb-2">Description</th>
                <th className="text-center text-xs text-gray-400 pb-2">Qty</th>
                <th className="text-right text-xs text-gray-400 pb-2">Price</th>
                <th className="text-right text-xs text-gray-400 pb-2">Total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, i) => (
                <tr key={i} className="border-b border-gray-50">
                  <td className="py-3 text-sm text-gray-800">{item.description}</td>
                  <td className="py-3 text-sm text-gray-600 text-center">{item.quantity}</td>
                  <td className="py-3 text-sm text-gray-600 text-right">${Number(item.price).toFixed(2)}</td>
                  <td className="py-3 text-sm text-gray-800 text-right font-medium">${(item.quantity * item.price).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-end mb-8">
            <div className="text-right">
              <div className="text-sm text-gray-500">Total amount due</div>
              <div className="text-2xl font-semibold text-green-600">${invoice.total.toFixed(2)}</div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={printInvoice}
              className="flex-1 bg-green-600 text-white text-sm py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Print / Save as PDF
            </button>
            <button
              onClick={() => setInvoice(null)}
              className="flex-1 border border-gray-200 text-gray-600 text-sm py-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Create another
            </button>
          </div>
        </div>
      )}
    </div>
  );
}