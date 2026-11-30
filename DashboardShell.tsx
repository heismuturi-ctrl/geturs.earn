import { Sidebar } from "./Sidebar";
import { Search, CircleHelp } from "lucide-react";

export function DashboardShell({ children, admin = false }: { children: React.ReactNode; admin?: boolean }) {
  return <div className="app-shell"><Sidebar admin={admin}/><main className="app-main"><header className="topbar"><div className="topbar-context"><span>{admin ? "GETURS.EARN / ADMIN" : "GETURS.EARN / MEMBER"}</span><b>{admin ? "Administration" : "Member workspace"}</b></div><div className="topbar-actions"><button className="icon-button" aria-label="Search"><Search size={18}/></button><button className="icon-button" aria-label="Help"><CircleHelp size={18}/></button><div className="user-chip"><span className="avatar small-avatar">{admin ? "A" : "M"}</span><span>{admin ? "Administrator" : "Member"}</span></div></div></header><div className="page-content">{children}</div></main></div>;
}
