import { useEffect } from 'react';
import { SignInPage } from '@toolpad/core/SignInPage';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

let sent = false;

const providers = [{ id: 'google', name: 'Google' }];

export default function LoginPage() {
    function handleLogin() {
        console.log('handleLogin called');
        location.href = 'http://localhost:8080/api/oauth/login';
    }

    return <SignInPage providers={providers} signIn={handleLogin} />;
}
