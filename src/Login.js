import { useState } from "react";

export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    function signInHandler() {
        setMessage("Logging in...");
        if (email == 'pdee5660@gmail.com' && password == '12345') {
            setTimeout(() => {
                setMessage("Login Successful");
            }, 3000);
        }
        else {
            setTimeout(() => {
                setMessage("Login Failed");
            }, 3000);
        }
    };

    return (
        <div>
            <h1>Login</h1>
            <input type="text" value="test@gmail.com" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
            <br />
            <input type="password" value="test" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
            <br />
            <button onClick={signInHandler}>Sign In</button>
            {message && <p>{message}</p>}
        </div>
    );
};