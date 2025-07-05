import { fetchApi } from "../api";

export async function getUserProjects(token: string | null): Promise<string[]> {
    const response = await fetchApi({ path: "/user/projects", method: "GET", token: token });
    return await response.json().catch((error) => {
        console.error("Error fetching user projects:", error);
        return [];
    });
}
