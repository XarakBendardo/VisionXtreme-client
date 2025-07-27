export const API_BASE_URL = "http://localhost:8080/api";

interface fetchApiArgs {
    path: string;
    method: string;
    headers?: HeadersInit;
    params?: URLSearchParams;
    body?: any;
    token?: string | null;
}

interface UploadFilesProps {
    path: string;
    headers?: HeadersInit;
    files: File[];
    token?: string | null;
}

export class ApiError extends Error {
    constructor(
        message: string,
        public status: number,
    ) {
        super(message);
    }
}

export async function fetchApi({ path, method, headers, params, body, token }: fetchApiArgs) {
    const paramsStr = params ? "?" + params.toString() : "";
    const url = `${API_BASE_URL}${path}${paramsStr}`;
    const options: RequestInit = {
        method: method,
    };

    if (headers) {
        options.headers = {
            ...headers,
        };
    } else {
        options.headers = {
            "Content-Type": "application/json",
        };
    }

    if (token) {
        options.headers = {
            ...options.headers,
            Authorization: `Bearer ${token}`,
        };
    }

    if (body) {
        options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);
    if (!response.ok) {
        throw new ApiError("HTTP error", response.status);
    }
    return response;
}

export async function uploadFiles({ path, headers, files, token }: UploadFilesProps): Promise<any> {
    const url = `${API_BASE_URL}${path}`;
    const formData = new FormData();
    files.forEach((file) => formData.append("images", file));

    const options: RequestInit = {
        method: "POST",
        body: formData,
    };

    if (token) {
        options.headers = {
            Authorization: `Bearer ${token}`,
        };
    }

    if (headers) {
        options.headers = {
            ...(options.headers ?? {}),
            ...headers,
        };
    }

    const response = await fetch(url, options);
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }
    return response;
}
