import Link from "next/link";
import { DashboardSummary } from "@/src/components/organism/DashboardSummary";
import { routes } from "@/src/lib/routes";
import {getCachedMyAccount} from "@/src/service/auth/session";
import {redirect} from "next/navigation";

export default async function DashboardPage() {
    const user = await getCachedMyAccount();

    if (!user) {
        redirect("/login");
    }

  return (
    <main className="min-h-screen px-6 py-10">
      <nav className="mx-auto mb-8 flex max-w-5xl justify-end">
        <Link href={routes.login} className="rounded-full border border-slate-300 bg-white/70 px-4 py-2 text-sm font-bold text-slate-900">
          Sair
        </Link>
      </nav>
      <div className="flex justify-center">
        <DashboardSummary data={user}/>
      </div>
    </main>
  );
}
