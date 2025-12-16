import Link from 'next/link'
import React from 'react'

const NavBar = () => {
  return (
    <header>
        <nav>
            <Link href="/">Logo</Link>
        </nav>
        <ul>
            <Link href="/">Home</Link>
            <Link href="/">Events</Link>
            <Link href="/">Create Events</Link>
        </ul>
    </header>
  )
}

export default NavBar