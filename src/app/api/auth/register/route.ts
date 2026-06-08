export async function POST(request: Request) {
    const url = process.env.API_URL;
    const apiAccessToken = process.env.API_ACCESS_TOKEN;
    const registrationToken = process.env.REGISTRATION_TOKEN;

    if (!url || !apiAccessToken || !registrationToken) {
        return Response.json(
            {message: "API environment variables are not configured"},
            {status: 500},
        );
    }

    const payload = await request.json();

    const response = await fetch(
        `${url}/auth/register`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiAccessToken}`,
                "x-registration-token": registrationToken,
            },
            body: JSON.stringify(payload),
        }
    );

    const data = await response.json();

    return Response.json(data, {status: response.status});
}
