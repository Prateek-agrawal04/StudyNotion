import React from 'react'
import ContactUsForm from '../components/ContactPage/ContactUsForm'
import ContactDetails from '../components/ContactPage/ContactDetails'
import Footer from '../components/common/Footer'

const ContactUs = () => {
    return (
        <div>
            <div className='w-11/12 mx-auto flex gap-12 mt-20 justify-center mb-24'>
                <ContactDetails />
                <div className='border-2 border-richblack-800 rounded-md p-16 w-[45%] flex flex-col gap-2'>
                    <h1 className='text-richblack-5 font-semibold text-3xl'>Got a Idea? We’ve got the skills. Let’s team up</h1>
                    <p className='text-richblack-300 mb-3'>Tell us more about yourself and what you’re got in mind.</p>
                        <ContactUsForm />
                </div>
            </div>
            <div className=''>
                <h2 className='font-semibold text-4xl mt-10 text-center text-richblack-5'>Reviews from other Learners</h2>
                {/* ReviewSlider */}
            </div>
            <Footer />
        </div>

    )
}

export default ContactUs
