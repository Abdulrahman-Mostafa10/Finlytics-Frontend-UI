import LeftScreen from "../components/leftScreen";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useEffect, useState } from "react";
import googleicon from "../assets/googleicon.png";
import { useNavigate, Link } from "react-router-dom";
import type { FieldProps } from "formik";
import {
  UserIcon,
  EnvelopeIcon,
  EyeIcon,
  EyeSlashIcon,
  XMarkIcon,
} from "@heroicons/react/24/solid";
import BurgerMenu from "../components/burgerMenu";
import Button from "../components/button";
import type { RootState } from "../store";
import { sendVerificationCode, setSignupDetails } from "../store/slices/authSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";

interface SignUpValues {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const SignupSchema = Yup.object().shape({
  firstName: Yup.string()
    .matches(/^[A-Za-z\s'-]+$/, "First name can only contain letters")
    .min(2, "Too Short!")
    .max(50, "Too Long!")
    .required("Required"),
  lastName: Yup.string()
    .matches(/^[A-Za-z\s'-]+$/, "Last name can only contain letters")
    .min(2, "Too Short!")
    .max(50, "Too Long!")
    .required("Required"),
  email: Yup.string()
  .email("Please provide a valid email address") // same as Joi’s .email()
  .required("Email is required")
  .max(254, "Email must be at most 254 characters long") // RFC limit
  .matches(
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
    "Please provide a valid email address"
  ),

  password: Yup.string()
    .min(8, "Minimum 8 characters")
    .matches(/[A-Z]/, "At least one uppercase letter")
    .matches(/[a-z]/, "At least one lowercase letter")
    .matches(/[!@#$%^&*/(),.?":{}|<>]/, "At least one special character")
    .required("Required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Required"),
});

function SignUp() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const dispatch = useAppDispatch();
  const { sendVerificationCodeStatus } = useAppSelector(
    (state: RootState) => state.authentication
  ); //get status variable

  useEffect(() => {
    if (sendVerificationCodeStatus == "succeeded") {
      navigate("/verify");
    } else if (sendVerificationCodeStatus == "failed") {
      alert("Sign up failed. Try again");
    }
  }, [sendVerificationCodeStatus]); //if this variable changes check if conditions

  const wrapperStyle = {
    width: "100%",
    minHeight: "20px",
    backgroundColor: "#F9FAFB",
    border: "1px solid #D1D5DB",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    paddingTop: 6,
    paddingBottom: 6,
    paddingLeft: 16,
    paddingRight: 16,
    gap: 12.33,
  } as const;

  const iconStyle = {
    width: 13,
    height: 13,
    flexShrink: 0,
    color: "#6B7280",
  } as const;

  const PadlockIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 96 96" fill="currentColor" {...props}>
      <rect x="16" y="44" width="64" height="40" rx="12" />
      <path
        transform="translate(2 2)"
        d="M72 44v-8c0-14.36-11.64-26-26-26S20 21.64 20 36v8h10v-8c0-8.82 7.18-16 16-16s16 7.18 16 16v8h10z"
      />
      <rect x="45" y="58" width="6" height="18" rx="3" fill="#fff" />
    </svg>
  );

  return (
    <main className="flex h-screen isolate font-inter overflow-hidden">
      <div className="hidden md:block md:w-1/2">
        <LeftScreen />
      </div>

      <div className="relative w-full md:w-1/2 bg-white flex flex-col items-center justify-center p-6 pl-14 lg:p-12 lg:pl-19">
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

        <div className="max-w-[400px] min-w-0">
          <h1 className="text-2xl sm:text-4xl font-semibold text-center text-gray-900">
            Sign Up
          </h1>

          {/* Google signup */}
          <div className="flex justify-center">
            <button className="w-56 h-8 mt-[8px] mb-[10px] flex items-center cursor-pointer justify-between border border-gray-200 rounded-xl py-2.5 px-4 font-medium text-gray-600 bg-gray-50 hover:bg-gray-100">
              <img src={googleicon} alt="Google" className="w-4 h-4 mr-2" />
              Sign up with Google
            </button>
          </div>

          <div className="flex items-center my-0">
            <hr className="flex-grow border-gray-300" />
            <span className=" text-gray-600 font-medium text-xs w-44 text-center">
              OR CREATE ACCOUNT
            </span>
            <hr className="flex-grow border-gray-300" />
          </div>

          <Formik<SignUpValues>
            initialValues={{
              firstName: "",
              lastName: "",
              email: "",
              password: "",
              confirmPassword: "",
            }}
            validationSchema={SignupSchema}
            onSubmit={(values) => {
              const { confirmPassword, ...safeValues } = values;
              dispatch(setSignupDetails(safeValues));
              dispatch(sendVerificationCode(values.email)); //email goes to thunk then thunk calls the Backend API
            }}
          >
            {({ errors, touched }) => (
              <Form className="space-y-3">
                {/* First Name */}
                <div>
                  <label className="block text-xs font-medium text-gray-700">
                    First Name
                  </label>
                  <Field name="firstName">
                    {({ field, form }: FieldProps) => (
                      <div
                        style={wrapperStyle}
                        className={`${
                          errors.firstName && touched.firstName
                            ? "ring-2 ring-red-500"
                            : "ring-0"
                        }`}
                      >
                        <UserIcon style={iconStyle} aria-hidden="true" />
                        <input
                          {...field}
                          placeholder="Alex"
                          type="text"
                          style={{
                            border: "none",
                            background: "transparent",
                            width: "100%",
                            outline: "none",
                            fontSize: "0.875rem",
                          }}
                        />
                        {field.value && (
                          <button
                            type="button"
                            onClick={() => form.setFieldValue("firstName", "")}
                            className="text-gray-400 hover:text-gray-600 focus:outline-none"
                            aria-label="Clear first name"
                            style={{ flexShrink: 0 }}
                          >
                            <XMarkIcon className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                    )}
                  </Field>
                  {errors.firstName && touched.firstName && (
                    <div className="text-red-500 text-xs mt-1">
                      {errors.firstName}
                    </div>
                  )}
                </div>

                {/* Last Name */}
                <div>
                  <label className="block text-xs font-medium text-gray-700">
                    Last Name
                  </label>
                  <Field name="lastName">
                    {({ field, form }: FieldProps) => (
                      <div
                        style={wrapperStyle}
                        className={`${
                          errors.lastName && touched.lastName
                            ? "ring-2 ring-red-500"
                            : "ring-0"
                        }`}
                      >
                        <UserIcon style={iconStyle} aria-hidden="true" />
                        <input
                          {...field}
                          placeholder="Rondon"
                          type="text"
                          style={{
                            border: "none",
                            background: "transparent",
                            width: "100%",
                            outline: "none",
                            fontSize: "0.875rem",
                          }}
                        />
                        {field.value && (
                          <button
                            type="button"
                            onClick={() => form.setFieldValue("lastName", "")}
                            className="text-gray-400 hover:text-gray-600 focus:outline-none"
                            aria-label="Clear last name"
                            style={{ flexShrink: 0 }}
                          >
                            <XMarkIcon className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                    )}
                  </Field>
                  {errors.lastName && touched.lastName && (
                    <div className="text-red-500 text-xs mt-1">
                      {errors.lastName}
                    </div>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-medium text-gray-700">
                    Email Address
                  </label>
                  <Field name="email">
                    {({ field, form }: FieldProps) => (
                      <div
                        style={wrapperStyle}
                        className={`${
                          errors.email && touched.email
                            ? "ring-2 ring-red-500"
                            : "ring-0"
                        }`}
                      >
                        <EnvelopeIcon style={iconStyle} aria-hidden="true" />
                        <input
                          {...field}
                          type="email"
                          placeholder="example@gmail.com"
                          style={{
                            border: "none",
                            background: "transparent",
                            width: "100%",
                            outline: "none",
                            fontSize: "0.875rem",
                          }}
                        />
                        {field.value && (
                          <button
                            type="button"
                            onClick={() => form.setFieldValue("email", "")}
                            className="text-gray-400 hover:text-gray-600 focus:outline-none"
                            aria-label="Clear email"
                            style={{ flexShrink: 0 }}
                          >
                            <XMarkIcon className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                    )}
                  </Field>
                  {errors.email && touched.email && (
                    <div className="text-red-500 text-xs mt-1">
                      {errors.email}
                    </div>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label className="block text-xs font-medium text-gray-700">
                    Password
                  </label>
                  <div
                    style={wrapperStyle}
                    className={`${
                      errors.password && touched.password
                        ? "ring-2 ring-red-500"
                        : "ring-0"
                    }`}
                  >
                    <PadlockIcon style={iconStyle} aria-hidden="true" />
                    <Field
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="********"
                      style={{
                        border: "none",
                        background: "transparent",
                        width: "100%",
                        outline: "none",
                        fontSize: "0.875rem",
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="text-gray-500 focus:outline-none"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      style={{ flexShrink: 0 }}
                    >
                      {showPassword ? (
                        <EyeSlashIcon className="w-4 h-4" />
                      ) : (
                        <EyeIcon className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {errors.password && touched.password && (
                    <div className="text-red-500 text-xs mt-1">
                      {errors.password}
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-xs font-medium text-black">
                    Confirm Password
                  </label>
                  <div
                    style={wrapperStyle}
                    className={`${
                      errors.confirmPassword && touched.confirmPassword
                        ? "ring-2 ring-red-500"
                        : "ring-0"
                    }`}
                  >
                    <PadlockIcon style={iconStyle} aria-hidden="true" />
                    <Field
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="********"
                      style={{
                        border: "none",
                        background: "transparent",
                        width: "100%",
                        outline: "none",
                        fontSize: "0.875rem",
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((v) => !v)}
                      className="text-gray-500 focus:outline-none"
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                      style={{ flexShrink: 0 }}
                    >
                      {showConfirmPassword ? (
                        <EyeSlashIcon className="w-4 h-4" />
                      ) : (
                        <EyeIcon className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && touched.confirmPassword && (
                    <div className="text-red-500 text-xs mt-1">
                      {errors.confirmPassword}
                    </div>
                  )}
                </div>

                {/* Password rules */}
                <ul className="text-[9px] list-disc ml-[20px] text-black">
                  <li> Minimum length of 8 characters</li>
                  <li> Use at least 1 uppercase (A–Z) & 1 lowercase (a–z)</li>
                  <li> Use at least 1 special character (e.g., !, @, #, $)</li>
                </ul>

                {/* Submit */}

                <Button
                  type="submit"
                  className="w-full h-11 text-[16px] px-6 mb-0 mt-3"
                >
                  Sign-up
                </Button>
                <p className="text-center text-sm mb-0 text-gray-600">
                  Already have an account?{" "}
                  <Link to="/login" className="text-blue-600 hover:underline">
                    Log in
                  </Link>
                </p>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </main>
  );
}

export default SignUp;
