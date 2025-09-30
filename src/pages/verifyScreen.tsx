import { useEffect, useState } from "react";
import LeftScreen from "../components/leftScreen";
import { useNavigate } from "react-router-dom";
import BurgerMenu from "../components/burgerMenu";
import Button from "../components/button";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import type { RootState } from "../store";
import { signup, verifyEmail } from "../store/slices/authSlice";

function VerifyScreen() {
  const [code, setCode] = useState(Array(6).fill(""));
  const navigate = useNavigate();
  const dispatch = useAppDispatch(); 
  const {
    verifyEmailStatus,
    challengeToken,
    verificationToken,
    signupStatus,
    email,
    signupDetails,
  } = useAppSelector((state: RootState) => state.authentication); 

useEffect(() => {
  if (verifyEmailStatus === "succeeded") {
    // const user = JSON.parse(localStorage.getItem("signupDetails")!);
    // dispatch(signup({ ...user, verificationToken }));
    dispatch(signup({ ...signupDetails, verificationToken }));
  } else if (verifyEmailStatus === "failed") {
    alert("Invalid code, please try again");
  }
}, [verifyEmailStatus, dispatch, verificationToken]);

useEffect(() => {
  if (signupStatus === "succeeded") {
    navigate("/login");
  } else if (signupStatus === "failed") {
    alert("Signup failed, try again later");
  }
}, [signupStatus, navigate]);

  const handleChange = (value: string, index: number) => {
    if (/^[0-9]?$/.test(value)) {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);
      if (value && index < 5) {
        const nextInput = document.getElementById(`code-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  const handleVerify = () => {
    const otp = code.join("");
    if (otp.length < 6) {
      alert("Please enter the full 6-digit code.");
      return;
    }
    // const user = JSON.parse(localStorage.getItem("signupDetails")!);

    dispatch(
      verifyEmail({ email: signupDetails.email, code: otp, challengeToken: challengeToken })
    ); 
  };

  return (
    <main className="flex min-h-screen w-screen">
      <div className="hidden md:block md:w-1/2">
        <LeftScreen />
      </div>

      <div className="relative w-full md:w-1/2 flex flex-col items-center justify-center bg-white px-6 md:px-8 py-10">
        <div className="absolute left-4 top-4 md:hidden">
          <BurgerMenu
            items={[
              { label: "About", to: "/about" },
              { label: "Privacy", to: "/privacy" },
              { label: "Terms of use", to: "/terms" },
              { label: "FAQ", to: "/faq" },
            ]}
          />
        </div>

        <h1 className="text-2xl md:text-[36px] font-semibold tracking-tight mb-4 text-gray-900">
          Check your email
        </h1>
        <p className="text-gray-900 mb-5 text-center">
  Verification code sent to{" "}
  <span className="font-medium">{email}</span>
</p>

        <div className="flex gap-5 mt-10 mb-12">
          {code.map((digit, index) => (
            <input
              key={index}
              id={`code-${index}`}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              className="w-10 h-10 border border-gray-300 bg-gray-300 text-center text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              style={{ flexShrink: 0 }}
            />
          ))}
        </div>

        <p className="text-sm text-gray-600 mb-6 text-center">
          Didn’t receive code?{" "}
          <button className="text-blue-600 cursor-pointer hover:underline">
            Resend Code
          </button>
        </p>

        <Button onClick={handleVerify} className="w-full max-w-sm py-3 ">
          Verify
        </Button>
      </div>
    </main>
  );
}

export default VerifyScreen;
