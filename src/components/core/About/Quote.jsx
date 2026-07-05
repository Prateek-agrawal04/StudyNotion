import React from 'react'
import HighlightText from '../HomePage/HighlightText'

const Quote = () => {
  return (
    <div className='font-semibold text-richblack-100 text-3xl'>
      We are passionate about revolutionizing the way we learn. Our innovative platform 
      <HighlightText text={" combines technology"} />,
      <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#FF512F] to-[#F09819]'>{" "}expertise</span>
      , and community to create an 
      <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#E65C00] to-[#F9D423]'>{" "} unparalleled educational experience.</span>
    </div>
  )
}

export default Quote
