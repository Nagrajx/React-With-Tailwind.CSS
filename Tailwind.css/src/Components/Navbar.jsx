import React from 'react'

const Navbar = () => {
    return (
        <>
            <div>
                <div className='navbar'>
                    <div className='navbar-container'>
                        <h1>Welcome to My App</h1>
                        <div className='links'>

                            <p>Home</p>
                            <p>About</p>
                            <p>Contact</p>

                        </div>
                        <div className='button'>
                            <div>
                                <button className='btn'>Sign Up</button>
                            </div>
                            <div>
                                <button className='btn'>Login</button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar