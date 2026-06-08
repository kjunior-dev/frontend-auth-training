import { AuthCard } from "@/src/components/mulecules/AuthCard";
import { AuthForm } from "@/src/components/organism/AuthForm";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <AuthCard
        eyebrow="Register"
        title="Criar nova conta"
        description="Regista um utilizador para testar o fluxo completo de autenticacao."
      >
        <AuthForm mode="register" />
      </AuthCard>
    </main>
  );
}
