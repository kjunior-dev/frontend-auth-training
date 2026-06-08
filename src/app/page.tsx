import Link from "next/link";
import { routes } from "@/src/lib/routes";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <section className="max-w-3xl rounded-[2.5rem] border border-white/70 bg-white/75 p-10 text-center shadow-2xl shadow-slate-900/10 backdrop-blur">
        <p className="text-xs font-black uppercase tracking-[0.35em] text-amber-700">Auth Training</p>
        <h1 className="mt-5 text-5xl font-black tracking-tight text-slate-950">Frontend para treino de autenticacao</h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-600">
          Base inicial com paginas de login, registo e dashboard, preparada para ligar ao backend.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href={routes.login} className="rounded-2xl bg-slate-950 px-6 py-3 text-sm font-bold text-white">
            Login
          </Link>
          <Link href={routes.register} className="rounded-2xl border border-slate-300 bg-white/70 px-6 py-3 text-sm font-bold text-slate-950">
            Register
          </Link>
        </div>
      </section>
    </main>
  );
}
