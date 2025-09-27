'use client'

import { useState } from 'react'

export default function Login() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="container mx-auto flex items-center justify-between p-4">
        <h1>LOGIN</h1>
    </div>
  )
}
