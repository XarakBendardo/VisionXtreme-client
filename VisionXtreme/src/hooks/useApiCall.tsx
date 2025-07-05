import { ApiError } from "../network/api";
import { useAuth } from "./useAuth";

export function useApiCall() {
    const { logout } = useAuth();

    function callApi<Args extends any[], Return>(
        apiCall: (...args: Args) => Promise<Return>,
        args: Args,
        onSuccess?: (result: Return) => void,
    ) {
        apiCall(...args)
            .then((response) => {
                if (onSuccess) {
                    onSuccess(response);
                }
            })
            .catch((error) => {
                if (error instanceof ApiError && error.status === 401) {
                    logout();
                    return;
                }
                console.error(`An unexpected error occurred: ${error}`);
            });
    }

    return callApi;
}
