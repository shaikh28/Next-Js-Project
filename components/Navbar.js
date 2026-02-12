import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div>
      <div className="container">
  <nav className="nav">
    <Link href="/" className="logo-link">
      <img src="/logo.png" alt="Logo" />
    </Link>

    <ul className="nav-links">
      <li><Link href="/dashboard">HOME</Link></li>
      <li><Link href="/dashboard">ABOUT</Link></li>
      <li><Link href="/dashboard">CONTACT</Link></li>
    </ul>
  </nav>
</div>

    </div>
  )
}

export default Navbar