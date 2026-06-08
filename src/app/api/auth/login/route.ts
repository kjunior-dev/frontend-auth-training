import { NextResponse } from "next/server";

type LoginResponse = {
    accessToken?: string;
    access_token?: string;
    jwt?: string;
    token?: string;
    sessionToken?: string;
    session_token?: string;
    data?: {
        accessToken?: string;
        access_token?: string;
        jwt?: string;
        token?: string;
        sessionToken?: string;
        session_token?: string;
    };
};

function getAccessToken(data: LoginResponse) {
    return (
        data.accessToken ||
        data.access_token ||
        data.jwt ||
        data.token ||
        data.sessionToken ||
        data.session_token ||
        data.data?.accessToken ||
        data.data?.access_token ||
        data.data?.jwt ||
        data.data?.token ||
        data.data?.sessionToken ||
        data.data?.session_token
    );
}

function getAccessTokenFromSetCookie(setCookie: string | null) {
    if (!setCookie) return undefined;

    const match = setCookie.match(/(?:^|,\s*)access_token=([^;]+)/);

    return match?.[1];
}

export async function POST(request: Request) {
    const url = process.env.API_URL;
    const apiAccessToken = process.env.API_ACCESS_TOKEN;

    if (!url || !apiAccessToken) {
        return Response.json(
            {message: "API environment variables are not configured"},
            {status: 500},
        );
    }

    const payload = await request.json();

    const response = await fetch(
        `${url}/auth/login`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiAccessToken}`,
            },
            body: JSON.stringify(payload),
        }
    );

    const data = await response.json();
    const nextResponse = NextResponse.json(data, {status: response.status});
    const backendCookie = response.headers.get("set-cookie");
    const accessToken = response.ok
        ? getAccessToken(data) || getAccessTokenFromSetCookie(backendCookie)
        : undefined;

    if (accessToken) {
        nextResponse.cookies.set({
            name: "access_token",
            value: accessToken,
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            path: "/",
            maxAge: 60 * 60 * 24,
        });
    }

    nextResponse.cookies.delete("session_token");

    if (response.ok && !accessToken) {
        return NextResponse.json(
            {success: false, message: "Login succeeded but no access token was returned."},
            {status: 502},
        );
    }

    return nextResponse;
}
