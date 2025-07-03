export const API_BASE_URL = "http://localhost:8080/api";

export async function fetchApi(path: string, method: string, body?: any, token: string | null = null): Promise<any> {
    const url = `${API_BASE_URL}${path}`;
    const options: RequestInit = {
        method: method,
        headers: {
            "Content-Type": "application/json",
        },
    };

    if (token) {
        options.headers = {
            ...options.headers,
            Authorization: `Bearer ${token}`,
        };
    }

    if (body) {
        options.body = JSON.stringify(body);
    }

    return fetch(url, options)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .catch((error) => {
            console.error("Fetch error:", error);
            throw error;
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
