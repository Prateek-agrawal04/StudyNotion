import { apiConnector } from "../apiconnector";
import toast from 'react-hot-toast';
import { endpoints } from "../apis";
import { setLoading, setToken } from "../../slices/authSlice";
import { setUser } from "../../slices/profileSlice";
import { resetCart } from "../../slices/cartSlice";

const {
    SENDOTP_API,
    SIGNUP_API,
    LOGIN_API,
    RESETPASSTOKEN_API,
    RESETPASSWORD_API,
} = endpoints;

export function signUp({
    firstName,
    lastName,
    email,
    password,
    confirmPassword,
    accountType,
    otp,
    navigate,
}) {
    return async (dispatch) => {
        dispatch(setLoading(true));
        const toastId = toast.loading("Loading...");
        try {
            const response = await apiConnector("POST", SIGNUP_API, {
                firstName,
                lastName,
                email,
                password,
                confirmPassword,
                accountType,
                otp,
            });

            console.log("SignUp API Response...", response);
            if(!response.data.success){
                throw new Error(response.data.message);
            }

            toast.success("SignUp Successful");
            navigate("/login");

        } catch (error) {
            console.log("Error Signing Up user...", error);
            toast.error("SignUp Failed");
            navigate("/signup")
        }
        dispatch(setLoading(true));
        toast.dismiss(toastId);
    }
}

export function sendOtp(email, navigate) {
    return async (dispatch) => {
        dispatch(setLoading(true));
        const toastId = toast.loading("Loading...");
        try {
            const response = await apiConnector("POST", SENDOTP_API, { email });
            console.log("Send OTP API Response....", response);

            if (!response.data.success) {
                throw new Error(response.data.message)
            }

            toast.success("OTP sent successfully");
            navigate("/verify-email");
        } catch (error) {
            console.log("Send OTP API Error...", error);
            toast.error("Could not send OTP");
        }
        dispatch(setLoading(false));
        toast.dismiss(toastId);
    }
}

export function login(email, password, navigate) {
    return async (dispatch) => {
        const toastId = toast.loading("Loading...");
        dispatch(setLoading(true));

        try {
            const response = await apiConnector("POST", LOGIN_API, {
                email, password,
            });

            console.log("LOGIN API Response....", response);

            if (!response.data.success) {
                throw new Error(response.data.message);
            }

            toast.success("Login Successful");
            dispatch(setToken(response.data.token));

            const userImage = response.data?.user?.image ? response.data.user.image :
                `https://api.dicebear.com/5.x/initials/svg?seed=${response.data.user.firstName} ${response.data.user.lastName}`

            dispatch(setUser({ ...response.data.user, image: userImage }));
            localStorage.setItem("token", JSON.stringify(response.data.token));
            localStorage.setItem("user", JSON.stringify({ ...response.data.user, image: userImage }));

            navigate("/dashboard/my-profile");

        } catch (error) {
            console.log("LOGIN API ERROR......", error);
            toast.error(error.response?.data.message ? error.response?.data?.message : "Login Failed");
        }

        dispatch(setLoading(false));
        toast.dismiss(toastId);
    }
}

export function getPasswordResetToken(email, setEmailSent) {
    return async (dispatch) => {
        dispatch(setLoading(true));
        try {
            const response = await apiConnector("POST", RESETPASSTOKEN_API, { email });

            console.log("Reset Password Token Response", response);

            if (!response.data.success) {
                throw new Error(response.data.message);
            }

            toast.success("Reset Email Sent");
            setEmailSent(true);

        } catch (error) {
            console.log("Reset Password Token Error");
            toast.error("failed to send reset password email")
        }
        dispatch(setLoading(false));
    }
}

export function resetPassword(newPassword, confirmNewPassword, token) {
    return async (dispatch) => {
        dispatch(setLoading(true));
        try {
            const response = await apiConnector("POST", RESETPASSWORD_API, {
                password: newPassword, confirmPassword: confirmNewPassword, token
            });

            console.log("RESET Password response....", response);

            if (!response.data.success) {
                throw new Error(response.data.message);
            }

            toast.success("Password reset has been successfull");
        } catch (error) {
            console.log("Error resetting password", error);
            toast.error("Unable to reset password");
        }
        dispatch(setLoading(false));
    }
}

export function logout(navigate) {
    return (dispatch) => {
        dispatch(setToken(null));
        dispatch(setUser(null));
        dispatch(resetCart());

        localStorage.removeItem("token")
        localStorage.removeItem("user")

        toast.success("Logged Out");
        navigate("/")
    }
}