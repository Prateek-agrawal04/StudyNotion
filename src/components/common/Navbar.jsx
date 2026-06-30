import React, { useEffect, useState } from 'react';
import Logo from "../../assets/Logo/Logo-Full-Light.png";
import { Link, matchPath, useLocation } from 'react-router-dom';
import { NavbarLinks } from '../../data/navbar-links';
import { useSelector } from 'react-redux';
import { AiOutlineShoppingCart } from "react-icons/ai";
import ProfileDropDown from '../core/Auth/ProfileDropDown';
import { apiConnector } from '../../services/apiconnector';
import { categories } from '../../services/apis';
import { MdOutlineKeyboardArrowDown } from "react-icons/md";

const Navbar = () => {
    const { token } = useSelector((state) => state.auth);
    const { user } = useSelector((state) => state.profile);
    const { totalItems } = useSelector((state) => state.cart);

    // const subLinks = [
    //     {
    //         title: "python",
    //         link: "/catalog/python",
    //     },
    //     {
    //         title: "web dev",
    //         link: "/catalog/web-development",
    //     },
    //     {
    //         title: "AI ML",
    //         link: "/catalog/ai-ml",
    //     },
    // ]

    const [subLinks, setsubLinks] = useState([]);

    const fetchsubLinks = async () => {
        try {
            const result = await apiConnector("GET", categories.CATEGORIES_API);
            console.log("Printing subLinks result", result);
            setsubLinks(result.data.allCategory);
        } catch (error) {
            console.log("Could not fetch category list")
        }
    }

    useEffect(() => {
        fetchsubLinks()
    }, []);

    const location = useLocation();
    const matchRoute = (route) => {
        return matchPath({ path: route }, location.pathname);
    }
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
                                    {
                                        ele.title === "Catalog" ?
                                            <div className='flex items-center relative group'>
                                                {ele.title}
                                                <MdOutlineKeyboardArrowDown className='text-xl' />
                                                <div className='invisible absolute bg-richblack-5 text-richblack-900 lg:w-[300px] p-3
                                            left-[50%] top-[140%] translate-x-[-50%] group-hover:visible
                                            rounded-md transition-all duration-200 flex flex-col z-[20]'>
                                                    <div className='absolute bg-richblack-5 h-5 w-5 rotate-45 left-[50%] 
                                                translate-x-[-50%] top-[0%] translate-y-[-40%]'></div>
                                                {
                                                    subLinks?.length > 0 ? 
                                                    (
                                                        subLinks?.map((sublink, index)=> (
                                                            <Link to={sublink.name.split(" ").join("-").toLowerCase()} key={index}>
                                                                <p>{sublink.name}</p>
                                                            </Link>
                                                        ))
                                                    )
                                                    : <div></div>
                                                }
                                                </div>
                                            </div> :
                                            <p className={matchRoute(ele?.path) ? "text-yellow-25" : "text-richblack-25"}>
                                                <Link to={ele?.path}>{ele?.title}</Link>
                                            </p>
                                    }
                                </li>
                            )
                        })
                    }
                </ul>
                <div className='flex gap-x-4 items-center'>
                    {
                        user && user?.accountType !== "Instructor" && (
                            <Link to='/dashboard/cart' className='relative text-white text-3xl flex'>
                                <AiOutlineShoppingCart className='' />
                                {
                                    totalItems > 0 && (
                                        <span className='absolute -top-2 text-xs text-richblack-900 font-semibold -right-3 bg-yellow-5 rounded-full py-1 px-2'>{totalItems}</span>
                                    )
                                }
                            </Link>
                        )
                    }
                    {
                        token === null && (
                            <Link to="/login" >
                                <button className='border border-richblack-700 bg-richblack-800 text-richblack-100 rounded-md
                                px-[12px] py-[6px]'>
                                    Log In
                                </button>
                            </Link>
                        )
                    }
                    {
                        token === null && (
                            <Link to="/signup" >
                                <button className='border border-richblack-700 bg-richblack-800 text-richblack-100 rounded-md
                                px-[12px] py-[6px]'>
                                    Sign Up
                                </button>
                            </Link>
                        )
                    }
                    {
                        token !== null && <ProfileDropDown />
                    }
                </div>
            </div>
        </div>
    )
}

export default Navbar
