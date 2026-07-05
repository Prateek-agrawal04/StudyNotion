import React from 'react'
import HighlightText from '../components/core/HomePage/HighlightText'
import BannerImage1 from '../assets/Images/aboutus1.webp'
import BannerImage2 from '../assets/Images/aboutus2.webp'
import BannerImage3 from '../assets/Images/aboutus3.webp'
import FoundingStory from '../assets/Images/FoundingStory.png'
import Quote from '../components/core/About/Quote'
import StatsComponent from '../components/core/About/StatsComponent'
import LearningGrid from '../components/core/About/LearningGrid'
import ContactFormSection from '../components/core/About/ContactFormSection'
import Footer from '../components/common/Footer'

const About = () => {
    return (
        <div className= ' text-white'>
            {/* section 1 */}
            <section className='bg-richblack-800 pt-[100px]'>
                <div className='relative w-[80%] mx-auto flex flex-col items-center pb-60'>

                    <header className='w-[80%] mx-auto'>
                        <p className='text-richblack-200 mb-10 text-center'>About us</p>
                        <div className='font-semibold text-richblack-5 text-3xl mb-10 text-center'>Driving Innovation in Online Education for a
                            <HighlightText text={" Brighter Future"} />
                        </div>
                        <p className='text-richblack-300 pb-14 text-center'>Studynotion is at the forefront of driving innovation in online education.
                            We're passionate about creating a brighter future by offering cutting-edge courses,
                            leveraging emerging technologies, and nurturing a vibrant learning community.
                        </p>
                    </header>
                    <div className='absolute flex justify-between w-full bottom-0 translate-y-[30%]'>
                        <img src={BannerImage1} alt="aboutus1" />
                        <img src={BannerImage2} alt="aboutus2" />
                        <img src={BannerImage3} alt="aboutus3" />
                    </div>
                </div>
            </section>

            {/* section 2 */}
            <section className='border-b-[1px] border-richblack-700 pt-[90px]'>
                <div className='w-[64%] mx-auto py-[90px]'>
                    <Quote />
                </div>
            </section>

            {/* section 3 */}
            <section>
                <div className='flex flex-col w-[80%] mx-auto my-24 gap-28'>
                    <div className='flex flex-row justify-between items-center'>
                        <div className='w-[45%] text-left text-md text-richblack-300 flex flex-col gap-4'>
                            <h1 className='font-semibold text-3xl mb-1 text-transparent 
                            bg-clip-text bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCB045]'>Our Founding Story</h1>
                            <p>Our e-learning platform was born out of a shared vision and passion for transforming education.
                                It all began with a group of educators, technologists, and lifelong learners who recognized the
                                need for accessible, flexible, and high-quality learning opportunities in a rapidly evolving digital world.
                            </p>
                            <p>As experienced educators ourselves, we witnessed firsthand the limitations and challenges of traditional education systems.
                                We believed that education should not be confined to the walls of a classroom or restricted by geographical boundaries.
                                We envisioned a platform that could bridge these gaps and empower individuals from all walks of life to unlock their full potential.
                            </p>
                        </div>
                        <div className='w-[40%]'>
                            <img src={FoundingStory} alt="FoundingStory" />
                        </div>
                    </div>
                    <div className='flex justify-between'>
                        <div className='w-[40%] text-left text-md text-richblack-300 flex flex-col gap-2'>
                            <h1 className='font-semibold text-3xl mb-2
                            text-transparent bg-clip-text bg-gradient-to-r from-[#E65C00] to-[#F9D423]'>Our Vision</h1>
                            <p>With this vision in mind, we set out on a journey to create an e-learning platform that would revolutionize the way people learn. 
                                Our team of dedicated experts worked tirelessly to develop a robust and intuitive platform that combines 
                                cutting-edge technology with engaging content, fostering a dynamic and interactive learning experience.
                            </p>
                        </div>
                        <div className='w-[40%] text-left text-md text-richblack-300 flex flex-col gap-2'>
                            <div className='font-semibold text-3xl mb-2'>
                                <HighlightText text={" Our Mission"} />
                            </div>
                            <p>our mission goes beyond just delivering courses online. We wanted to create a vibrant community of 
                                learners, where individuals can connect, collaborate, and learn from one another. 
                                We believe that knowledge thrives in an environment of sharing and dialogue, and 
                                we foster this spirit of collaboration through forums, live sessions, and networking opportunities.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* section 4 */}
            <StatsComponent />

            {/* section 5 */}
            <section className='flex flex-col gap-5 justify-center items-center'>
                <LearningGrid />
                < ContactFormSection />
            </section>
            <section>
                <h2 className='font-semibold text-4xl mt-10 text-center'>Review from other Learners</h2>
                {/* ReviewSlider */}
            </section>
            <Footer />
        </div>
    )
}

export default About
