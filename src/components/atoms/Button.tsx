type ButtonProps = {
  children: React.ReactNode;
  type?: "button" | "submit";
  variant?: "primary" | "secondary";
};

export function Button({ children, type = "button", variant = "primary" }: ButtonProps) {
  const variantClass =
    variant === "primary"
      ? "bg-slate-950 text-white hover:-translate-y-0.5 hover:shadow-xl"
      : "border border-slate-300 bg-white/70 text-slate-900 hover:bg-white";

  return (
    <button
      type={type}
      className={`w-full rounded-2xl px-5 py-3 text-sm font-bold transition ${variantClass}`}
    >
      {children}
    </button>
  );
}
