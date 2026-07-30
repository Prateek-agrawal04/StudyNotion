import { Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Navbar from "./components/common/Navbar";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import OpenRoute from "./components/core/Auth/OpenRoute";
import ForgotPassword from "./pages/ForgotPassword";
import UpdatePassword from "./pages/UpdatePassword";
import VerifyEmail from "./pages/VerifyEmail";
import About from "./pages/About";
import ContactUs from "./pages/ContactUs";
import MyProfile from "./components/core/Dashboard/MyProfile";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./components/core/Auth/PrivateRoute";
import Error from "./pages/Error"
import Settings from "./components/core/Dashboard/Settings";

function App() {
  return (
    <div className="w-screen min-h-screen font-inter bg-richblack-900 pt-14">
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={
          <OpenRoute >
            <Login />
          </OpenRoute>
        } />
        <Route path='/forgot-password' element={
          <OpenRoute >
            <ForgotPassword />
          </OpenRoute>
        } />
        <Route path='/update-password/:id' element={
          <OpenRoute >
            <UpdatePassword />
          </OpenRoute>
        } />
        <Route path='/signup' element={
          <OpenRoute>
            <SignUp />
          </OpenRoute>
        } />
        <Route path='/verify-email' element={
          <OpenRoute>
            <VerifyEmail />
          </OpenRoute>
        } />
        <Route path='/about' element={
          <About />
        } />
        <Route path='/contact' element={
          <ContactUs />
        } />
        <Route
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } >
          <Route path="dashboard/my-profile" element={<MyProfile />} />
          <Route path="dashboard/settings" element={<Settings />} />
        </Route>
        <Route path="*" element={
          <Error />
        } />
      </Routes>
    </div>
  );
}

export default App;
