import React from 'react'
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import IconBtn from '../../common/IconBtn';
import { BiEdit } from "react-icons/bi";

const MyProfile = () => {

  const { user } = useSelector((state) => state.profile);
  const navigate = useNavigate();
  return (
    <div className='text-richblack-5 flex flex-col gap-8'>
      <h1 className='mb-2 text-3xl font-medium text-richblack-5'>My Profile</h1>

      {/* section 1 */}
      <div className='flex gap-x-6 bg-richblack-800 p-8 rounded-md items-center'>
        <img src={user?.image} alt={`profile-${user?.firstName}`} className='aspect-square rounded-full w-[70px] object-cover'/>
        <div className='flex-1 text-base'>
          <span>{user?.firstName}</span>
          <span>{" "}</span>
          <span>{user?.lastName}</span>
          <p className='text-richblack-300 text-sm'>{user.email}</p>
        </div>
        <IconBtn onClick={() => { navigate("/dashboard/settings") }}>
          <div className='flex gap-3 items-center'>
            <BiEdit size={22} />
            <span>Edit</span>
          </div>
        </IconBtn>
      </div>

      {/* section 2 */}
      <div className='flex flex-col gap-y-4 bg-richblack-800 p-8 rounded-md'>
        <div className='flex justify-between w-full items-center'>
          <p className='text-base'>About</p>
          <IconBtn onClick={() => { navigate("/dashboard/settings") }}>
            <div className='flex gap-3 items-center'>
              <BiEdit size={22} />
              <span>Edit</span>
            </div>
          </IconBtn>
        </div>
        <p className='text-richblack-300 text-sm'> {user?.additionalDetails?.about ? user?.additionalDetails?.about : "Add something about yourself"} </p>
      </div>

      {/* section 3 */}
      <div className='flex flex-col gap-y-4 bg-richblack-800 p-8 rounded-md'>
        <div className='flex justify-between w-full items-center'>
          <p className='text-base'>Personal Details</p>
          <IconBtn onClick={() => { navigate("/dashboard/settings") }}>
            <div className='flex gap-3 items-center'>
              <BiEdit size={22} />
              <span>Edit</span>
            </div>
          </IconBtn>
        </div>
        <div className='grid grid-cols-2 gap-y-4'>
          {/* <div className='flex flex-col gap-4'> */}
            <div>
              <p className='text-richblack-600 text-sm'>First Name</p>
              <p>{user?.firstName}</p>
            </div>
            <div>
              <p className='text-richblack-600 text-sm'>Last Name</p>
              <p>{user?.lastName}</p>
            </div>
            <div>
              <p className='text-richblack-600 text-sm'>E Mail</p>
              <p>{user?.email}</p>
            </div>
            <div>
              <p className='text-richblack-600 text-sm'>Phone Number</p>
              <p>{user?.additionalDetails?.contactNumber ?? "Add Phone No."}</p>
            </div>
            <div>
              <p className='text-richblack-600 text-sm'>Gender</p>
              <p>{user?.additionalDetails?.gender ?? "Add Gender"}</p>
            </div>
            <div>
              <p className='text-richblack-600 text-sm'>Date of Birth</p>
              <p>{user?.additionalDetails?.dateOfBirth ?? "Add Date of Birth"}</p>
            </div>
          {/* </div> */}
        </div>
      </div>

    </div>
  )
}

export default MyProfile
