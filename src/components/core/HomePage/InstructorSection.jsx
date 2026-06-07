import React from 'react';
import Instructor from "../../../assets/Images/Instructor.png"
import HighlightText from './HighlightText';
import CTAButton from './CTAButton';
import { FaArrowRight } from 'react-icons/fa';

const InstructorSection = () => {
    return (
        <div className='flex flex-row gap-10 justify-center'>
            <div className='w-[50%]'>
                <img src={Instructor} alt="InstructorImage" className='shadow-white' />
            </div>
            <div className='flex flex-col w-[40%] justify-center gap-5'>
                <div className='text-4xl font-semibold'>
                    <p>Become an</p>
                    <HighlightText text={" Instructor"} />
                </div>
                <div className='font-medium text-[16px] text-richblack-300 w-[80%]'>
                    Instructors from around the world teach millions 
                    of students on StudyNotion. We provide the tools and skills to teach what you love.
                </div>
                <div className='w-fit mt-16'>
                    <CTAButton active={true} linkto={"/signup"}>
                    <div className='flex flex-row gap-2 items-center'>
                        Start Teaching Today
                        <FaArrowRight />
                    </div>
                </CTAButton>
                </div>
                
            </div>
        </div>
    )
}

export default InstructorSection
