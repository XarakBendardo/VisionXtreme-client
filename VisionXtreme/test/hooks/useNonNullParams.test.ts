import { renderHook } from "@testing-library/react";
import { useNavigate, useParams } from "react-router-dom";
import useNonNullParams from "../../src/hooks/useNonNullParams";

jest.mock("react-router-dom", () => ({
    useParams: jest.fn(),
    useNavigate: jest.fn(),
}));

describe("useNonNullParams", () => {
    const mockNavigate = jest.fn();
    (useNavigate as jest.Mock).mockReturnValue(mockNavigate);

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("returns projectName when useParams returns a string", () => {
        (useParams as jest.Mock).mockReturnValue({ projectName: "my-project" });

        const { result } = renderHook(() => useNonNullParams());

        expect(mockNavigate).not.toHaveBeenCalled();
        expect(result.current.projectName).toBe("my-project");
    });

    test("should navigate and throw error when useParams returns null", () => {
        (useParams as jest.Mock).mockReturnValue({ projectName: null });

        expect(() => renderHook(() => useNonNullParams())).toThrow();
        expect(mockNavigate).toHaveBeenCalledWith("/project-selection");
    });
});
