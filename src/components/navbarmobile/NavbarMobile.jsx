import React, { useState } from 'react'
import './NavbarMobile.scss'
import { Link } from 'react-router-dom'

function NavbarMobile() {
    const [active, setActive] = useState(false)

    return (
        <>
            <div className="navbar-mobile">
                <div className="column-atas-navbar-mobile">
                    <button className="btn-title-navbar" onClick={() => {
                        window.scrollTo(0, 0)
                    }}>
                        <h6 className="title-navbar">
                            Ridwan
                        </h6>
                    </button>

                    <i class={`fa-solid fa-bars ${active ? 'btn-active' : 'not-active'}`} onClick={() => setActive(!active)}></i>
                </div>

                <div className="container-navbar-collapse-mobile">
                    <ul className="navbar-mobile-collapse" style={{
                        minHeight: active ? '180px' : '0px'
                    }}>
                        <li className="list-menu-navbar">
                                <Link to="/#projects" className="name-menu">
                                Projects
                                </Link>
                            </li>
                            <li className="list-menu-navbar">
                            <Link to="/#skills" className="name-menu">
                            Skills
                                </Link>
                            </li>
                            {/* <li className="list-menu-navbar">
                            <Link to="/#career-focus" className="name-menu">
                            Career Focus
                                </Link>
                            </li> */}
                            <li className="list-menu-navbar">
                            <Link to="/#organizations-and-career" className="name-menu">
                            Organizations & Career
                                </Link>
                            </li>
                        {/* <li className="list-menu-navbar">
                            <a href="#teknikal" className="name-menu">
                                Teknikal Pengalaman
                            </a>
                        </li> */}
                        <li className="list-menu-navbar">
                            <a href="#contact" className="button-hire-me">
                                Hire Me <i class="fa-solid fa-arrow-right"></i>
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    )
}

export default NavbarMobile