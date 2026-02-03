import React from 'react'
import "./window.scss"
import {Rnd} from 'react-rnd'
const MacWindow = ({children,width = "40vw", height = "50vh",  windowName , setWindow}) => {
  return (
    <div>
      <Rnd   default={{
    width: width,
    height: height,
     x: 100,
    y: 100
  }}>
     <div className="window">
        <div className="nav">
            <div className="dots">
                <div className="dot red"
                onClick={()=>{
                  setWindow(state=>({...state, [windowName]: false}))
                }}
                ></div>
                <div className="dot yellow"></div>
                <div className="dot green"></div>
             
            </div>
            <div className="title"><p>ibraheemjutt - zsh</p></div>
        </div>
        <div className="main-content">
            {children}
        </div>
     </div>
      </Rnd>
    </div>
  )
}

export default MacWindow
