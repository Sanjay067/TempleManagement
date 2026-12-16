import { Outlet } from "react-router";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";

export default function MemberLayout() {
  return (
    <div className="min-h-screen bg-surface">
      <Header />

      <main className="mx-auto max-w-md pb-24">
        <Outlet />
      </main>

      <BottomNav />
    </div>
  );
}
