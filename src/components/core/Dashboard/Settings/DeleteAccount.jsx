import React, { useState } from 'react'
import { FiTrash2 } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux';
import { deleteAccount } from '../../../../services/operations/settingsAPI';
import ConfirmationModal from '../../../common/ConfirmationModal';
import { useNavigate } from 'react-router-dom';

const DeleteAccount = () => {

    const { token } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [confirmationModal, setConfirmationModal] = useState(null);

    const handleDeleteAccount = ()=> {
        try {
            dispatch(deleteAccount(token, navigate));
        } catch (error) {
            console.log("Error deleting account", error.message)
        }
    }
    return (
        <div>
        <div className='bg-pink-900 flex p-6 gap-4 rounded-md border-[1px] border-pink-700'>
            <div className='bg-pink-700 rounded-full h-14 w-14 flex justify-center items-center'>
                <FiTrash2 className="text-3xl text-pink-200" />
            </div>
            <div className='flex flex-col gap-2'>
                <p className='text-lg font-semibold text-richblack-5'>Delete Account</p>
                <div className='text-pink-25 w-4/5'>
                    <p className='mb-1'>Would you like to delete account?</p>
                    <p>This account may contain Paid Courses. Deleting your account is
                        permanent and will remove all the contain associated with it.</p>
                </div>
                <button
                    onClick= {
                        ()=> {
                            setConfirmationModal({
                                text1: 'Are you sure ?',
                                text2: 'Your account will be permanently deleted',
                                btn1Text: "Delete Account",
                                btn2Text: "Cancel",
                                btn1Handler: handleDeleteAccount,
                                btn2Handler: ()=> setConfirmationModal(null)
                            })
                        }
                    }
                    className='cursor-pointer italic text-pink-300 text-left w-fit'>
                    I want to delete my account.
                </button>
            </div>
        </div>
        {confirmationModal && < ConfirmationModal modalData={confirmationModal} /> }
        </div>
    )
}

export default DeleteAccount
