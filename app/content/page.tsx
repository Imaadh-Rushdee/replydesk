"use client";
import { useState } from "react";

const platforms = ["Instagram", "Facebook", "TikTok", "Twitter/X"];
const postTypes = ["Promotion", "Product showcase", "Customer tip", "Behind the scenes", "Special offer"];

export default function ContentPage() {
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [platform, setPlatform] = useState("Instagram");
  const [postType, setPostType] = useState("Promotion");
  const [details, setDetails] = useState("");
  const [post, setPost] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function generatePost() {
    if (!details.trim()) return;
    setLoading(true);
    setPost("");

    try {
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ businessName, businessType, platform, postType, details }),
      });
      const data = await res.json();
      if (data.error) alert("Error: " + data.error);
      else setPost(data.post);
    } catch {
      alert("Something went wrong — check your terminal");
    } finally {
      setLoading(false);
    }
  }

  function copyPost() {
    navigator.clipboard.writeText(post);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Content Generator</h1>
        <p className="text-gray-500 mt-1">Generate social media posts for your business in seconds.</p>
      </div>

      {/* Business Info */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 mb-4">
        <h2 className="text-sm font-medium text-gray-700 mb-3">Your business</h2>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Business name</label>
            <input
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="e.g. Nimal's Bakery"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Business type</label>
            <input
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="e.g. bakery"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Post Settings */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 mb-4">
        <h2 className="text-sm font-medium text-gray-700 mb-3">Post settings</h2>
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Platform</label>
            <select
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
            >
              {platforms.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Post type</label>
            <select
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              value={postType}
              onChange={(e) => setPostType(e.target.value)}
            >
              {postTypes.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="text-xs text-gray-400 mb-1 block">What is this post about?</label>
          <textarea
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
            rows={3}
            placeholder="e.g. 20% off all cakes this weekend only"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />
        </div>
        <button
          onClick={generatePost}
          disabled={loading || !details.trim()}
          className="mt-3 bg-green-600 text-white text-sm px-5 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Generating..." : "Generate post"}
        </button>
      </div>

      {/* Output */}
      {post && (
        <div className="bg-green-50 rounded-xl border border-green-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-medium text-green-800">Your {platform} post</h2>
            <button
              onClick={copyPost}
              className="text-xs bg-white border border-green-200 text-green-700 px-3 py-1 rounded-lg hover:bg-green-50 transition-colors"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">{post}</p>
        </div>
      )}
    </div>
  );
}