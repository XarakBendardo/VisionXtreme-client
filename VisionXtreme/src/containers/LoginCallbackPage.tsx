import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { fetchApi } from '../network/api';

export default function LoginCallbackPage() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const sentRef = useRef(false);

    function fetchToken(code: string) {
        (async () => {
            console.log(code);
            const response = await fetchApi('/oauth/exchange-code', 'POST', { code: code });
            const token = response.token;
            login(token);
            navigate('/project');
        })();
    }

    useEffect(() => {
        const hash = window.location.hash;
        const codeMatch = hash.match(/code=([^&]*)/);
        const code = codeMatch ? codeMatch[1] : null;

        if (!code) {
            navigate('/login');
            return;
        }

        if (!sentRef.current) {
            sentRef.current = true;
            fetchToken(code);
        }
    }, []);

    return <></>;
}
