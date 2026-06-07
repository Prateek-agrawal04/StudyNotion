import React, { useState } from 'react';
import { HomePageExplore } from '../../../data/homepage-explore';
import HighlightText from './HighlightText';
import CourseCard from './CourseCard';

const tabsName = [
    "Free",
    "New to coding",
    "Most popular",
    "Skills paths",
    "Career paths"
];

const ExploreMore = () => {

    const [currentTab, setCurrentTab] = useState(tabsName[0]);
    const [courses, setCourses] = useState(HomePageExplore[0].courses);
    const [currentCard, setCurrentCard] = useState(HomePageExplore[0].courses[0].heading);

    const setMyCards = (value) => {
        setCurrentTab(value);
        const result = HomePageExplore.filter((course) => course.tag === value);
        setCourses(result[0].courses);
        setCurrentCard(result[0].courses[0].heading);
    }

    return (
        <div className='flex flex-col items-center'>
            <div className='text-4xl font-semibold text-center'>
                Unlock the
                <HighlightText text={" Power of Code"} />
            </div>
            <p className='text-center text-[16px] mt-3 text-richblack-300'>
                Learn to build anything you can imagine
            </p>
            <div className='flex flex-row gap-4 mt-4 mb-24 rounded-full bg-richblack-800 p-1 items-center'>
                {
                    tabsName.map((element, index) => {
                        return (
                            <div className={`text-[16px] ${currentTab === element ? "bg-richblack-900 text-richblack-5 font-medium"
                                : "text-richblack-200 hover:text-richblack-5 hover:bg-richblack-700"} rounded-full px-7 py-2 cursor-pointer
                            transition-all duration-200`}
                                key={index}
                                onClick={() => { setMyCards(element) }}>
                                {element}
                            </div>
                        )
                    })
                }
            </div>
            <div className="hidden lg:block lg:h-[200px]"></div>
            <div className='flex flex-row gap-10 w-full justify-between -bottom-20 absolute'>
                {
                    courses.map((element, index) => {
                        return (
                            <CourseCard courseContent={element} key={index} isSelected={element?.heading === currentCard}
                                setCurrentCard={setCurrentCard} />
                        )
                    })
                }
            </div>
        </div>
    )
}

export default ExploreMore
