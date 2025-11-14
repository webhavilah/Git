import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <div>
            <header className='bg-blue-600 fixed w-[100%] z-10'>
                <nav className=' h-[8vh] flex justify-between items-center max-w-6xl mx-auto bg-blue-600 '>
                    <div className="logo">
                        <h2 className='text-xl font-semibold'><Link to='/home'>Logo</Link></h2>
                    </div>
                    <div className="">
                        <ul className='flex space-x-4 items-center'>
                            <li className='font-semibold'><Link to='/about'>About</Link></li>
                            <li className='font-semibold'><Link to='/contact'>Contact</Link></li>
                            <li className='font-semibold'><Link to='/career'>Careers</Link></li>
                            <li>
                                <button className='py-1 px-3 text-blue-500 font-semibold bg-white rounded'>Log In</button>
                            </li>
                            <li>
                                <button className='border border-white py-1 px-3 rounded font-semibold'>Sign Up</button>
                            </li>
                        </ul>
                    </div>
                </nav>
            </header>
        </div>
    )
}

export default Navbar