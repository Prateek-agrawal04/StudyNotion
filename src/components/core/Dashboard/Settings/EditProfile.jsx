import React from 'react'
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom';
import IconBtn from '../../../common/IconBtn';
import { updateProfile } from '../../../../services/operations/settingsAPI';


const genders = ["Male", "Female", "Non-Binary", "Prefer not to say", "Other"];

const EditProfile = () => {

    const { user } = useSelector((state) => state.profile);
    const { token } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const submitProfile = (data) => {
        try {
            dispatch(updateProfile(token, data));
        } catch (error) {
            console.log("Error updating Profile ", error)
        }
    }

    return (
        <form className='my-8'
            onSubmit={handleSubmit(submitProfile)}
        >
            <div
                className='p-8 gap-4 rounded-md border-[1px] border-richblack-700 bg-richblack-800 text-richblack-5 mb-4'>
                <h1>Profile Information</h1>
                <div className='grid grid-cols-2 gap-4 mt-4'>
                    <div>
                        <label>
                            <p className='lable-style mb-2'>First Name</p>
                            <input
                                type="text"
                                name='firstName'
                                placeholder='Enter First Name'
                                className='form-style w-full'
                                {...register("firstName", { required: true })}
                                defaultValue={user?.firstName}
                            />
                        </label>
                        {errors.firstName && (
                            <span className='text-pink-500 -mt-1 text-[12px]'>
                                Please enter your First Name
                            </span>
                        )}
                    </div>

                    <label>
                        <p className='lable-style mb-2'>Last Name</p>
                        <input
                            type="text"
                            name='lastName'
                            placeholder='Enter Last Name'
                            className='form-style w-full'
                            {...register("lastName")}
                            defaultValue={user?.lastName}
                        />
                    </label>
                    <div>
                        <label>
                            <p className='lable-style mb-2'>Date of Birth</p>
                            <input
                                type="date"
                                name='dateOfBirth'
                                className='form-style w-full'
                                defaultValue={user?.additionalDetails?.dateOfBirth}
                                {...register("dateOfBirth", {
                                    max: {
                                        value: new Date().toISOString().split("T")[0],
                                        message: "Date of Birth can't be inn future"
                                    }
                                })}
                            />
                        </label>
                        {errors.dateOfBirth && (
                            <span className='text-pink-500 -mt-1 text-[12px]'>
                                {errors.dateOfBirth.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <label>
                            <p className='lable-style mb-2'>Gender</p>
                            <select
                                type="text"
                                name='gender'
                                placeholder='Enter Gender'
                                className='form-style w-full'
                                {...register("gender", { required: true })}
                                defaultValue={user?.additionalDetails?.gender}
                            >
                                {
                                    genders.map((gender, i) => {
                                        return <option key={i} value={gender}>{gender}</option>
                                    })
                                }
                            </ select>
                        </label>
                        {errors.gender && (
                            <span className='text-pink-500 -mt-1 text-[12px]'>
                                Please enter your Gender
                            </span>
                        )}
                    </div>
                    <div>
                        <label>
                            <p className='lable-style mb-2'>Contact Number</p>
                            <input
                                type="number"
                                name='contactNumber'
                                className='form-style w-full'
                                placeholder='Enter Contact number'
                                defaultValue={user?.additionalDetails?.contactNumber}
                                {...register("contactNumber", {
                                    required: {
                                        value: true,
                                        message: "Please enter Contact Number"
                                    },
                                    maxLength: {
                                        value: 12,
                                        message: "Invalid Contact Number"
                                    },
                                    minLength: {
                                        value: 10,
                                        message: "Invalid Contact Number"
                                    }
                                })}
                            />
                        </label>
                        {errors.contactNumber && (
                            <span className='text-pink-500 -mt-1 text-[12px]'>
                                {errors.contactNumber.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <label>
                            <p className='lable-style mb-2'>About</p>
                            <input
                                type="text"
                                name='about'
                                className='form-style w-full'
                                placeholder='Enter Bio Details'
                                defaultValue={user?.additionalDetails?.about}
                                {...register("about", {
                                    required: {
                                        value: true,
                                        message: "Please enter something about yourself"
                                    },
                                })}
                            />
                        </label>
                        {errors.about && (
                            <span className='text-pink-500 -mt-1 text-[12px]'>
                                {errors.about.message}
                            </span>
                        )}
                    </div>
                </div>
            </div>
            <div className='flex gap-4 justify-end'>
                <button
                    type='button'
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
    )
}

export default EditProfile
