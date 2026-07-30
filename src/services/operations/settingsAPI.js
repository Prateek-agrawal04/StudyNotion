import { settingsEndpoints } from "../apis";
import { apiConnector } from "../apiconnector";
import toast from 'react-hot-toast';
import { setUser } from "../../slices/profileSlice";
import { logout } from "./authAPI";

const {
    UPDATE_DISPLAY_PICTURE_API,
    UPDATE_PROFILE_API,
    CHANGE_PASSWORD_API,
    DELETE_ACCOUNT_API
} = settingsEndpoints;

export function updateDisplayPicture(token, formData) {
    return async (dispatch) => {
        const toastId = toast.loading("Loading...");
        try {
            const response = await apiConnector("PUT",
                UPDATE_DISPLAY_PICTURE_API,
                formData,
                {
                    "Content-Type": "multipart/form-data",
                    Authorization: `Bearer ${token}`
                }
            );
            console.log("Update_Display_Picture_API API Response....", response);
            if (!response.data.success) {
                throw new Error(response.data.message)
            }
            toast.success("Display picture updated successfully");
            dispatch(setUser(response.data.data));
            localStorage.setItem("user", JSON.stringify(response.data.data));
        } catch (error) {
            console.log("UPDATE_DISPLAY_PICTURE_API API ERROR............", error);
            toast.error("Could not update Display Picture")
        }
        toast.dismiss(toastId);
    }
}

export function updateProfile(token, formData) {
    return async (dispatch) => {
        const toastId = toast.loading("Loading...");
        try {
            const response = await apiConnector("PUT",
                UPDATE_PROFILE_API,
                formData,
                {
                    Authorization: `Bearer ${token}`
                }
            );
            console.log("Update_Profile_API API Response....", response);
            if (!response.data.success) {
                throw new Error(response.data.message)
            }
            toast.success("Profile details updated successfully");

            dispatch(setUser(response.data.data));
            localStorage.setItem("user", JSON.stringify(response.data.data));
        } catch (error) {
            console.log("UPDATE_Profile_API API ERROR............", error.message);
            toast.error("Could not update profile details")
        }
        toast.dismiss(toastId);
    }
}

export async function updatePassword(token, formData) {
    const toastId = toast.loading("Loading...");
    try {
        const response = await apiConnector("PUT",
            CHANGE_PASSWORD_API,
            formData,
            {
                Authorization: `Bearer ${token}`
            }
        );
        console.log("CHANGE_PASSWORD_API API Response....", response);
        if (!response.data.success) {
            throw new Error(response.data.message)
        }
        toast.success("Password updated successfully");

    } catch (error) {
        console.log("UPDATE_Password_API API ERROR............", error.message);
        toast.error("Could not update password")
    }
    toast.dismiss(toastId);
}

export function deleteAccount(token, navigate) {
    return async (dispatch) => {
        const toastId = toast.loading("Loading...");
        try {
            const response = await apiConnector("DELETE",
                DELETE_ACCOUNT_API,
                null,
                {
                    Authorization: `Bearer ${token}`
                }
            );
            console.log("DELETE_ACCOUNT_API API Response....", response);
            if (!response.data.success) {
                throw new Error(response.data.message)
            }
            dispatch(logout(navigate))

            toast.success("Account Deleted Successfully");
            console.log(response.data);

        } catch (error) {
            console.log("DELETE_ACCOUNT_API API Error", error.message);
            toast.error("Could not delete account");
        }
        toast.dismiss(toastId);
    }
}