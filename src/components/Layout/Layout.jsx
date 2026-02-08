import React from 'react'
import MyNavbar from '../nav/MyNavbar'
import Footer from '../Main/Footer'



export default function Layout({ children }) {
  return (
    <div>
      <MyNavbar />
      <main>
        {children}
      </main>
        
      <Footer />
    </div>
  )
}