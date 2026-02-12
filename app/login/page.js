"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit =  (e) => {
    
    e.preventDefault();
    if (email == "admin123@gmail.com" && password == "admin123") {
      alert(" Login Successfull Redirecting PLease wait... ");
      router.push("/dashboard");
    } else {
      alert("Wrong credentials");
    }
  };
  return (
    <div>
      <div className="container">
        <div className="form">
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Enter your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Enter your Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">Login</button>
            <span><Link href="/">Create a new account</Link></span>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
