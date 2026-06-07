import React from 'react';
import { HiUsers } from "react-icons/hi";
import { ImTree } from "react-icons/im";

const CourseCard = ({ courseContent, isSelected, setCurrentCard }) => {
    return (
        <div className={`${isSelected ? "bg-white text-richblack-800 shadow-[12px_12px_0_0] shadow-yellow-50"
            : "bg-richblack-800 text-richblack-25"} 
    cursor-pointer transition-all duration-200 box-border w-[360px] h-[300px] p-6 flex flex-col justify-between`}
            onClick={() => { setCurrentCard(courseContent.heading) }}>
            <div className='flex flex-col gap-3'>
                <h2 className='font-semibold text-[20px]'>{courseContent.heading}</h2>
                <p className='text-richblack-400'>{courseContent.description}</p>
            </div>

            <div className={`flex flex-row justify-between font-medium border-t-[2px] pt-2 border-richblack-400 border-dashed
                 ${isSelected ? "text-blue-300": "text-richblack-300"}`}>
                <div className='flex flex-row items-center gap-2 text-[16px]'>
                    <HiUsers />
                    {courseContent.level}
                </div>
                <div className='flex flex-row items-center gap-2 text-[16px]'>
                    <ImTree />
                    {courseContent.lessionNumber} Lessons
                </div>
            </div>
        </div>
    )
}

export default CourseCard
