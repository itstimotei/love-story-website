import { toast } from "sonner";
import { LayoutDashboard, FileText, Palette, LogOut, Menu } from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";

const links = [
  { to: "/admin", icon: LayoutDashboard, label: "Dashboard", end: true },
  { to: "/admin/invitations", icon: FileText, label: "Invitații" },
  { to: "/admin/templates", icon: Palette, label: "Template-uri" },
];

const AdminLayout = () => {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/auth", { replace: true });
    } catch {
      toast.error("Deconectarea nu a reușit.");
    }
  };

  return (
    <div className="min-h-dvh flex bg-background" onKeyDown={(event) => { if (event.key === "Escape") setSidebarOpen(false); }}>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-background/60 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        id="admin-sidebar"
        className={`fixed md:static z-40 h-dvh w-56 bg-card border-r border-border flex flex-col transition-transform md:translate-x-0 ${
          sidebarOpen ? "visible translate-x-0" : "invisible -translate-x-full md:visible"
        }`}
      >
        <div className="p-5 border-b border-border">
          <h1 className="font-bold text-base text-foreground tracking-wide">Wedding<span className="text-primary">Studio</span></h1>
          <button type="button" className="md:hidden mt-2 py-1 text-sm text-muted-foreground" onClick={() => setSidebarOpen(false)}>Închide meniul</button>
        </div>

        <nav aria-label="Administrare" className="flex-1 p-3 space-y-0.5">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? "bg-primary/15 text-primary font-medium"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`
              }
            >
              <link.icon size={16} />
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-border">
          <button
            onClick={handleSignOut}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-accent hover:text-foreground w-full transition-colors"
          >
            <LogOut size={16} />
            Deconectare
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col min-h-dvh">
        <header className="h-12 border-b border-border bg-card/50 backdrop-blur-sm flex items-center px-4 md:px-6">
          <button className="md:hidden mr-3 p-2" aria-label="Meniu administrare" aria-controls="admin-sidebar" aria-expanded={sidebarOpen} onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu size={18} className="text-muted-foreground" />
          </button>
          <div className="flex-1" />
        </header>

        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
