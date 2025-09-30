import { useEffect, useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import LeftScreen from "../components/leftScreen";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import BurgerMenu from "../components/burgerMenu";
import Button from "../components/button";

import { useAppDispatch, useAppSelector } from "../store/hooks";
import type { RootState } from "../store";
import {
  performPasswordReset,
} from "../store/slices/authSlice";

interface ResetPasswordFormValues {
  newPassword: string;
  confirmPassword: string;
}

function ResetPassword() {
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate();

  const dispatch = useAppDispatch();
  const { resetEmail, resetCode, resetStatus, lastResetError, lastMessage } =
    useAppSelector((s: RootState) => s.authentication);

  useEffect(() => {
    if (resetStatus === "succeeded" && lastMessage) {
      const timer = setTimeout(() => {
        navigate("/login");
      }, 3000);
      return () => clearTimeout(timer); // cleanup
    }
  }, [resetStatus, lastMessage, navigate]);

  const initialValues: ResetPasswordFormValues = {
    newPassword: "",
    confirmPassword: "",
  };

  const validationSchema = Yup.object<ResetPasswordFormValues>({
    newPassword: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
      .matches(/[a-z]/, "Password must contain at least one lowercase letter")
      .matches(
        /[!@#$%^&*]/,
        "Password must contain at least one special character"
      )
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("newPassword")], "Passwords must match")
      .required("Confirm Password is required"),
  });

  const handleSubmit = async (
    values: ResetPasswordFormValues,
    { setSubmitting }: any
  ) => {
    try {
      if (!resetEmail) {
        navigate("/forgetpassword");
        return;
      }
      if (!resetCode) {
        navigate("/verify-reset");
        return;
      }

      await dispatch(
        performPasswordReset({
          email: resetEmail,
          verificationCode: resetCode,
          newPassword: values.newPassword,
        })
      );
      // Do not navigate/alert here. The UI shows the message and the useEffect redirects after 3s.
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen">
      <div className="hidden md:block md:w-1/2 h-auto">
        <LeftScreen />
      </div>

      <div className="relative flex w-full md:w-1/2 items-center justify-center bg-white py-8 px-6">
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

        <div className="w-full max-w-md">
          <h1 className="text-2xl sm:text-3xl font-semibold text-center text-gray-900">
            Reset Password
          </h1>

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched, isSubmitting }) => (
              <Form className="mt-8 flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-sm sm:text-base font-medium text-gray-900">
                    New Password
                  </label>
                  <div className="relative">
                    <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-600">
                      <Lock size={18} />
                    </span>
                    <Field
                      type={showNew ? "text" : "password"}
                      name="newPassword"
                      placeholder="New Password"
                      className={`w-full rounded-md border bg-gray-100 pl-10 pr-10 py-2.5 sm:py-3 text-sm sm:text-base focus:outline-none ${
                        errors.newPassword && touched.newPassword
                          ? "border-red-500 ring-1 ring-red-500"
                          : "border-gray-300"
                      }`}
                    />

                    <span
                      className="absolute inset-y-0 right-3 flex items-center cursor-pointer text-gray-600"
                      onClick={() => setShowNew(!showNew)}
                    >
                      {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                    </span>
                  </div>
                  <ErrorMessage
                    name="newPassword"
                    component="div"
                    className="text-red-600 text-sm"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm sm:text-base font-medium text-gray-900">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-600">
                      <Lock size={18} />
                    </span>
                    <Field
                      type={showConfirm ? "text" : "password"}
                      name="confirmPassword"
                      placeholder="Confirm Password"
                      className={`w-full rounded-md border bg-gray-100 pl-10 pr-10 py-2.5 sm:py-3 text-sm sm:text-base focus:outline-none ${
                        errors.confirmPassword && touched.confirmPassword
                          ? "border-red-500 ring-1 ring-red-500"
                          : "border-gray-300"
                      }`}
                    />

                    <span
                      className="absolute inset-y-0 right-3 flex items-center cursor-pointer text-gray-600"
                      onClick={() => setShowConfirm(!showConfirm)}
                    >
                      {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                    </span>
                  </div>
                  <ErrorMessage
                    name="confirmPassword"
                    component="div"
                    className="text-red-600 text-sm"
                  />
                </div>

                <ul className="list-disc pl-5 text-xs sm:text-sm text-gray-900 space-y-1">
                  <li>Minimum length of 8 characters</li>
                  <li>
                    Use at least 1 upper case letter (A–Z) & 1 lower case letter
                    (a–z)
                  </li>
                  <li>Use at least 1 special character (e.g., !, @, #, $)</li>
                </ul>

                <Button
                  type="submit"
                  className="w-full mt-6 py-2.5 sm:py-3 "
                  disabled={
                    isSubmitting ||
                    resetStatus === "loading" ||
                    resetStatus === "succeeded"
                  }
                >
                  {resetStatus === "loading" || resetStatus === "succeeded"
  ? "Resetting..."
  : "Reset Password"}
                </Button>

                {resetStatus === "failed" && lastResetError && (
                  <div className="mt-3 rounded border border-red-300 bg-red-50 px-3 py-2 text-red-700 text-sm text-center">
                    {lastResetError}
                  </div>
                )}

                {resetStatus === "succeeded" && lastMessage && (
                  <div className="mt-3 rounded border border-green-300 bg-green-50 px-3 py-2 text-green-700 text-sm text-center">
                    {lastMessage} <br />
                    Redirecting to login...
                  </div>
                )}
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </main>
  );
}

export default ResetPassword;
