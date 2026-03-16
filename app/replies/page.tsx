"use client";
import { useState } from "react";

export default function RepliesPage() {
  const [message, setMessage] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [tone, setTone] = useState("friendly");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function generateReply() {
    if (!message.trim()) return;
    setLoading(true);
    setReply("");

    const res = await fetch("/api/reply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, businessName, businessType, tone }),
    });

    const data = await res.json();
    setReply(data.reply);
    setLoading(false);
  }

  function copyReply() {
    navigator.clipboard.writeText(reply);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">AI Reply Generator</h1>
        <p className="text-gray-500 mt-1">Paste a customer message and get an instant reply.</p>
      </div>

      {/* Business Context */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 mb-4">
        <h2 className="text-sm font-medium text-gray-700 mb-3">Your business</h2>
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Business name</label>
            <input
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="e.g. Nimal's Salon"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Business type</label>
            <input
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="e.g. hair salon"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
            />
          </div>
        </div>
        <div>
          <label className="text-xs text-gray-400 mb-1 block">Reply tone</label>
          <select
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            value={tone}
            onChange={(e) => setTone(e.target.value)}
          >
            <option value="friendly">Friendly</option>
            <option value="professional">Professional</option>
            <option value="formal">Formal</option>
            <option value="casual">Casual</option>
          </select>
        </div>
      </div>

      {/* Customer Message Input */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 mb-4">
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          Customer message
        </label>
        <textarea
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
          rows={4}
          placeholder="Paste the customer message here... e.g. Hi, how much is a haircut?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button
          onClick={generateReply}
          disabled={loading || !message.trim()}
          className="mt-3 bg-green-600 text-white text-sm px-5 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Generating..." : "Generate reply"}
        </button>
      </div>

      {/* AI Reply Output */}
      {reply && (
        <div className="bg-green-50 rounded-xl border border-green-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-medium text-green-800">AI generated reply</h2>
            <button
              onClick={copyReply}
              className="text-xs bg-white border border-green-200 text-green-700 px-3 py-1 rounded-lg hover:bg-green-50 transition-colors"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <p className="text-sm text-gray-800 leading-relaxed">{reply}</p>
        </div>
      )}
    </div>
  );
}