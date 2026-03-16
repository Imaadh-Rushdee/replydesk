const stats = [
  { label: "Unanswered messages", value: "0", color: "bg-red-50 text-red-600" },
  { label: "Replies sent today", value: "0", color: "bg-green-50 text-green-600" },
  { label: "Posts due", value: "0", color: "bg-yellow-50 text-yellow-600" },
  { label: "Unpaid invoices", value: "0", color: "bg-blue-50 text-blue-600" },
];

const activity = [
  { action: "AI reply generated", detail: "How much is a haircut?", time: "2 min ago" },
  { action: "Invoice sent", detail: "Invoice #001 to John", time: "1 hr ago" },
  { action: "Post created", detail: "Instagram caption for Monday", time: "3 hr ago" },
];

export default function DashboardPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Good morning 👋</h1>
        <p className="text-gray-500 mt-1">Here's what needs your attention today.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-4 mb-8 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-5">
            <div className={`text-3xl font-semibold mb-1 ${stat.color.split(" ")[1]}`}>
              {stat.value}
            </div>
            <div className="text-sm text-gray-500">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-3">
          Quick actions
        </h2>
        <div className="flex gap-3 flex-wrap">
          <a href="/replies" className="bg-green-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            Generate a reply
          </a>
          <a href="/content" className="bg-white border border-gray-200 text-gray-700 text-sm px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            Create a post
          </a>
          <a href="/invoices" className="bg-white border border-gray-200 text-gray-700 text-sm px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            New invoice
          </a>
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-3">
          Recent activity
        </h2>
        <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
          {activity.map((item) => (
            <div key={item.detail} className="flex items-center justify-between px-5 py-4">
              <div>
                <div className="text-sm font-medium text-gray-800">{item.action}</div>
                <div className="text-xs text-gray-400 mt-0.5">{item.detail}</div>
              </div>
              <div className="text-xs text-gray-400">{item.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}