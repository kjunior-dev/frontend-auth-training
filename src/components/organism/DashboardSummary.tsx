import type { User } from "@/src/types/auth";

export async function DashboardSummary({
   data
}:{
    data: User
}) {
  return (
    <section className="w-full max-w-5xl rounded-[2rem] border border-white/60 bg-white/75 p-8 shadow-2xl shadow-slate-900/10 backdrop-blur">
      <p className="text-xs font-black uppercase tracking-[0.35em] text-amber-700">Dashboard</p>
      <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-950">Ola, {data.user?.name}</h1>
          <p className="mt-3 text-slate-600">Area privada preparada para ligar com a API de autenticacao.</p>
        </div>
        <p className="rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white">{data.user.email}</p>
      </div>
    </section>
  );
}
