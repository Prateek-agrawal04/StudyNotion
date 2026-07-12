import React, { useState } from 'react'
import { sidebarLinks } from '../../../data/dashboard-links'
import { logout } from '../../../services/operations/authAPI'
import { useDispatch, useSelector } from 'react-redux'
import SidebarLink from './SidebarLink'
import { VscSignOut } from "react-icons/vsc"
import { useNavigate } from 'react-router-dom'
import ConfirmationModal from '../../common/ConfirmationModal'

const Sidebar = () => {

    const { user, loading: profileLoading } = useSelector((state) => state.profile);
    const { loading: authLoading } = useSelector((state) => state.auth);
    const [confirmationModal, setConfirmationModal] = useState(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    if (authLoading || profileLoading) {
        return (
            <div className="spinner"></div>
        )
    }

    return (
        <>
            <div className='flex flex-col border-r-[1px] border-r-richblack-700 min-h-[calc(100vh-3.5rem)] bg-richblack-800 py-10 min-w-[222px] text-white'>
                <div className='flex flex-col border-b-[1px] border-b-richblack-600 pb-6'>
                    {
                        sidebarLinks.map((link) => {
                            if (link.type && user.accountType !== link.type) return null
                            return (
                                <SidebarLink key={link.id} link={link} iconName={link.icon} />
                            )
                        })
                    }
                </div>
                <div className='mt-6 flex flex-col'>
                    <SidebarLink
                        link={{
                            name: "Settings",
                            path: "/dashboard/settings",
                        }}
                        iconName={"VscSettingsGear"} />
                    <button 
                    onClick={
                        ()=> setConfirmationModal({
                            text1: "Are you sure?",
                            text2: "You will be logged out of your Account",
                            btn1Text: "Logout",
                            btn2Text: "Cancel",
                            btn1Handler: () => dispatch(logout(navigate)),
                            btn2Handler: () => setConfirmationModal(null),
                        })
                    } 
                    >
                        <div className='flex items-center gap-x-2 px-8 py-2 text-sm'>
                            <VscSignOut className='text-lg' />
                            <span>Logout</span>
                        </div>
                    </button>
                </div>
            </div>
            {confirmationModal && <ConfirmationModal modalData={confirmationModal} />}
        </>
    )
}

export default Sidebar
