type AuthCardProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
};

export function AuthCard({ eyebrow, title, description, children }: AuthCardProps) {
  return (
    <section className="w-full max-w-md rounded-[2rem] border border-white/70 bg-white/75 p-8 shadow-2xl shadow-slate-900/10 backdrop-blur">
      <p className="text-xs font-black uppercase tracking-[0.35em] text-amber-700">{eyebrow}</p>
      <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950">{title}</h1>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
      <div className="mt-8">{children}</div>
    </section>
  );
}
