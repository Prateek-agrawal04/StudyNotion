import React, { useState } from 'react'
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai"
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../../../services/operations/authAPI'
import { ACCOUNT_TYPE } from '../../../utils/constants'
import Tab from '../../common/Tab'

const LoginForm = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [showPassword, setshowPassword] = useState(false);
    const [accountType, setAccountType] = useState(ACCOUNT_TYPE.STUDENT);
    const [formData, setformData] = useState({
        email: "",
        password: "",
    });

    const handleOnChange = (e) => {
        setformData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const handleOnSubmit = (e) => {
        e.preventDefault();
        console.log(formData.email, formData.password);
        dispatch(login(formData.email, formData.password, navigate));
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
                <label>
                    <p className='text-richblack-5 mb-2 text-[1rem]'>Email Address <sup className="text-pink-200">*</sup> </p>
                    <input type="text" required name='email' placeholder='Enter E-Mail Address'
                        className='text-richblack-5 w-full rounded-[0.5rem] bg-richblack-800 p-[12px]
                    border-b-2 border-richblack-600'
                        value={formData.email} onChange={handleOnChange} />
                </label>
                <label className='relative'>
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
                    <Link to="/forgot-password">
                        <p className='text-blue-100 mt-1 ml-auto w-fit text-xs'>Forgot Password</p>
                    </Link>
                </label>
                <button
                    type="submit"
                    className="bg-yellow-50 py-[8px] px-[12px] font-medium text-richblack-900 rounded-md mt-4">
                    Sign In
                </button>
            </form>
        </div>
    )
}

export default LoginForm
