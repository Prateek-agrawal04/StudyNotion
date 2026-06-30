import React from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import HighlightText from '../components/core/HomePage/HighlightText';
import CTAButton from '../components/core/HomePage/CTAButton';
import Banner from '../assets/Images/banner.mp4';
import CodeBlocks from '../components/core/HomePage/CodeBlocks';
import TimeLineSection from '../components/core/HomePage/TimeLineSection';
import LearningLanguageSection from '../components/core/HomePage/LearningLanguageSection';
import InstructorSection from '../components/core/HomePage/InstructorSection';
import ExploreMore from '../components/core/HomePage/ExploreMore';
import Footer from '../components/common/Footer';

const Home = () => {
    return (
        <div>
            {/* Section 1 */}
            <div className='flex flex-col items-center justify-between relative mx-auto text-white w-11/12 max-w-maxContent'>

                <Link to={"/signup"} >
                    <div className='group rounded-full mx-auto bg-richblack-800 font-bold text-richblack-200 
                    transition-all duration-200 hover:scale-95 w-fit mt-16 p-1'>
                        <div className="flex flex-row items-center gap-2 px-10 py-1 transition-all duration-200
                        group-hover:bg-richblack-900 rounded-full">
                            <p>Become an Instructor</p>
                            <FaArrowRight />
                        </div>
                    </div>
                </Link>
                <div className='text-center text-4xl font-bold mt-7'>
                    Empower Your Future with
                    <HighlightText text={" Coding Skills"} />
                </div>
                <div className='w-[90%] mt-5  text-lg text-center text-richblack-300'>
                    With our online coding courses, you can learn at your own pace, from anywhere in the world, and get access to a wealth of resources, including hands-on projects, quizzes, and personalized feedback from instructors.
                </div>
                <div className='flex flex-row gap-7 mt-8'>
                    <CTAButton active={true} linkto={"/signup"}>
                        Learn More
                    </CTAButton>
                    <CTAButton active={false} linkto={"/login"}>
                        Book a Demo
                    </CTAButton>
                </div>
                <div className='shadow-blue-200 my-12'>
                    <video muted loop autoPlay>
                        <source src={Banner} type='video/mp4' />
                    </video>
                </div>
                {/* Code Section 1 */}
                <div>
                    <CodeBlocks position={"lg:flex-row"}
                        heading={
                            <div className='text-4xl font-semibold'>
                                Unlock your
                                <HighlightText text={" coding potential "} />
                                with our online courses
                            </div>
                        }
                        subheading={"Our courses are designed and taught by industry experts who have years of experience in coding and are passionate about sharing their knowledge with you."}
                        ctabutton1={{
                            btntext: "Try it Yourself",
                            linkto: "/signup",
                            active: true
                        }}
                        ctabutton2={{
                            btntext: "Learn More",
                            linkto: "/login",
                            active: false
                        }}
                        codeblock={`<!DOCTYPE html>\n<html>\n<head>\n<title>Example</title>\n<linkrel="stylesheet"href="styles.css">\n</head>\n<body>\n<h1><ahref="/">Header</a>\n</h1>\n<nav><ahref="one/">One</a><a href="two/">Two</a>\n<a href="three/">Three</a>\n</nav>`}
                        codecolor={"text-yellow-25"}
                    />
                </div>

                {/* Code Section 2 */}
                <div>
                    <CodeBlocks position={"lg:flex-row-reverse"}
                        heading={
                            <div className='text-4xl font-semibold flex flex-col'>
                                <div>
                                    Start
                                    <HighlightText text={" coding"} />
                                </div>
                                <HighlightText text={" in seconds"} />
                            </div>
                        }
                        subheading={"Go ahead, give it a try. Our hands-on learning environment means you'll be writing real code from your very first lesson."}
                        ctabutton1={{
                            btntext: "Continue Lesson",
                            linkto: "/signup",
                            active: true
                        }}
                        ctabutton2={{
                            btntext: "Learn More",
                            linkto: "/login",
                            active: false
                        }}
                        codeblock={`<!DOCTYPE html>\n<html>\n<head>\n<title>Example</title>\n<linkrel="stylesheet"href="styles.css">\n</head>\n<body>\n<h1><ahref="/">Header</a>\n</h1>\n<nav><ahref="one/">One</a><a href="two/">Two</a>\n<a href="three/">Three</a>\n</nav>`}
                        codecolor={"text-yellow-25"}
                    />
                </div>
                <ExploreMore />
            </div>

            {/* Section 2 */}
            <div className='flex flex-col bg-pure-greys-5 text-richblack-700 pb-20'>

                <div className='homepage_bg h-[333px]'>
                    <div className='h-[150px]'></div>
                    <div className='w-11/12 mx-auto max-w-maxContent'>
                        <div className='text-white flex flex-row justify-center gap-9'>
                            <CTAButton active={true} linkto={"/signup"}>
                                <div className='flex flex-row gap-3 items-center'>
                                    Explore Full Catalog
                                    <FaArrowRight />
                                </div>
                            </CTAButton>
                            <CTAButton active={false} linkto={"/login"}>
                                Learn More
                            </CTAButton>
                        </div>
                    </div>
                </div>
                <div className='w-11/12 max-w-maxContent flex flex-col mx-auto'>
                    <div className='flex flex-row gap-5 mb-10 mt-[100px]'>
                        <div className='font-semibold text-4xl'>
                            Get the skills you need for a
                            <HighlightText text={" job that is in demand"} />
                        </div>
                        <div className='flex flex-col justify-between gap-11 text-[16px] items-start'>
                            The modern StudyNotion is the dictates its own terms.
                            Today, to be a competitive specialist requires more than professional skills.
                            <CTAButton active={true} linkto={"/signup"}>
                                Learn More
                            </CTAButton>
                        </div>
                    </div>
                    <TimeLineSection />
                    <LearningLanguageSection />
                </div>

            </div>
            {/* Section 3 */}
            <div className='w-11/12 mx-auto flex flex-col gap-8 items-center text-white pt-16'>
                <InstructorSection />
                <h2 className='font-semibold text-4xl mt-10 text-center'>Review from other Learners</h2>
                {/* ReviewSlider */}
            </div>

            {/* Footer */}
            <Footer />
        </div>
    )
}

export default Home
