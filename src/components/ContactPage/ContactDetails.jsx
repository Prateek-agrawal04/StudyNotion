import React from 'react'
import { HiChatBubbleLeftRight } from "react-icons/hi2";
import { BiWorld } from "react-icons/bi"
import { IoCall } from "react-icons/io5"

const contactDetails = [
  {
    icon: HiChatBubbleLeftRight,
    heading: "Chat on us",
    description: "Our friendly team is here to help.",
    details: "info@studynotion.com",
  },
  {
    icon: BiWorld,
    heading: "Visit us",
    description: "Come and say hello at our office HQ.",
    details:
      "Vikas Nagar, Uttam Nagar, West Delhi, Delhi",
  },
  {
    icon: IoCall,
    heading: "Call us",
    description: "Mon - Fri From 9 AM to 5 PM",
    details: "+123 456 7869",
  },
]

const ContactDetails = () => {
  return (
    <div className='bg-richblack-800 rounded-xl p-4 px-6 lg:p-6 lg:px-9 flex flex-col gap-14 h-fit'>
      {
        contactDetails.map((item, index)=> {
            const Icon = item?.icon;

            return (
                <div className='flex flex-row gap-3' key={index}>
                    <Icon className='text-richblack-100 mt-0.5' size={25} />
                    <div>
                        <h1 className='text-richblack-5 text-md font-semibold'>{item?.heading}</h1>
                        <p className='text-richblack-200 text-sm'>{item?.description}</p>
                        <p className='text-richblack-200 text-sm'>{item?.details}</p>
                    </div>
                </div>
            )
        })
      }
    </div>
  )
}

export default ContactDetails
