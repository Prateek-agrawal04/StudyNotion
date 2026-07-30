import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { updatePassword } from '../../../../services/operations/settingsAPI';
import IconBtn from '../../../common/IconBtn';

const UpdatePassword = () => {

    const { token } = useSelector((state) => state.auth);
    const navigate = useNavigate();

    const [showOldPassword, setShowOldPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const submitPassword = async (data) => {
        try {
            await updatePassword(token, data);
        } catch (error) {
            console.log("ERROR MESSAGE - ", error.message)
        }
    }

    return (
        <>
            <form className='my-8'
                onSubmit={handleSubmit(submitPassword)}
            >
                <div className='p-8 gap-4 rounded-md border-[1px] border-richblack-700 bg-richblack-800 text-richblack-5 mb-4'>
                    <h1 className='mb-4'>Password</h1>
                    <div className='grid grid-cols-2 gap-4'>
                        <div>
                            <label>
                                <p className='lable-style mb-2'>Current Password</p>
                                <div className='relative'>
                                    <input
                                        type={showOldPassword ? "text" : "password"}
                                        name='oldPassword'
                                        placeholder='Enter Current Password'
                                        className='form-style w-full'
                                        {...register("oldPassword", { required: true })}
                                    />
                                    <span className='absolute right-3 top-0 translate-y-1/2 z-[10] cursor-pointer'
                                        onClick={() => setShowOldPassword((prev) => !prev)}>
                                        {
                                            showOldPassword ?
                                                <AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF" /> :
                                                <AiOutlineEye fontSize={24} fill="#AFB2BF" />
                                        }
                                    </span>
                                </div>
                            </label>
                            {
                                errors.oldPassword && (
                                    <span className='text-pink-500 -mt-1 text-[12px]'>Please enter current password</span>
                                )
                            }
                        </div>
                        <div>
                            <label>
                                <p className='lable-style mb-2'>New Password</p>
                                <div className='relative'>
                                    <input
                                        type={showNewPassword ? "text" : "password"}
                                        name='newPassword'
                                        placeholder='Enter New Password'
                                        className='form-style w-full'
                                        {...register("newPassword", { required: true })}
                                    />
                                    <span className='absolute right-3 top-0 translate-y-1/2 z-[10] cursor-pointer'
                                        onClick={() => setShowNewPassword((prev) => !prev)}>
                                        {
                                            showNewPassword ?
                                                <AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF" /> :
                                                <AiOutlineEye fontSize={24} fill="#AFB2BF" />
                                        }
                                    </span>
                                </div>
                            </label>
                            {
                                errors.newPassword && (
                                    <span className='text-pink-500 -mt-1 text-[12px]'>Please enter new password</span>
                                )
                            }
                        </div>
                        <div>
                            <label>
                                <p className='lable-style mb-2'>Confirm Password</p>
                                <div className='relative'>
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        name='confrimPassword'
                                        placeholder='Confirm Your Password'
                                        className='form-style w-full'
                                        {...register("confirmPassword", { required: true })}
                                    />
                                    <span className='absolute right-3 top-0 translate-y-1/2 z-[10] cursor-pointer'
                                        onClick={() => setShowConfirmPassword((prev) => !prev)}>
                                        {
                                            showConfirmPassword ?
                                                <AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF" /> :
                                                <AiOutlineEye fontSize={24} fill="#AFB2BF" />
                                        }
                                    </span>
                                </div>
                            </label>
                            {
                                errors.confirmPassword && (
                                    <span className='text-pink-500 -mt-1 text-[12px]'>Please confirm your password</span>
                                )
                            }
                        </div>
                    </div>
                </div>
                <div className='flex gap-4 justify-end'>
                    <button
                        type="button"
                        onClick={() => {
                            navigate("/dashboard/my-profile")
                        }}
                        className='cursor-pointer rounded-md bg-richblack-700 py-2 px-5 font-semibold text-richblack-50'
                    >
                        Cancel
                    </button>
                    <IconBtn type='submit' text='Save' />
                </div>
            </form>
        </>
    )
}

export default UpdatePassword
