import { Outlet } from "react-router-dom";
import Navigation from "../components/Navigation";

export default function MainLayout() {
  return (
    <div className="gt-app-shell">
      <Navigation />
      <main className="gt-main-content">
        <Outlet />
      </main>
    </div>
  );
}