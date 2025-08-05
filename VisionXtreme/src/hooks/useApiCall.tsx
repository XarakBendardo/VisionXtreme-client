import { ApiError } from "../network/api";
import { showMessage } from "../store/reducerWrappers";
import { useAuth } from "./useAuth";

export function useApiCall() {
    const { logout } = useAuth();

    function callApi<Args extends any[], Return>(
        apiCall: (...args: Args) => Promise<Return>,
        args: Args,
        onSuccess?: (result: Return) => void,
        onApiError?: (error: ApiError) => void,
    ) {
        apiCall(...args)
            .then((response) => {
                if (onSuccess) {
                    onSuccess(response);
                }
            })
            .catch((error) => {
                if (error instanceof ApiError) {
                    if (error.status === 401) {
                        logout();
                    } else if (onApiError) {
                        onApiError(error);
                    } else {
                        console.error("API call error:", error);
                        showMessage("An error occurred while processing your request. Please try again.");
                    }
                } else {
                    console.error("Unexpected error:", error);
                    showMessage("An unexpected error occurred. Please try again.");
                }
            });
    }

    return callApi;
}
