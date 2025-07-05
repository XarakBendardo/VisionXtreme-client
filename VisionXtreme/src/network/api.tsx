export const API_BASE_URL = "http://localhost:8080/api";

interface fetchApiArgs {
    path: string;
    method: string;
    headers?: HeadersInit;
    body?: any;
    token?: string;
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

    return fetch(url, options).then((response) => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response;
    });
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
