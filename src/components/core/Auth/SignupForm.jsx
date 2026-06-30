import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai"
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import Tab from '../../common/Tab'
import { ACCOUNT_TYPE } from '../../../utils/constants'
import { setSignUpData } from '../../../slices/authSlice'
import { sendOtp } from '../../../services/operations/authAPI'

const SignupForm = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [showPassword, setshowPassword] = useState(false);
    const [showConfirmPassword, setshowConfirmPassword] = useState(false);
    const [accountType, setAccountType] = useState(ACCOUNT_TYPE.STUDENT);

    const [formData, setformData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleOnChange = (e) => {
        setformData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const handleOnSubmit = (e) => {
        e.preventDefault();

        if (formData.confirmPassword !== formData.password) {
            toast.error("Password and Confirm Password do not match");
            return;
        }

        const signupData = {
            ...formData,
            accountType,
        }

        dispatch(setSignUpData(signupData));
        dispatch(sendOtp(formData.email, navigate));

        setformData({
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            confirmPassword: "",
        });
        setAccountType(ACCOUNT_TYPE.STUDENT);
    }

    const tabData = [
        {
            id: 1,
            tabName: "Student",
            type: ACCOUNT_TYPE.STUDENT
        },
        {
            id: 2,
            tabName: "Instructor",
            type: ACCOUNT_TYPE.INSTRUCTOR
        }
    ];

    return (
        <div>
            <Tab tabData={tabData} setField={setAccountType} field={accountType} />
            <form className='mt-6 flex flex-col gap-4' onSubmit={handleOnSubmit}>

                <div className='flex gap-x-4'>
                    <label className='w-full'>
                        <p className='text-richblack-5 mb-2 text-[1rem]'>First Name <sup className="text-pink-200">*</sup> </p>
                        <input type="text" required name='firstName' placeholder='Enter First Name'
                            className='text-richblack-5 w-full rounded-[0.5rem] bg-richblack-800 p-[12px]
                    border-b-2 border-richblack-600'
                            value={formData.firstName} onChange={handleOnChange} />
                    </label>
                    <label className='w-full'>
                        <p className='text-richblack-5 mb-2 text-[1rem]'>Last Name <sup className="text-pink-200">*</sup> </p>
                        <input type="text" required name='lastName' placeholder='Enter Last Name'
                            className='text-richblack-5 w-full rounded-[0.5rem] bg-richblack-800 p-[12px]
                    border-b-2 border-richblack-600'
                            value={formData.lastName} onChange={handleOnChange} />
                    </label>
                </div>
                <label>
                    <p className='text-richblack-5 mb-2 text-[1rem]'>Email Address <sup className="text-pink-200">*</sup> </p>
                    <input type="text" required name='email' placeholder='Enter E-Mail Address'
                        className='text-richblack-5 w-full rounded-[0.5rem] bg-richblack-800 p-[12px]
                    border-b-2 border-richblack-600'
                        value={formData.email} onChange={handleOnChange} />
                </label>
                <div className='flex flex-col md:flex-row gap-4 w-full'>
                    <label className='relative md:w-[50%]'>
                        <p className='text-richblack-5 mb-2 text-[1rem]'>Password <sup className="text-pink-200">*</sup> </p>
                        <input required type={showPassword ? "text" : "password"} name='password' placeholder='Enter Password'
                            className='text-richblack-5 w-full rounded-[0.5rem] bg-richblack-800 p-[12px]
                    border-b-2 border-richblack-600'
                            value={formData.password} onChange={handleOnChange} />
                        <span className='absolute cursor-pointer right-[8px] top-[44px]'
                            onClick={() => { setshowPassword((prev) => !prev) }} >
                            {
                                showPassword ?
                                    (<AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF" />) :
                                    (<AiOutlineEye fontSize={24} fill="#AFB2BF" />)
                            }
                        </span>
                    </label>
                    <label className='relative md:w-[50%]'>
                        <p className='text-richblack-5 mb-2 text-[1rem]'>Confirm Password <sup className="text-pink-200">*</sup> </p>
                        <input required type={showConfirmPassword ? "text" : "password"} name='confirmPassword' placeholder='Confirm Password'
                            className='text-richblack-5 w-full rounded-[0.5rem] bg-richblack-800 p-[12px]
                    border-b-2 border-richblack-600'
                            value={formData.confirmPassword} onChange={handleOnChange} />
                        <span className='absolute cursor-pointer right-[8px] top-[44px]'
                            onClick={() => { setshowConfirmPassword((prev) => !prev) }} >
                            {
                                showConfirmPassword ?
                                    (<AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF" />) :
                                    (<AiOutlineEye fontSize={24} fill="#AFB2BF" />)
                            }
                        </span>
                    </label>
                </div>


                <button
                    type="submit"
                    className="bg-yellow-50 py-[8px] px-[12px] font-medium text-richblack-900 rounded-md mt-4">
                    Create Account
                </button>
            </form>
        </div>
    )
}

export default SignupForm
