import React from 'react'
import frameImg from "../../../assets/Images/frame.png"
import LoginForm from './LoginForm'
import SignupForm from './SignupForm'

const Template = ({ title, description1, description2, image, formType }) => {
    return (
        <div className='w-11/12 flex flex-row max-w-maxContent mx-auto mt-20 justify-between min-h-[calc(100vh-3.5rem)] py-12'>
            <div className='flex flex-col w-[40%]'>
                <h1 className='text-richblack-5 text-[1.875rem] font-semibold'>{title}</h1>
                <p className='mt-4 text-[1.125rem]'>
                    <span className='text-richblack-100'>{description1}</span>{" "}
                    <span className='font-edu-sa font-bold italic text-blue-100'>{description2}</span>
                </p>
                {
                    formType === "login" ? <LoginForm/> : <SignupForm />
                }
            </div>
            <div className='relative z-[10] w-[50%]'>
                <img src={frameImg} alt="pattern" loading='lazy' width={558} height={504} className='absolute right-[5%] top-[5%] z-[-1]' />
                <img src={image} alt="mainimage" width={558} height={504} loading='lazy' />
            </div>
        </div>
    )
}

export default Template
