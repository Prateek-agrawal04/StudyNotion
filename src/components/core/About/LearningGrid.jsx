import React from 'react'
import HighlightText from '../HomePage/HighlightText';
import CTAButton from '../HomePage/CTAButton';


const LearningGridArray = [
    {
        order: -1,
        heading: "World-Class Learning for",
        highlightText: "Anyone, Anywhere",
        description:
            "Studynotion partners with more than 275+ leading universities and companies to bring flexible, affordable, job-relevant online learning to individuals and organizations worldwide.",
        BtnText: "Learn More",
        BtnLink: "/",
    },
    {
        order: 1,
        heading: "Curriculum Based on Industry Needs",
        description:
            "Save time and money! The Belajar curriculum is made to be easier to understand and in line with industry needs.",
    },
    {
        order: 2,
        heading: "Our Learning Methods",
        description:
            "Studynotion partners with more than 275+ leading universities and companies to bring",
    },
    {
        order: 3,
        heading: "Certification",
        description:
            "Studynotion partners with more than 275+ leading universities and companies to bring",
    },
    {
        order: 4,
        heading: `Rating "Auto-grading"`,
        description:
            "Studynotion partners with more than 275+ leading universities and companies to bring",
    },
    {
        order: 5,
        heading: "Ready to Work",
        description:
            "Studynotion partners with more than 275+ leading universities and companies to bring",
    },
];

const LearningGrid = () => {
    return (
        <div className='grid grid-cols-1 lg:grid-cols-4 mb-10 w-[80%] mx-auto text-left my-[90px]'>
            {
                LearningGridArray.map((card, index) => {
                    return (
                        <div key={index}
                            className={`${index === 0 && "lg:col-span-2"}
                ${card.order % 2 === 1 ? "bg-richblack-700" : "bg-richblack-800"}
                ${card.order === -1 && "!bg-transparent"}
                ${card.order === 3 && "lg:col-start-2"}`}>
                            {
                                card.order < 0 ?
                                    (<div className='p-4 pr-20 pt-0 flex flex-col gap-4'>
                                        <div className='font-semibold text-3xl text-richblack-5'>
                                            <h1>{card.heading} </h1>
                                            <HighlightText text={card.highlightText} />
                                        </div>

                                        <p className='text-richblack-300'>{card.description} </p>
                                        <div className='w-fit mt-8'>
                                            <CTAButton linkto={card.BtnLink} active={true}>
                                                {card.BtnText}
                                            </ CTAButton>
                                        </div>

                                    </div>) :
                                    (<div className='p-8 flex flex-col gap-9 h-[294px]'>
                                        <h1 className='text-richblack-5 text-base'>{card.heading}</h1>
                                        <p className='text-richblack-100 text-sm'>{card.description} </p>
                                    </div>)
                            }
                        </div>
                    )
                })
            }
        </div>
    )
}

export default LearningGrid
