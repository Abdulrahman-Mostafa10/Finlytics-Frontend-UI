import { useState } from "react";
import LeftScreen from "../components/leftScreen";
import { useNavigate } from "react-router-dom";
import BurgerMenu from "../components/burgerMenu";
import Button from "../components/button";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import type { RootState } from "../store";
import { setResetCode, requestPasswordReset } from "../store/slices/authSlice";

function VerifyReset() {
  const [code, setCode] = useState(Array(6).fill(""));
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  // pull reset email + request status from Redux
  const { resetEmail, resetRequestStatus } = useAppSelector(
    (state: RootState) => ({
      resetEmail: state.authentication.resetEmail,
      resetRequestStatus: state.authentication.resetRequestStatus,
    })
  );

 
  const handleChange = (value: string, index: number) => {
    // allow alphanumeric; store UPPERCASE per backend contract
    if (/^[A-Za-z0-9]?$/.test(value)) {
      const newCode = [...code];
      newCode[index] = value.toUpperCase();
      setCode(newCode);
      if (value && index < 5) {
        const nextInput = document.getElementById(`code-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  const handleVerify = () => {
    const otp = code.join("");
    if (otp.length !== 6) {
      alert("Please enter the full 6-character code.");
      return;
    }
    // Save OTP in Redux; backend validates during /reset-password call
    dispatch(setResetCode(otp));
    navigate("/reset");
  };

  const handleResend = async () => {
    if (!resetEmail) return navigate("/forget-password");
    await dispatch(requestPasswordReset(resetEmail));
    // Optionally: show a toast/snackbar, e.g., “Code resent”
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
          Verification code sent to <span className="font-medium">{resetEmail}</span>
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
          <button
            type="button"
            onClick={handleResend}
            className="text-blue-600 cursor-pointer hover:underline"
            disabled={resetRequestStatus === "loading"}
          >
            {resetRequestStatus === "loading" ? "Resending..." : "Resend Code"}
          </button>
        </p>

        <Button onClick={handleVerify} className="w-full max-w-sm py-3 ">
          Verify
        </Button>
      </div>
    </main>
  );
}

export default VerifyReset;
