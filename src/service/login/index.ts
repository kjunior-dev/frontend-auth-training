export interface buildLoginProps{
    email: string,
    password: string
}

interface PostRegisterProps{
    success: string,
    message: string,
    user: {
        id: string,
        name: string,
        email: string,
        role: string,
    }
}

export function buildLogin(data: buildLoginProps){
    return {
        email: data?.email,
        password: data?.password
    }
}
export async function postLogin(payload: buildLoginProps): Promise<PostRegisterProps>{
    const data = buildLogin(payload);

    const response = await fetch(
        "/api/auth/login",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data)
        }
    )

    return response.json() as Promise<PostRegisterProps>;
}