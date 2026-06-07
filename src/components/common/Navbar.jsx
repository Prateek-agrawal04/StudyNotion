import React from 'react';
import Logo from "../../assets/Logo/Logo-Full-Light.png";
import { Link } from 'react-router-dom';
import { NavbarLinks } from '../../data/navbar-links';

const Navbar = () => {
    return (
        <div className='border-b-[1px] border-b-richblack-700 h-14 flex items-center justify-center'>
            <div className='w-11/12 max-w-maxContent flex flex-row items-center justify-between'>
                {/* Image */}
                <Link to="/"><img src={Logo} alt="StudyNotionLogo" width={160} height={42} loading='lazy' /></Link>

                {/* Nav Links */}
                <ul className='flex flex-row text-richblack-25 gap-6'>
                    {
                        NavbarLinks.map((ele, index) => {
                            return (
                                <li key={index}>
                                    <Link to={ele.path}>{ele.title}</Link>
                                </li>
                            )
                        })
                    }
                </ul>
            </div>
        </div>
    )
}

export default Navbar
