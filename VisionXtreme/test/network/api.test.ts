// test/fetchApi.simple.test.ts
import { fetchApi, ApiError, API_BASE_URL } from "../../src/network/api";

describe("fetchApi", () => {
    beforeEach(() => {
        global.fetch = jest.fn();
    });

    afterEach(() => {
        jest.resetAllMocks();
    });

    // API error
    it("throws ApiError when response from fetch() is not ok", async () => {
        const mockResponse = { ok: false, status: 500, json: jest.fn() } as unknown as Response;
        (global.fetch as jest.Mock).mockResolvedValue(mockResponse);

        await expect(fetchApi({ path: "/test", method: "GET" })).rejects.toThrow(ApiError);
    });

    // response
    it("returns valid response when the response is ok", async () => {
        const mockResponse = { ok: true, json: jest.fn() } as unknown as Response;
        (global.fetch as jest.Mock).mockResolvedValue(mockResponse);

        const result = await fetchApi({ path: "/test", method: "GET" });

        expect(result).toBe(mockResponse);
    });

    // request building
    const fetchParamsTestCases: { path: string; method: string; body?: object }[] = [
        { path: "/test/get", method: "GET" },
        { path: "/test/post", method: "POST" },
        { path: "/test/post", method: "POST", body: { str: "TEST_PARAM", num: 123 } },
        { path: "/test/put", method: "PUT" },
        { path: "/test/put", method: "PUT", body: { str: "TEST_PARAM", num: 123 } },
        { path: "/test/delete", method: "DELETE" },
    ];
    test.each(fetchParamsTestCases)(
        "builds the HTTP request with proper values for %o",
        async ({ path, method, body }) => {
            const mockResponse = { ok: true, json: jest.fn() } as unknown as Response;
            (global.fetch as jest.Mock).mockResolvedValue(mockResponse);
            await fetchApi({ path, method, body });

            expect(global.fetch).toHaveBeenCalledWith(`${API_BASE_URL}${path}`, {
                method,
                headers: expect.objectContaining({ "Content-Type": "application/json" }),
                ...(body ? { body: JSON.stringify(body) } : {}),
            });
        },
    );

    // adding token
    const fetchTokenTestCases: { path: string; method: string; token?: string | null }[] = [
        { path: "/test/get", method: "GET", token: "TEST_TOKENq1" },
        { path: "/test/put", method: "PUT", token: "TEST_TOKEN2" },
        { path: "/test/post", method: "POST", token: "TEST_TOKEN3" },
        { path: "/test/delete", method: "DELETE", token: "TEST_TOKEN4" },
    ];
    test.each(fetchTokenTestCases)("adds token if passed", async ({ path, method, token }) => {
        const mockResponse = { ok: true, json: jest.fn() } as unknown as Response;
        (global.fetch as jest.Mock).mockResolvedValue(mockResponse);
        await fetchApi({ path, method, token });

        expect(global.fetch).toHaveBeenCalledWith(`${API_BASE_URL}${path}`, {
            method,
            headers: expect.objectContaining({ Authorization: `Bearer ${token}` }),
        });
    });
});
