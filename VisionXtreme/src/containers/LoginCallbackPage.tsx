import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { getAccessToken } from "../network/service/userService";
import { showMessage } from "../store/reducerWrappers";

function extractCodeFromUrl() {
    const hash = window.location.hash;
    const codeMatch = hash.match(/code=([^&]*)/);
    return codeMatch ? codeMatch[1] : null;
}

export default function LoginCallbackPage() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const sentRef = useRef(false);

    useEffect(() => {
        const code = extractCodeFromUrl();
        if (!code) {
            navigate("/login");
            return;
        }

        if (!sentRef.current) {
            sentRef.current = true;
            getAccessToken(code).then((token) => {
                if (token) {
                    login(token);
                    navigate("/project-selection");
                } else {
                    showMessage("Failed to log in. Please try again.");
                    navigate("/login");
                }
            });
        }
    }, []);

    return <></>;
}
