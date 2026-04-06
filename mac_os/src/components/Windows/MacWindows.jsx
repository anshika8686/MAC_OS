import React from 'react'
import {Rnd} from 'react-rnd'
import "./MacWindows.scss"

const MacWindows = ({children}) => {
  return (
    //Main div
        <Rnd default={{
    x: 100,
    y: 100,
    width: 800,
    height: 500,
  }}
  bounds="window">
            {/* //MAIN CONTAINER */}
            <div className="window"> 

                {/* //NAVBAR */}
                <div className="nav">
                    <div className="dots">
                        <div className=" dot dot-red"></div>
                        <div className=" dot dot-yellow"></div>
                        <div className=" dot dot-green"></div>
                    </div>

                    <div className="title">
                        <p>anshikagoyal-zsh</p>
                    </div>
                </div>

{/* 
//MAIN CONTENT */}
                <div className="main-content">
                    {children}
                </div>
            

            </div>
        </Rnd>
  )
}

export default MacWindows