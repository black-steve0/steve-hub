'use client';

import Image from 'next/image'
import React from 'react';

export default function home() {
  const pagestyle = {
      justifyContent: "center",
      flexDirection:"column",
      display: "flex",
      width: "100%",
      height: "fit-content",
      alignItems: "center",
      textAlign: "center"
  }

  const buttonbox = {
    display:"flex",
    flexDirection:"row",
    gap:"25px",
  }

  const button = {
    padding:"8px",
    width: "150",
    height: "50",
    fontSize:"20",
    fontWeight: "bold",
    borderRadius:"10px",
    boxShadow:"0px 0px 0px 2px white",
    cursor:"pointer"
  }

  const body = {
    color:"white",
    fontWeight:"bold",
    fontSize:"30"
  }

  const title = {
    padding:"8px",
    color:"white",
    fontSize:"50",
    fontWeight: 'bold'
  }

  return (
  <main>
    
    <div id="page" style={pagestyle}>

      <div style={title}>
        Welcome to Steve Hub
      </div>

      <div style={body}>
        I upload random projects I make<br></br>so look around I guess
      </div>

      <br></br>

      <div style={buttonbox}>

        <style>{`
        #get-started:hover {
          color:black;
          background:white;
        }
        `}</style>

        <div style={button} id="get-started">
          Get Started
        </div>
        
        <div style={button} id="get-started">
          Log in
        </div>

      </div>
    </div>

    <style>{`
    div {
      transition: all .3s;
    }
    `}</style>
  </main>
  )
}
