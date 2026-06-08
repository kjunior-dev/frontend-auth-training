"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/src/components/atoms/Button";
import { InputField } from "@/src/components/atoms/InputField";
import { routes } from "@/src/lib/routes";
import type { AuthField, AuthMode } from "@/src/types/auth";
import {buildPayloadRegister, postRegister} from "@/src/service/register";
import {RegisterInterface} from "@/src/types/register/register-interface";
import {toast} from "sonner";
import {postLogin} from "@/src/service/login";

const fieldsByMode: Record<AuthMode, AuthField[]> = {
  login: [
    {
      label: "Email",
      name: "email",
      type: "email",
      placeholder: "teuemail@exemplo.com",
    },
    {
      label: "Password",
      name: "password",
      type: "password",
      placeholder: "A tua password",
    },
  ],

  register: [
    {
      label: "Nome",
      name: "name",
      type: "text",
      placeholder: "O teu nome",
    },
    {
      label: "Email",
      name: "email",
      type: "email",
      placeholder: "teuemail@exemplo.com",
    },
    {
      label: "Password",
      name: "password",
      type: "password",
      placeholder: "Cria uma password segura",
    },
  ],
};

type AuthFormProps = {
  mode: AuthMode;
};

const loginSchema = z.object({
  email: z.string().trim().email("Insere um email valido."),
  password: z.string().min(6, "A password deve ter pelo menos 6 caracteres."),
});

const registerSchema = loginSchema.extend({
  name: z.string().trim().min(2, "O nome deve ter pelo menos 2 caracteres."),
});

type AuthFormValues = {
  name?: string;
  email: string;
  password: string;
};

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const isLogin = mode === "login";
  const schema = isLogin ? loginSchema : registerSchema;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AuthFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: RegisterInterface) {

    if (!data) return

    if (!isLogin){
      try {
        const dataBuild = buildPayloadRegister(data);

        const response = await postRegister(dataBuild)


        if (response.success){
          toast.success('Utilizador registrado com Sucesso!')
          router.push(routes.login);
        }else{
          toast.error("Erro ao registrar utilizador!")
        }
      }catch(e) {
        console.error(e)
      }
    }else{
      try {
        const response = await postLogin(data)

        if (response.success){
          toast.success('Login feito com successo!')
          router.push(routes.dashboard);
          router.refresh();
        }else{
          toast.error("Erro ao fazer login!")
        }

      }catch(e) {
        console.error(e)
      }
    }


  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit(onSubmit)}>
      {fieldsByMode[mode].map((field) => (
        <InputField
          key={field.name}
          {...field}
          error={errors[field.name]?.message}
          registration={register(field.name)}
        />
      ))}

      <Button type="submit">
        {isSubmitting
          ? "A processar..."
          : isLogin
            ? "Entrar"
            : "Criar conta"}
      </Button>

      <p className="text-center text-sm text-slate-600">
        {isLogin ? "Ainda nao tens conta?" : "Ja tens conta?"} {" "}
        <Link
          href={isLogin ? routes.register : routes.login}
          className="font-bold text-slate-950 underline decoration-amber-400 decoration-2 underline-offset-4"
        >
          {isLogin ? "Registar" : "Fazer login"}
        </Link>
      </p>
    </form>
  );
}
