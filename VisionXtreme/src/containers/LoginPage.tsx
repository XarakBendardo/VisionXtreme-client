import { useEffect } from "react";

export default function LoginPage() {
  useEffect(() => {
    const hash = window.location.hash;
    const tokenMatch = hash.match(/token=([^&]*)/);
    const token = tokenMatch ? tokenMatch[1] : null;

    console.log(token);
  }, []);

  function handleLogin() {
    location.href = "http://localhost:8080/api/oauth/authorize/google";
  }

  return (
    <>
      <button onClick={handleLogin}>Log in using Google</button>
    </>
  );
}
