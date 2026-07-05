import React from 'react'
import ContactUsForm from '../../ContactPage/ContactUsForm'

const ContactFormSection = () => {
  return (
    <div className='flex flex-col gap-3 lg:w-[600px] mb-[80px]'>
      <h1 className='text-richblack-5 text-4xl text-center font-semibold'>Get in Touch</h1>
      <p className='text-richblack-300 text-sm text-center'>We’d love to here for you, Please fill out this form.</p>
      <div className='my-4'>
        <ContactUsForm />
      </div>
    </div>
  )
}

export default ContactFormSection
