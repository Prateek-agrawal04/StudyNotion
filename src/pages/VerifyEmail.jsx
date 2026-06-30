import React, { useState, useEffect } from 'react'
import { FaArrowLeftLong } from 'react-icons/fa6';
import OTPInput from 'react-otp-input';
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom';
import { RxCountdownTimer } from "react-icons/rx";
import { sendOtp, signUp } from '../services/operations/authAPI';

const VerifyEmail = () => {
    const [otp, setOtp] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading } = useSelector((state) => state.auth);
    const { signupData } = useSelector((state) => state.auth);

    const handleOnSubmit = (e) => {
        e.preventDefault();
        const {
            firstName,
            lastName,
            email,
            password,
            confirmPassword,
            accountType,
        } = signupData;

        dispatch(signUp({
            firstName,
            lastName,
            email,
            password,
            confirmPassword,
            accountType,
            otp,
            navigate,
        }));
    }

    useEffect(() => {
        if (!signupData) {
            navigate("/signup");
        }
    }, []);

    return (
        <div className='flex flex-col text-white justify-center items-center flex-1 w-11/12 max-w-maxContent mx-auto'>
            {
                loading ? <div className='spinner'></div> :
                    <div className='w-[40%]'>
                        <h1 className='font-semibold text-[30px]'>Verify E Mail</h1>
                        <p className='text-[18px] text-richblack-200 my-3 w-[90%]'>A verification code has been sent to you. Enter the code below</p>
                        <form onSubmit={handleOnSubmit}
                            className='flex flex-col'>
                            <div className='flex justify-center'>
                                <OTPInput
                                    value={otp}
                                    onChange={setOtp}
                                    numInputs={6}
                                    renderSeparator={<span className='mx-3'></span>}
                                    renderInput={(props) => (<input {...props} placeholder='-'
                                        className='!w-16 h-16 text-richblack-5 text-2xl bg-richblack-700 rounded-md'
                                    />)}
                                />
                            </div>


                            <button type='submit'
                                className='mt-8 mb-3 p-3 bg-yellow-50 rounded-md text-richblack-900 text-center font-medium'>
                                Verify E-Mail
                            </button>
                        </form>
                        <div className='flex justify-between'>
                            <div className='flex items-center gap-2 text-[16px]'>
                                <FaArrowLeftLong />
                                <Link to='/login'>Back to Login</Link>
                            </div>
                            <div className='flex items-center gap-2 text-[16px]'>
                                <RxCountdownTimer />
                                <button onClick={() => dispatch(sendOtp(signupData.email, navigate))}>
                                    Resend it
                                </button>
                            </div>
                        </div>
                    </div>
            }
        </div>
    )
}

export default VerifyEmail
