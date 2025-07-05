import { fetchApi } from "../api";

export async function getAccessToken(code: string): Promise<string | null> {
    const response = await fetchApi({
        path: "/oauth/exchange-code",
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: { code: code },
    });
    return await response
        .json()
        .then((body) => body.token)
        .catch((error) => {
            console.error("Error fetching access token:", error);
            return null;
        });
}
