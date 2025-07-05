export const API_BASE_URL = "http://localhost:8080/api";

interface fetchApiArgs {
    path: string;
    method: string;
    headers?: HeadersInit;
    body?: any;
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

export async function fetchApi({ path, method, headers, body, token }: fetchApiArgs) {
    const url = `${API_BASE_URL}${path}`;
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

export async function uploadFiles(path: string, files: File[], token: string | null = null): Promise<any> {
    const url = `${API_BASE_URL}${path}`;
    const formData = new FormData();
    files.forEach((file) => {
        console.log(file);
        formData.append("files", file);
    });

    const options: RequestInit = {
        method: "POST",
        body: formData,
    };

    if (token) {
        options.headers = {
            Authorization: `Bearer ${token}`,
        };
    }

    return fetch(url, options)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .catch((error) => {
            console.error("Upload error:", error);
            throw error;
        });
}
