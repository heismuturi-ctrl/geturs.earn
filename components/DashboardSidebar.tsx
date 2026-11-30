
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: "⌂" },
  { name: "My Earnings", href: "/dashboard/earnings", icon: "◈" },
  { name: "Referrals", href: "/dashboard/referrals", icon: "♧" },
  { name: "Withdrawals", href: "/dashboard/withdrawals", icon: "⇧" },
  { name: "Transactions", href: "/dashboard/transactions", icon: "↔" },
  { name: "Profile", href: "/dashboard/profile", icon: "◎" },
  { name: "Settings", href: "/dashboard/settings", icon: "⚙" },
];

export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-full flex-col border-r border-gray-200 bg-white p-5">
      <div className="mb-10">
        <h1 className="text-2xl font-extrabold tracking-tight text-blue-600">
          GETURS<span className="text-gray-900">.EARN</span>
        </h1>
        <p className="mt-1 text-xs text-gray-500">
          Earn. Grow. Achieve.
        </p>
      </div>

      <nav className="flex-1 space-y-2">
        {navigation.map((item) => {
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                active
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 rounded-xl bg-gray-50 p-4">
        <p className="text-sm font-semibold text-gray-800">
          Need assistance?
        </p>
        <p className="mt-1 text-xs text-gray-500">
          Contact geturs.earn support.
        </p>
      </div>
    </aside>
  );
}
