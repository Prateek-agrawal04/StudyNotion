import React from 'react';
import Logo from "../../assets/Logo/Logo-Full-Light.png";
import { FaFacebook, FaGoogle, FaTwitter, FaYoutube } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { FooterLink2 } from '../../data/footer-links';

const BottomFooter = ["Privacy Policy", "Cookie Policy", "Terms"];
const Resources = [
    "Articles",
    "Blog",
    "Chart Sheet",
    "Code challenges",
    "Docs",
    "Projects",
    "Videos",
    "Workspaces",
];
const Plans = ["Paid memberships", "For students", "Business solutions"];
const Community = ["Forums", "Chapters", "Events"];

const Footer = () => {
    return (
        <div className='bg-richblack-800'>
            <div className='flex flex-col w-11/12 mx-auto py-12 text-richblack-400 max-w-maxContent'>
                <div className='flex flex-row border-b border-richblack-700 pb-5'>
                    {/* FirstPart */}
                    <div className='flex flex-row w-[50%] gap-12 border-r justify-between pr-24 border-richblack-700 my-2'>
                        <div className='flex flex-col'>
                            <img src={Logo} alt="StudyNotionLogo" className='object-contain h-[32px]' />
                            <h1 className='text-richblack-50 font-semibold text-[16px] mt-3'>Company</h1>
                            <div className='mt-2'>
                                {["About", "Careers", "Affiliates"].map((element, index) => {
                                    return (
                                        <div key={index} className='my-2 text-[14px] cursor-pointer hover:text-richblack-50 transition-all duration-200'>
                                            {element}
                                        </div>
                                    )
                                })}
                            </div>
                            <div className='flex flex-row gap-3 text-xl mt-1'>
                                <FaFacebook />
                                <FaGoogle />
                                <FaTwitter />
                                <FaYoutube />
                            </div>
                        </div>
                        <div className='flex flex-col gap-5'>
                            <div className='flex flex-col'>
                                <h1 className='text-richblack-50 font-semibold text-[16px]'>Resources</h1>
                                <div className='mt-2'>
                                    {Resources.map((resource, index) => {
                                        return (
                                            <div key={index} className='my-2 text-[14px] cursor-pointer hover:text-richblack-50 transition-all duration-200'>
                                                <Link to={resource.split(" ").join("-").toLowerCase()}>{resource}</Link>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                            <div className='flex flex-col mt-7'>
                                <h1 className='text-richblack-50 font-semibold text-[16px]'>Support</h1>
                                <div className='text-[14px] cursor-pointer hover:text-richblack-50 transition-all duration-200 mt-4'>
                                    <Link to={"/help-center"}>Help Center</Link>
                                </div>
                            </div>
                        </div>
                        <div className='flex flex-col gap-5'>
                            <div className='flex flex-col'>
                                <h1 className='text-richblack-50 font-semibold text-[16px]'>Plans</h1>
                                <div className='mt-2'>
                                    {Plans.map((plan, index) => {
                                        return (
                                            <div key={index} className='my-2 text-[14px] cursor-pointer hover:text-richblack-50 transition-all duration-200'>
                                                <Link to={plan.split(" ").join("-").toLowerCase()}>{plan}</Link>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                            <div className='flex flex-col'>
                                <h1 className='text-richblack-50 font-semibold text-[16px]'>Community</h1>
                                <div className='mt-2'>
                                    {Community.map((community, index) => {
                                        return (
                                            <div key={index} className='my-2 text-[14px] cursor-pointer hover:text-richblack-50 transition-all duration-200'>
                                                <Link to={community.split(" ").join("-").toLowerCase()}>{community}</Link>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* SecondPart */}
                    <div className='flex flex-row w-[50%] gap-12 justify-between pl-24 my-2'>
                        {
                            FooterLink2.map((element, index) => {
                                return (
                                    <div className='flex flex-col' key={index}>
                                        <h1 className='text-richblack-50 font-semibold text-[16px]'>{element.title}</h1>
                                        <div className='mt-2'>
                                            {element.links.map((link, index) => {
                                                return (
                                                    <div key={index} className='my-2 text-[14px] cursor-pointer hover:text-richblack-50 transition-all duration-200'>
                                                        <Link to={link.link}>{link.title}</Link>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    </div>

                                )
                            })
                        }
                    </div>
                </div>
                <div className='flex flex-row justify-between mt-8'>
                    <div className='flex flex-row'>
                        {
                            BottomFooter.map((element, index)=>{
                                return (
                                    <div key={index} className={`${index === BottomFooter.length -1 ? "" 
                                        : "border-r border-richblack-700"} px-4 cursor-pointer hover:text-richblack-50 transition-all duration-200"`}>
                                            <Link to={`${element.split(" ").join("-").toLowerCase()}`}>{element}</Link>
                                        </div>
                                )
                            })
                        }
                    </div>
                    <div>
                        Made with ❤️ by <a href="www.linkedin.com/in/prateek-agrawal-a87301251" className='hover:text-richblack-50'>Prateek Agrawal</a> © 2023 Studynotion
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer
