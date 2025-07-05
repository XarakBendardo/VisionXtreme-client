import { fetchApi } from "../api";

export async function getUserProjects(token: string | null): Promise<string[]> {
    const response = await fetchApi({
        path: "/project/get-all",
        method: "GET",
        token: token,
    });
    return await response.json();
}

export async function createProject(projectName: string, token: string | null): Promise<string> {
    const response = await fetchApi({
        path: "/project/create",
        method: "POST",
        token: token,
        body: { name: projectName },
    });
    return await response.json();
}
