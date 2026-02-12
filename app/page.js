"use client"
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("")
  const handleSignUp =  (e) =>{
   e.preventDefault()
    setMessage("This is still under development")
    
  }
  return (
    <div>
    <div className="homepage">
    <h1 className="greet">Welcome</h1>
    <Link className="Login-redirect-button" href='/login'>Login</Link>
   <Link href='/' className="Signup-redirect-button" onClick={handleSignUp}>Signup</Link>
   <div className="message">{message}</div>
  </div>
  </div>
  );
}
