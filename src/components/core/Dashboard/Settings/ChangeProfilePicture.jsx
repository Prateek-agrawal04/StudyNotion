import React, { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import IconBtn from '../../../common/IconBtn';
import { FiUpload } from 'react-icons/fi';
import { updateDisplayPicture } from '../../../../services/operations/settingsAPI';

const ChangeProfilePicture = () => {

  const { user } = useSelector((state) => state.profile);
  const { token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [previewSource, setPreviewSource] = useState(null);

  const fileInputRef = useRef(null);

  const handleClick = () => {
    fileInputRef.current.click();
  }

  const handleFileChange = (e)=> {
    const file = e.target.files[0];
    if(file){
      setImageFile(file);
      // previewFile(file);
    }
  }

  const previewFile = (file)=> {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = ()=> {
      setPreviewSource(reader.result);
    }
  }

  const handleFileUpload = () => {
    try {
      console.log("Uploading....");
      setLoading(true);
      const formData = new FormData();
      formData.append("displayPicture", imageFile);
      // console.log("FormData...", formData);
      dispatch(updateDisplayPicture(token, formData)).then(()=>{
        setLoading(false);
      });

    } catch (error) {
      console.log("ERROR MESSAGE - ", error.message)
    }
  }

  useEffect(()=>{
    if(imageFile){
      previewFile(imageFile)
    }
  }, [imageFile]);

  return (
    <div className='flex p-8 gap-4 rounded-md border-[1px] border-richblack-700 bg-richblack-800 text-richblack-5'>
      <img
        src={previewSource || user?.image}
        alt={`profile-${user?.firstName}`}
        className='aspect-square w-[70px] rounded-full object-cover'
      />
      <div className='space-y-2'>
        <p>Change Profile Picture</p>
        <div className='flex gap-3'>
          <input type="file"
            className='hidden'
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/png, image/gif, image/jpeg"
          />
          <button
            onClick={handleClick}
            disabled={loading}
            className='cursor-pointer rounded-md bg-richblack-700 py-2 px-5 font-semibold text-richblack-50' >
            Select
          </button>
          <IconBtn
            text={loading ? "Uploading..." : "Upload"}
            onClick={handleFileUpload} >
            {!loading && (
              <FiUpload className='text-lg text-richblack-900' />
            )}
          </ IconBtn>

        </div>
      </div>
    </div>
  )
}

export default ChangeProfilePicture
