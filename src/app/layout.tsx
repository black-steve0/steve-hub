import './globals.css'
import React from 'react';
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Steve Hub',
  description: 'Idk i just add stuff to this site when I feel like it.',
}

export default function RootLayout({children}: {children: React.ReactNode}) {

  const imagestyle = { width: "100%", height: "100" }
  const navbarChild = { gap:"24px", fontSize:"22", overflow:"hidden" }

  return (<div>
    
    <head lang="en">
      <link href='globals.css'></link>
      
    </head>

    <body>
      <div id="navbar">
        <div className="left" style={navbarChild}>
          <div className="imagebox"><a href="/"><img style={imagestyle} src="logo.svg"></img></a></div>
          <div className="tab" onmouseover="tab(1)"><a href="/"><div>Projects</div></a></div>
          <div className="tab" onmouseover="tab(2)"><a href="/"><div>Socials</div></a></div>
          <div className="tab" onmouseover="tab(3)"><a href="/"><div>Contacts</div></a></div>
          <div id="tabBox"></div>
        </div>

        <div className="right" style={navbarChild}>
          <div className="profilebox"><img src="default pfp.png" alt="default pfp.png"></img></div>
        </div>
      </div>

      <body className={inter.className}>{children}</body>
    </body>
    </div>
  )
}
