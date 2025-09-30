import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/landingPage";
import LeftScreen from "./components/leftScreen";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import Verify from "./pages/verifyScreen";
import ResetPassword from "./pages/resetPassword";
import ForgetPassword from "./pages/forgetPassword";
import GlowUp from "./pages/GlowUp";
import MonthlySpending from "./pages/MonthlySpending";
import Dependents from "./pages/dependents";
import Assets from "./pages/assets";
import Hobbies from "./pages/hobbies";
import Chat from "./pages/chat";
import FinAI from "./pages/FinAi";
import VerifyReset from "./pages/verifyReset";
import ProfileBackgroundOnly from "./pages/profileBackgroundOnly";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/left" element={<LeftScreen />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/login" element={<Login />} />
      <Route path="/verify" element={<Verify />} />
      <Route path="/reset" element={<ResetPassword />} />
      <Route path="/forgetPassword" element={<ForgetPassword />} />
      <Route path="/profile/background" element={<ProfileBackgroundOnly />} />
      <Route path="/glowup" element={<GlowUp />} />
      <Route path="/spending" element={<MonthlySpending />} />
      <Route path="/dependents" element={<Dependents />} />
      <Route path="/assets" element={<Assets />} />
      <Route path="/hobbies" element={<Hobbies />} />
      <Route path="/chat" element={<Chat />} />
      <Route path="/finai" element={<FinAI />} />
      <Route path="/verify-reset" element={<VerifyReset/>} />
      <Route path="/profile/background" element={<ProfileBackgroundOnly />} />

    </Routes>
    
  );
}

export default App;
