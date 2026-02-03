import React from 'react'
import "./nav.scss"
import DateTime from './DateTIme'

const Nav = () => {
  return (
    <div>
       <nav>
            <div className="left">
                <div className="apple-icon">
                    <img src="./nav-icons/apple.svg" alt="" />
                </div>

                <div className="nav-item">
                    <p>Ibraheem Ashraf</p>
                </div>

                <div className="nav-item">
                    <p>File</p>
                </div>
                <div className="nav-item">
                    <p>Window</p>
                </div>
                <div className="nav-item">
                    <p>Terminal</p>
                </div>

            </div>
            <div className="right">
                <div className="nav-icon">
                    <img src="/nav-icons/wifi.svg" alt="" />
                </div>
                <div className="nav-item">
                    <DateTime/>
                </div>

            </div>
        </nav>
    </div>
  )
}

export default Nav
