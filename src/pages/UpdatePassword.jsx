import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { resetPassword } from '../services/operations/authAPI';
import { Link, useLocation } from 'react-router-dom';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import { FaArrowLeftLong } from "react-icons/fa6";

const UpdatePassword = () => {
    const { loading } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const location = useLocation();

    const [showPassword, setshowPassword] = useState(false);
    const [showConfirmPassword, setshowConfirmPassword] = useState(false);
    const [formData, setformData] = useState({
        newPassword: "",
        confirmNewPassword: "",
    });

    const { newPassword, confirmNewPassword } = formData;

    const handleOnChange = (e) => {
        setformData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }))
    }

    const handleOnSubmit = (e) => {
        e.preventDefault();
        const token = location.pathname.split("/").at(-1);
        console.log(token);
        dispatch(resetPassword(newPassword, confirmNewPassword, token))
    }

    return (
        <div className='flex-1 flex flex-col justify-center items-center w-11/12  max-w-maxContent mx-auto'>
            {
                loading ? (<div className='spinner'></div>) :
                    (
                        <div className='flex flex-col gap-4 w-[40%]'>
                            <h1 className='text-white text-4xl'>Choose new Password</h1>
                            <p className='text-richblack-100'>Almost done. Enter your new password and youre all set.</p>
                            <form className='flex flex-col' onSubmit={handleOnSubmit}>
                                <label className='relative mt-6'>
                                    <p className='text-richblack-5 mb-2 text-[1rem]'>New Password <sup className="text-pink-200">*</sup> </p>
                                    <input required type={showPassword ? "text" : "password"} name='newPassword' placeholder='Enter New Password'
                                        className='text-richblack-5 w-full rounded-[0.5rem] bg-richblack-800 p-[12px]
                                                    border-b-2 border-richblack-600'
                                        value={formData.newPassword} onChange={handleOnChange} />
                                    <span className='absolute cursor-pointer right-[8px] top-[44px]'
                                        onClick={() => { setshowPassword((prev) => !prev) }} >
                                        {
                                            showPassword ?
                                                (<AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF" />) :
                                                (<AiOutlineEye fontSize={24} fill="#AFB2BF" />)
                                        }
                                    </span>
                                </label>
                                <label className='relative mt-6'>
                                    <p className='text-richblack-5 mb-2 text-[1rem]'>Confirm New Password <sup className="text-pink-200">*</sup> </p>
                                    <input required type={showConfirmPassword ? "text" : "password"} name='confirmNewPassword' placeholder='Confirm New Password'
                                        className='text-richblack-5 w-full rounded-[0.5rem] bg-richblack-800 p-[12px]
                                                    border-b-2 border-richblack-600'
                                        value={formData.confirmNewPassword} onChange={handleOnChange} />
                                    <span className='absolute cursor-pointer right-[8px] top-[44px]'
                                        onClick={() => { setshowConfirmPassword((prev) => !prev) }} >
                                        {
                                            showConfirmPassword ?
                                                (<AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF" />) :
                                                (<AiOutlineEye fontSize={24} fill="#AFB2BF" />)
                                        }
                                    </span>
                                </label>
                                <button type='Submit' className='bg-yellow-50 mt-6 rounded-md py-3 text-richblack-900'>Reset Password</button>
                            </form>
                            <div className='flex items-center text-white gap-2'>
                                <FaArrowLeftLong />
                                <Link to="/login">
                                    <p>Back to Login</p>
                                </Link>
                            </div>
                        </div>

                    )
            }
        </div>
    )
}

export default UpdatePassword
