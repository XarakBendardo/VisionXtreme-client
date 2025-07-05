import { SignInPage } from "@toolpad/core/SignInPage";

let sent = false;

const providers = [{ id: "google", name: "Google" }];

export default function LoginPage() {
    function handleLogin() {
        location.href = "http://localhost:8080/api/oauth/login";
    }

    return <SignInPage providers={providers} signIn={handleLogin} />;
}
