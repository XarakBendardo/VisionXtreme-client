import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function LoginCallbackPage() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const sentRef = useRef(false);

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
            fetch('http://localhost:8080/api/oauth/exchange-code', {
                method: 'POST',
                headers: {
                    'Content-Type': 'text/plain',
                },
                body: code,
            })
                .then((response) => response.text())
                .then((token) => {
                    login(token);
                    navigate('/project');
                })
                .catch((error) => {
                    console.error('Error:', error);
                });
        }
    }, []);

    return <></>;
}
