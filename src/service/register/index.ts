import {RegisterInterface} from "@/src/types/register/register-interface";

interface PostRegisterProps{
    success: string,
    message: string,
    user: {
        id: string,
        name: string,
        email: string,
        role: string,
        createdAt: string
    }
}

export function buildPayloadRegister(data: RegisterInterface){
    return {
        name: data.name || "",
        email: data.email || "",
        password: data.password || ""
    }
}

export async function postRegister(payload: RegisterInterface): Promise<PostRegisterProps>{
    const response = await fetch(
        "/api/auth/register",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        }
    )

    if (!response.ok) {
        throw new Error("Failed to register user");
    }

    return response.json() as Promise<PostRegisterProps>;
}
