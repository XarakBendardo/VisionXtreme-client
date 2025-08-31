import { fetchApi, uploadFiles } from "../api";
import {
    AnnotationStandardFormat,
    Base64EncodedDetectionModelTrainingResults,
    FileUploadInfo,
    ProjectStatusInfo,
    TrainingInfo,
} from "../../types";
import { putFilesInChunks } from "../../utils/projectUtils";

export async function getUserProjects(token: string | null): Promise<string[]> {
    const response = await fetchApi({
        path: "/project/get-all",
        method: "GET",
        token: token,
    });
    return await response.json();
}

async function registerProject(projectName: string, token: string | null): Promise<string> {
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

async function uploadImagesInChunks(projectName: string, chunks: File[][], token: string | null) {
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

export async function createProject(projectName: string, files: File[], token: string | null) {
    await registerProject(projectName, token);
    const fileUploadInfo = await getFileUploadInfo(token);
    const chunks = putFilesInChunks(files, fileUploadInfo.maxFileCount, fileUploadInfo.maxBodySize);
    await uploadImagesInChunks(projectName, chunks, token);
}

export async function updateAnnotations(
    projectName: string,
    annotations: Record<string, AnnotationStandardFormat[]>,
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

export async function updateProjectLabels(
    projectName: string,
    token: string | null,
    labelsUpdateInfo: {
        labelsMapping?: Record<string, string>;
        newLabels?: string[];
        deletedLabels?: string[];
    },
): Promise<string[]> {
    const response = await fetchApi({
        path: `/project/update-labels/${projectName}`,
        method: "PUT",
        token: token,
        body: {
            labelsMapping: labelsUpdateInfo.labelsMapping || {},
            newLabels: labelsUpdateInfo.newLabels || [],
            deletedLabels: labelsUpdateInfo.deletedLabels || [],
        },
    });
    return await response.json();
}

export async function getUserProjectImageNames(projectName: string, token: string | null): Promise<string[]> {
    const response = await fetchApi({
        path: `/project/get-image-name-list/${projectName}`,
        method: "GET",
        token: token,
    });
    return response.json();
}

export async function getImage(projectName: string, imageName: string, token: string | null): Promise<Blob> {
    const response = await fetchApi({
        path: `/project/get-image/${projectName}`,
        params: new URLSearchParams({
            imageName: imageName,
        }),
        method: "GET",
        token: token,
    });
    return await response.blob();
}

export async function getImageAnnotations(
    projectName: string,
    imageName: string,
    token: string | null,
): Promise<AnnotationStandardFormat[]> {
    const response = await fetchApi({
        path: `/project/get-image-annotations/${projectName}`,
        params: new URLSearchParams({
            imageName: imageName,
        }),
        method: "GET",
        token: token,
    });
    return await response.json();
}

export async function getProjectLabels(projectName: string, token: string | null): Promise<string[]> {
    const response = await fetchApi({
        path: `/project/get-project-labels/${projectName}`,
        method: "GET",
        token: token,
    });
    return await response.json();
}

export async function saveProject(
    projectName: string,
    token: string | null,
    labelsUpdateInfo?: {
        labelsMapping: Record<string, string>;
        newLabels: string[];
        deletedLabels: string[];
    },
    annotations?: Record<string, AnnotationStandardFormat[]>,
) {
    const response = await fetchApi({
        path: `/project/save/${projectName}`,
        method: "POST",
        token: token,
        body: {
            labelsUpdateInfo: labelsUpdateInfo ? labelsUpdateInfo : null,
            annotations: annotations ? annotations : null,
        },
    });
    return await response.json();
}

export async function runVLModel(projectName: string, token: string | null) {
    const response = await fetchApi({
        path: `/project/run-vl-model/${projectName}`,
        method: "POST",
        token: token,
    });
    return await response.json();
}

export async function getProjectStatusInfo(projectName: string, token: string | null): Promise<ProjectStatusInfo> {
    const response = await fetchApi({
        path: `/project/get-project-status-info/${projectName}`,
        method: "GET",
        token: token,
    });
    return await response.json();
}

export async function trainDetectionModel(projectName: string, trainingInfo: TrainingInfo, token: string | null) {
    const response = await fetchApi({
        path: `/project/train-detection-model/${projectName}`,
        method: "POST",
        token: token,
        body: trainingInfo,
    });
    return await response.json();
}

export async function getDetectionModelTrainingResults(
    projectName: string,
    token: string | null,
): Promise<Base64EncodedDetectionModelTrainingResults> {
    const response = await fetchApi({
        path: `/project/get-training-results/${projectName}`,
        method: "GET",
        token: token,
    });
    return await response.json();
}

export async function getDetectionModelTrainingResultsZip(projectName: string, token: string | null): Promise<Blob> {
    const response = await fetchApi({
        path: `/project/get-training-results-zip/${projectName}`,
        method: "GET",
        token: token,
    });
    return await response.blob();
}

export async function getAnnotationsZip(projectName: string, token: string | null): Promise<Blob> {
    const response = await fetchApi({
        path: `/project/get-annotations-zip/${projectName}`,
        method: "GET",
        token: token,
    });
    return await response.blob();
}

export async function deleteProject(projectName: string, token: string | null): Promise<string> {
    const response = await fetchApi({
        path: `/project/delete/${projectName}`,
        method: "DELETE",
        token: token,
    });
    return await response.json();
}
