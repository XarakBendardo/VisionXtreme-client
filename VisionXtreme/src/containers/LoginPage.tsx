import { useEffect } from "react";
import { SignInPage } from "@toolpad/core/SignInPage";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

let sent = false;

const providers = [{ id: "google", name: "Google" }];

export default function LoginPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const hash = window.location.hash;
    const codeMatch = hash.match(/code=([^&]*)/);
    const code = codeMatch ? codeMatch[1] : null;

    if (code && !sent) {
      sent = true;
      console.log(code);
      fetch("http://localhost:8080/api/oauth/exchange-code", {
        method: "POST",
        headers: {
          "Content-Type": "text/plain", // Important for raw string
        },
        body: code,
      })
        .then((response) => response.text()) // since your method returns a plain String
        .then((token) => {
          console.log("Received token:", token);
          console.log(jwtDecode(token));
          sessionStorage.setItem("token", token);
          console.log("FROM SESSION STORAGE", sessionStorage.getItem("token"));
          navigate("/project");
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    }
  }, []);

  function handleLogin() {
    location.href = "http://localhost:8080/api/oauth/login";
  }

  return <SignInPage providers={providers} signIn={handleLogin} />;
}
