import React from 'react'

const IconBtn = ({
    text,
    children,
    onClick,
    disabled,
    outline = false,
    customClasses,
    type
}) => {
    return (
        <button 
        className={`${outline ? "border border-yellow-50 bg-transparent": "bg-yellow-50"} flex gap-x-2
        ${customClasses} cursor-pointer text-richblack-900 font-semibold px-5 py-2 rounded-md`}
        type={type}
        onClick={onClick}
        disabled={disabled}
        >
            {
                children ? (
                    <>
                        <div className='flex gap-2 items-center'>
                        {children}
                        {text}
                        </div>
                    </>
                ) : (<span>{text}</span>)
            }
        </button>
    )
}

export default IconBtn
