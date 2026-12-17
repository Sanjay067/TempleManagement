import { Outlet } from "react-router";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";

export default function MemberLayout() {
  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <Header />

      <main className="mx-auto w-full max-w-md md:max-w-3xl lg:max-w-5xl pb-24 md:pb-10 flex-1">
        <Outlet />
      </main>

      <BottomNav />
    </div>
  );
}
