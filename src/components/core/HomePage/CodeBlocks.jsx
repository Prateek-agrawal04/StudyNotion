import React from 'react';
import HighlightText from './HighlightText';
import CTAButton from './CTAButton';
import { FaArrowRight } from 'react-icons/fa';
import { TypeAnimation } from 'react-type-animation';

const CodeBlocks = ({ position, heading, subheading, ctabutton1, ctabutton2, codeblock, backgroundcolor, codecolor }) => {
    return (
        <div className={`flex ${position} justify-between gap-10 my-[61px]`}>
            {/* Section 1 */}
            <div className='w-[50%] flex flex-col gap-8'>
                {heading}
                <div className='text-richblack-300 font-bold text-base'>
                    {subheading}
                </div>
                <div className='flex flex-row gap-7 mt-7'>
                    <CTAButton active={ctabutton1.active} linkto={ctabutton1.linkto}>
                        <div className='flex flex-row gap-2 items-center'>
                            {ctabutton1.btntext}
                            <FaArrowRight />
                        </div>

                    </CTAButton>
                    <CTAButton active={ctabutton2.active} linkto={ctabutton2.linkto}>
                        {ctabutton2.btntext}
                    </CTAButton>
                </div>
            </div>
            {/* Section 2 */}
                <div className='flex flex-row w-[500px] text-[14px] h-fit py-4'>
                    {/* BG Color */}
                    <div className='flex flex-col w-[10%] text-center text-richblack-400 font-inter font-bold'>
                        <p>1</p>
                        <p>2</p>
                        <p>3</p>
                        <p>4</p>
                        <p>5</p>
                        <p>6</p>
                        <p>7</p>
                        <p>8</p>
                        <p>9</p>
                        <p>10</p>
                        <p>11</p>
                        <p>12</p>
                    </div>
                    <div className={`w-[90%] flex flex-col gap-2 font-bold font-mono ${codecolor} pr-2`}>
                        <TypeAnimation
                        sequence={[codeblock, 200, ""]}
                        repeat={Infinity}
                        cursor={true}
                        style={{
                            whiteSpace: "pre-line",
                            display: "block"
                        }}
                        omitDeletionAnimation= {true}
                        />
                    </div>
                </div>
        </div>
    )
}

export default CodeBlocks
