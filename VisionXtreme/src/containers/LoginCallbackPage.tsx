export default function LoginCallbackPage() {
    useEffect(() => {
        const hash = window.location.hash;
        const codeMatch = hash.match(/code=([^&]*)/);
        const code = codeMatch ? codeMatch[1] : null;

        if (code && !sent) {
            sent = true;
            fetch('http://localhost:8080/api/oauth/exchange-code', {
                method: 'POST',
                headers: {
                    'Content-Type': 'text/plain', // Important for raw string
                },
                body: code,
            })
                .then((response) => response.text()) // since your method returns a plain String
                .then((token) => {
                    console.log('Received token:', token);
                    login(token);
                    navigate('/project');
                })
                .catch((error) => {
                    console.error('Error:', error);
                });
        }
    }, []);
}
