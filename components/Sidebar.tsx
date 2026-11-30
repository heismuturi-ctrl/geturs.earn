"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, Wallet, ListChecks, Users, ArrowDownToLine, History, Bell, UserRound, Settings, LifeBuoy, ShieldCheck, X, Menu, LogOut } from "lucide-react";

const memberLinks = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "My wallet", href: "/dashboard/wallet", icon: Wallet },
  { label: "Earn", href: "/dashboard/earn", icon: ListChecks },
  { label: "Withdrawals", href: "/dashboard/withdrawals", icon: ArrowDownToLine },
  { label: "Referrals", href: "/dashboard/referrals", icon: Users },
  { label: "Transaction history", href: "/dashboard/history", icon: History },
  { label: "Notifications", href: "/dashboard/notifications", icon: Bell },
];
const adminLinks = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Members", href: "/admin/members", icon: Users },
  { label: "Finances", href: "/admin/finances", icon: Wallet },
  { label: "Earning activities", href: "/admin/activities", icon: ListChecks },
  { label: "Withdrawals", href: "/admin/withdrawals", icon: ArrowDownToLine },
  { label: "Reports & audit", href: "/admin/reports", icon: History },
  { label: "Platform settings", href: "/admin/settings", icon: Settings },
];

export function Sidebar({ admin = false }: { admin?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const links = admin ? adminLinks : memberLinks;
  return (
    <>
      <button className="mobile-menu" onClick={() => setOpen(true)} aria-label="Open navigation"><Menu size={21}/></button>
      {open && <button className="sidebar-scrim" aria-label="Close navigation" onClick={() => setOpen(false)} />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand"><Link className="brand" href="/"><span className="brand-mark">G</span><span>GETURS<span className="brand-accent">.EARN</span></span></Link><button className="mobile-close" onClick={() => setOpen(false)} aria-label="Close navigation"><X size={19}/></button></div>
        <div className="workspace-label">{admin ? "ADMINISTRATION" : "MEMBER WORKSPACE"}</div>
        <nav className="side-links">{links.map(({label,href,icon:Icon}) => { const active = pathname === href; return <Link key={href} onClick={() => setOpen(false)} className={`side-link ${active ? "active" : ""}`} href={href}><Icon size={18}/><span>{label}</span></Link>; })}</nav>
        <div className="sidebar-bottom">
          <Link className="side-link" href={admin ? "/dashboard" : "/dashboard/profile"}><UserRound size={18}/><span>{admin ? "Member view" : "My profile"}</span></Link>
          <Link className="side-link" href="/support"><LifeBuoy size={18}/><span>Help centre</span></Link>
          {admin && <div className="admin-security"><ShieldCheck size={16}/> Protected admin area</div>}
          <Link className="side-link logout-link" href="/login"><LogOut size={18}/><span>Log out</span></Link>
        </div>
      </aside>
    </>
  );
}
