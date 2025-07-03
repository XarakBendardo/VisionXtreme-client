import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { fetchApi } from "../network/api";

export default function LoginCallbackPage() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const sentRef = useRef(false);

    async function logUserIn(code: string) {
        const response = await fetchApi("/oauth/exchange-code", "POST", { code: code });
        const token = response.token;
        login(token);
        navigate("/project-selection");
    }

    useEffect(() => {
        const hash = window.location.hash;
        const codeMatch = hash.match(/code=([^&]*)/);
        const code = codeMatch ? codeMatch[1] : null;

        if (!code) {
            navigate("/login");
            return;
        }

        if (!sentRef.current) {
            sentRef.current = true;
            logUserIn(code);
        }
    }, []);

    return <></>;
}
