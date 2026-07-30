import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import CTAButton from '../core/HomePage/CTAButton';
import CountryCode from '../../data/countrycode.json'
import { apiConnector } from '../../services/apiconnector';
import { contactusEndpoint } from '../../services/apis';

const ContactUsForm = () => {

  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful }
  } = useForm();

  const submitContactForm = async (data) => {
    console.log("Logging Data", data);
    setLoading(true);
    try{
      const response = await apiConnector(
        "POST",
        contactusEndpoint.CONTACT_US_API,
        data
      )
    } catch (error){
      console.log("Error: ", error.message)
    }
    setLoading(false);
  }

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset({
        email: "",
        firstName: "",
        lastName: "",
        message: "",
        phoneNo: "",
      })
    }
  }, [reset, isSubmitSuccessful]);

  return (
    <form onSubmit={handleSubmit(submitContactForm)}>
      <div className='flex flex-col gap-4 mb-6'>
        <div className='flex gap-5'>
          <div className='flex-1 flex flex-col'>
            <label htmlFor="firstName" className='text-richblack-5 mb-2 text-sm'>First Name</label>
            <input type="text"
              placeholder='Enter First Name'
              name='firstName'
              id='firstName'
              className='text-richblack-5 w-full rounded-[0.5rem] bg-richblack-800 p-[12px]
                    border-b-2 border-richblack-600'
              {...register('firstName', { required: true })} />
            {
              errors.firstName && <span className='text-[#d64242]'>Please enter your first name</span>
            }
          </div>
          <div className='flex-1 flex flex-col'>
            <label htmlFor="lastName" className='text-richblack-5 mb-2 text-sm'>Last Name</label>
            <input type="text"
              placeholder='Enter Last Name'
              name='lastName'
              id='lastName'
              className='text-richblack-5 w-full rounded-[0.5rem] bg-richblack-800 p-[12px]
                    border-b-2 border-richblack-600'
              {...register('lastName')} />

          </div>
        </div>
        <div className='flex flex-col'>
          <label htmlFor="email" className='text-richblack-5 mb-2 text-sm'>E Mail</label>
          <input type="text"
            placeholder='Enter E Mail Address'
            name='email'
            id='email'
            className='text-richblack-5 rounded-[0.5rem] bg-richblack-800 p-[12px]
                    border-b-2 border-richblack-600'
            {...register('email', { required: true })} />
          {
            errors.email && <span className='text-[#d64242]'>Please enter E Mail Address</span>
          }
        </div>
        <div className='flex flex-col'>
          <label htmlFor="phoneNo" className='text-richblack-5 mb-2 text-sm'>Phone Number</label>
          <div className='flex gap-5'>
            <select 
            name="countryCode" 
            id="countryCode" 
            className='w-[13%] text-richblack-5 rounded-[0.5rem] bg-richblack-800 p-[12px] border-b-2 border-richblack-600'
            {...register("countryCode", {required: true})}>
              {
                CountryCode.map((element, index)=> {
                  return (
                    <option key={index}>
                      {element.code} - {element.country}
                    </option>
                  )
                })
              }
            </select>
            <input type="number"
            placeholder='12345 67890'
            name='phoneNo'
            id='phoneNo'
            className='text-richblack-5 rounded-[0.5rem] bg-richblack-800 p-[12px]
                    border-b-2 border-richblack-600 w-full'
            {...register('phoneNo', 
            { 
              required: {value: true, message: "Please enter Phone Number"},
              maxLength: {value: 10, message: "Please enter valid Phone number"},
              minLength: {value: 8, message: "Please enter valid Phone number"},
            })} />
          </div>
          {
            errors.phoneNo && <span className='text-[#d64242]'>{errors.phoneNo.message}</span>
          }
        </div>
        <div className='flex flex-col'>
          <label htmlFor="message" className='text-richblack-5 mb-2 text-sm'>Message</label>
          <textarea
            placeholder='Enter your message here'
            name='message'
            id='message'
            rows={7}
            className='text-richblack-5 rounded-[0.5rem] bg-richblack-800 p-[12px]
                    border-b-2 border-richblack-600'
            {...register('message', { required: true })} />
          {
            errors.message && <span className='text-[#d64242]'>Please enter your message</span>
          }
        </div>
      </div>
      <button
      disabled={loading}
      type='submit'
      className='w-full rounded-md bg-yellow-100 py-2 text-richblack-800 font-bold'>
        Send Message
      </button>
    </form>
  )
}

export default ContactUsForm
