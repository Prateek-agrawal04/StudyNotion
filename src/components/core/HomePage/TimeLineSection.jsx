import React from 'react';
import Logo1 from "../../../assets/TimeLineLogo/Logo1.svg";
import Logo2 from "../../../assets/TimeLineLogo/Logo2.svg";
import Logo3 from "../../../assets/TimeLineLogo/Logo3.svg";
import Logo4 from "../../../assets/TimeLineLogo/Logo4.svg";
import timelineImage from "../../../assets/Images/TimelineImage.png"

const timeline = [
    {
        Logo: Logo1,
        heading: "Leadership",
        description: "Fully committed to success company",
    },
    {
        Logo: Logo2,
        heading: "Responsibility",
        description: "Students will always be our top priority",
    },
    {
        Logo: Logo3,
        heading: "Flexibility",
        description: "The ability to switch is an important skills",
    },
    {
        Logo: Logo4,
        heading: "Solve the problem",
        description: "Code your way to a solution",
    }
]

const TimeLineSection = () => {
    return (
        <div>
            <div className='flex flex-row gap-15 items-center'>
                <div className='w-[45%] flex flex-col'>
                    {
                        timeline.map((element, index) => {
                            return (
                                <div className='flex flex-row gap-6' key={index}>
                                    <div className='flex flex-col items-center'>
                                        <div className='w-[50px] h-[50px] bg-white rounded-full flex items-center justify-center'>
                                            <img src={element.Logo} alt='elementimage' />
                                        </div>
                                        {index !== timeline.length - 1 && (
                                            <div className='h-10 border-l border-dashed border-bg-richblack-300'></div>
                                        )}
                                    </div>
                                    <div className='flex flex-col gap-1'>
                                        <p className='font-semibold text'>{element.heading}</p>
                                        <p className='text-base'>{element.description}</p>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
                <div className='relative shadow-blue-200'>
                    <img src={timelineImage} alt="timeLineImage" className='h-[500px]' />
                    <div className='absolute translate-x-[-50%] left-[50%] translate-y-[-50%] flex flex-row gap-5 bg-caribbeangreen-700 text-white uppercase py-7'>
                        <div className='flex flex-row gap-5 border-r border-caribbeangreen-300 px-7'>
                            <p className='text-3xl font-bold'>10</p>
                            <p className='text-sm text-caribbeangreen-300'>Years of Experience</p>
                        </div>
                        <div className='flex flex-row gap-5 px-7'>
                            <p className='text-3xl font-bold'>250</p>
                            <p className='text-sm text-caribbeangreen-300'>Types of courses</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TimeLineSection
