import { fetchApi, uploadFiles } from "../api";
import { Annotation, FileUploadInfo } from "../../types";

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

export async function uploadImagesInChunks(projectName: string, chunks: File[][], token: string | null) {
    for (let chunkNum = 0; chunkNum < chunks.length; ++chunkNum) {
        await uploadFiles({
            path: `/project/upload-images-chunk/${projectName}`,
            headers: {
                "Chunk-Number": chunkNum.toString(),
            },
            files: chunks[chunkNum],
            token: token,
        });
    }
}

export async function updateAnnotations(
    projectName: string,
    annotations: Record<string, Annotation[]>,
    token: string | null,
) {
    const response = await fetchApi({
        path: `/project/update-annotations/${projectName}`,
        method: "PUT",
        token: token,
        body: annotations,
    });
    return await response.json();
}

export async function updateProjectLabels(projectName: string, labels: string[], token: string | null) {
    const response = await fetchApi({
        path: `/project/update-labels/${projectName}`,
        method: "PUT",
        token: token,
        body: labels,
    });
    return await response.json();
}
