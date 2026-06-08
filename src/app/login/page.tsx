import { AuthCard } from "@/src/components/mulecules/AuthCard";
import { AuthForm } from "@/src/components/organism/AuthForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <AuthCard
        eyebrow="Login"
        title="Entrar na conta"
        description="Acede ao painel privado usando as credenciais da tua API de autenticacao."
      >
        <AuthForm mode="login" />
      </AuthCard>
    </main>
  );
}
