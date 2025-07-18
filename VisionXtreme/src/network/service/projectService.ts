import { fetchApi, uploadFiles } from "../api";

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

export async function getFileUploadInfo(token: string | null): Promise<FileUploadInfo> {
    const response = await fetchApi({
        path: "/project/file-upload-info",
        method: "GET",
        token: token,
    });
    return await response.json();
}

export async function uploadImageChunk(projectName: string, images: File[], chunkNumber: number, token: string | null) {
    const response = await uploadFiles({
        path: `/project/upload-images-chunk/${projectName}`,
        headers: {
            "Chunk-Number": chunkNumber.toString(),
        },
        files: images,
        token: token,
    });
    return await response.json();
}

export async function updateLabels(projectName: string, labels: Record<string, Label[]>, token: string | null) {
    const response = await fetchApi({
        path: `/project/update-labels/${projectName}`,
        method: "PUT",
        token: token,
        body: labels,
    });
    return await response.json();
}
