import React from 'react'
import { Outlet } from 'react-router-dom'
import Footer from '../landingPage/components/Footer'

import Navbar from '../landingPage/components/Navbar'

export default function LandingPageLayout({ user }) {
  return (
    <div className="flex flex-col min-h-screen bg-light">
      <Navbar user={user} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
