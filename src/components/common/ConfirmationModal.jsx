import React from 'react'
import IconBtn from './IconBtn'

const ConfirmationModal = ({ modalData }) => {
    return (
        <div className='grid place-items-center fixed inset-0 bg-white bg-opacity-10 backdrop-blur-sm z-[1000] !mt-0 overflow-auto'>
            <div className='text-white p-6 rounded-lg bg-richblack-800 border border-richblack-400'>
                <p className='text-2xl font-semibold text-richblack-5'>
                    {modalData.text1}
                </p>
                <p className='mt-3 mb-5 leading-6 text-richblack-200'>
                    {modalData.text2}
                </p>
                <div className='flex items-center gap-x-4'>
                    <IconBtn
                        text={modalData?.btn1Text}
                        onClick={modalData?.btn1Handler} />
                    <button onClick={modalData?.btn2Handler}
                        className='rounded-md cursor-pointer bg-richblack-200 py-[8px] px-[20px] font-semibold text-richblack-900' >
                        {modalData?.btn2Text} </button>
                </div>
            </div>
        </div>
    )
}

export default ConfirmationModal
