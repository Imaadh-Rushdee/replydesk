"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Dashboard", icon: "▦" },
  { href: "/replies", label: "Replies", icon: "💬" },
  { href: "/content", label: "Content", icon: "✏️" },
  { href: "/invoices", label: "Invoices", icon: "🧾" },
  { href: "/settings", label: "Settings", icon: "⚙️" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 bg-white border-r border-gray-200 flex flex-col py-6 px-4">
      <div className="mb-8 px-2">
        <span className="text-xl font-semibold text-gray-900">
          Reply<span className="text-green-600">Desk</span>
        </span>
        <p className="text-xs text-gray-400 mt-1">AI Business Assistant</p>
      </div>
      <nav className="flex flex-col gap-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
              pathname === link.href
                ? "bg-green-50 text-green-700 font-medium"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <span className="text-base">{link.icon}</span>
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto px-2">
        <div className="text-xs text-gray-400">Free plan · 0/50 replies</div>
      </div>
    </aside>
  );
}