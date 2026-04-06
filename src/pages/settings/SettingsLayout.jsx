import { NavLink, Outlet } from "react-router-dom";

export default function SettingsLayout() {
  return (
    <div className="flex min-h-screen">
      
      {/* Sidebar */}
      <aside className="w-64 border-r p-4">
        <nav className="flex flex-col gap-4">
          <NavLink to="/settings/account">Account</NavLink>
          <NavLink to="/settings/security">Security</NavLink>
          <NavLink to="/settings/preferences">Preferences</NavLink>
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>
      
    </div>
  );
}