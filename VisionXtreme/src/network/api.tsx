export const API_BASE_URL = 'http://localhost:8080/api';

export async function fetchApi(path: string, method: string, body?: any): Promise<any> {
    const url = `${API_BASE_URL}${path}`;
    const options: RequestInit = {
        method: method,
        headers: {
            'Content-Type': 'application/json',
        },
    };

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
            console.error('Fetch error:', error);
            throw error;
        });
}
