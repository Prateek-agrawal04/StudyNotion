import React, { useRef, useState } from 'react'
import { AiOutlineCaretDown } from 'react-icons/ai';
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../../services/operations/authAPI';
import { Link, useNavigate } from 'react-router-dom';
import { VscDashboard, VscSignOut } from 'react-icons/vsc';
import useOnClickOutside from '../../../hooks/useOnClickOutside';

const ProfileDropDown = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.profile);
  const [open, setOpen] = useState(false)
  const ref = useRef(null);

  useOnClickOutside(ref, () => setOpen(false));

  if (!user) return null;

  return (
    <button className='relative' onClick={() => setOpen((prev) => !prev)} ref={ref}>
      <div className='flex gap-1 items-center'>
        <img src={user?.image} alt={`profile-${user?.firstName}`} className='w-[30px] h-[30px] rounded-full' />
        <AiOutlineCaretDown className='text-richblack-100 text-sm' />
      </div>
      {open && (
        <div
          className='absolute flex flex-col top-[118%] right-[0] z-[1000] bg-richblack-800 divide-y-[1px] divide-richblack-700 rounded-md text-richblack-100 border-[1px] border-richblack-700'>
          <Link to="/dashboard/my-profile">
            <div className='flex gap-x-1 items-center text-sm hover:bg-richblack-700 hover:text-richblack-25 py-[10px] px-[12px]'>
              <VscDashboard className="text-lg" />
              Dashboard
            </div>
          </Link>
          <div onClick={() => {
            dispatch(logout(navigate))
          }}
            className='py-[10px] px-[12px] flex items-center text-sm gap-x-1 hover:bg-richblack-700 hover:text-richblack-25'>
            <VscSignOut className="text-lg" />
            Logout
          </div>
        </div>
      )}
    </button>
  )
}

export default ProfileDropDown
