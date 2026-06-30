import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import { getPasswordResetToken } from '../services/operations/authAPI';
import { FaArrowLeftLong } from "react-icons/fa6";

const ForgotPassword = () => {

    const [emailSent, setemailSent] = useState(false);
    const [email, setEmail] = useState("");
    const dispatch = useDispatch();

    const { loading } = useSelector((state) => state.auth);

    const handleOnSubmit = (e) => {
        e.preventDefault();
        dispatch(getPasswordResetToken(email, setemailSent));
    }

    return (
        <div className='flex flex-col text-white justify-center items-center flex-1 w-11/12 max-w-maxContent mx-auto'>
            {
                loading ? (<div className='spinner'></div> ) :
                    (
                        <div className='w-[40%]'>
                            <h1 className='font-semibold text-[30px]'>{emailSent ? "Check Your Email" : "Reset your Password"} </h1>
                            <p className='text-[18px] text-richblack-200 my-3 w-[90%]'>
                                {
                                    emailSent ? `We have sent the reset email to ${email}` :
                                        "Have no fear. We'll email you instructions to reset your password. If you dont have access to your email we can try account recovery"
                                }
                            </p>
                            <form onSubmit={handleOnSubmit}
                                className='flex flex-col'>
                                {
                                    !emailSent && (
                                        <div className='flex flex-col'>
                                            <p className='text-richblack-5 mb-2 text-[1rem]'>Email Address <sup className="text-pink-200">*</sup> </p>
                                            <label>
                                                <input
                                                    type="email"
                                                    required
                                                    name='email'
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    placeholder='Enter your E- Mail Address'
                                                    className='bg-richblack-800 text-richblack-5 w-full p-[12px] rounded-[0.5rem] border-b border-richblack-600'
                                                />
                                            </label>
                                        </div>
                                    )
                                }
                                <button type='submit'
                                    className='my-8 p-3 bg-yellow-50 rounded-md text-richblack-900 text-center font-medium'>
                                    {
                                        !emailSent ? "Reset Password" : "Resend E- Mail"
                                    }
                                </button>
                            </form>
                            <div className='flex items-center gap-2 text-[16px]'>
                                <FaArrowLeftLong />
                                <Link to='/login'>Back to Login</Link>
                            </div>
                        </div>
                    )
            }
        </div>
    )
}

export default ForgotPassword
