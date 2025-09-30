import LeftScreen from "../components/leftScreen";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useEffect, useMemo, useState } from "react";
import googleicon from "../assets/googleicon.png";
import { useNavigate, Link } from "react-router-dom";
import type { FieldProps } from "formik";
import {
  EnvelopeIcon,
  EyeIcon,
  EyeSlashIcon,
  XMarkIcon,
} from "@heroicons/react/24/solid";
import BurgerMenu from "../components/burgerMenu";
import Button from "../components/button";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { login } from "../store/slices/authSlice";
import type { RootState } from "../store";

interface LoginValues {
  email: string;
  password: string;
  rememberMe: boolean;
}

const LoginSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email")
    .required("Required")
    .max(50, "Email must be at most 50 characters long")
    .matches(
      /^(?!.*\.\.)[A-Za-z0-9._%+-]+@[A-Za-z.-]+\.(com)$/,
      "Email must be a valid .com address"
    ),
  password: Yup.string().required("Required"),
  rememberMe: Yup.boolean(),
});

function Login() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { loginStatus, lastError } = useAppSelector(
    (s: RootState) => s.authentication
  );

  useEffect(() => {
    if (loginStatus === "succeeded") {
      navigate("/");
    }
  }, [loginStatus, navigate]);

  const [showPassword, setShowPassword] = useState(false);

  const initialValues = useMemo<LoginValues>(() => {
    let savedEmail = "";
    try {
      savedEmail = localStorage.getItem("loginEmail") || "";
    } catch {}
    return { email: savedEmail, password: "", rememberMe: !!savedEmail };
  }, []);

  const wrapperStyle = {
    width: "100%",
    height: "64px",
    backgroundColor: "#F9FAFB",
    border: "1px solid #D1D5DB",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    paddingTop: "14px",
    paddingBottom: "14px",
    paddingLeft: "16px",
    paddingRight: "16px",
    gap: "12px",
  } as const;

  const iconStyle = {
    width: 20,
    height: 20,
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
    <main className="flex min-h-screen font-inter">
      <div className="hidden md:block md:w-1/2">
        <LeftScreen />
      </div>

      {/* RIGHT */}
      <div className="relative w-full md:w-1/2 bg-white flex items-center justify-center p-6 lg:p-12 min-w-0">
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

        <div className="w-full max-w-md min-w-0">
          <h1 className="text-2xl sm:text-5xl font-semibold text-center leading-snug mb-5">
            Login
          </h1>

          {/* Google login */}
          <div className="flex justify-center">
            <button className="flex cursor-pointer items-center justify-center gap-2 w-56 h-16 px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 text-gray-600 font-medium text-base hover:bg-gray-100">
              <img src={googleicon} alt="Google" className="w-5 h-5 mr-2" />
              Login with Google
            </button>
          </div>

          <div className="flex items-center my-4">
            <hr className="flex-grow border-gray-300" />
            <span className="mx-2 text-gray-600 font-medium text-base w-55 text-center">
              OR LOGIN WITH EMAIL
            </span>
            <hr className="flex-grow border-gray-300" />
          </div>

          <Formik<LoginValues>
            enableReinitialize
            initialValues={initialValues}
            validationSchema={LoginSchema}
            onSubmit={(values) => {
              if (values.rememberMe) {
                try {
                  localStorage.setItem("loginEmail", values.email);
                } catch {}
              } else {
                try {
                  localStorage.removeItem("loginEmail");
                } catch {}
              }

              dispatch(
                login({ email: values.email, password: values.password })
              );
            }}
          >
            {({ errors, touched }) => (
              <Form className="space-y-6">
                {/* Email */}
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-900">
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
                          autoComplete="email"
                          style={{
                            border: "none",
                            backgroundColor: "transparent",
                            width: "100%",
                            height: "100%",
                            fontSize: "1rem",
                            lineHeight: "1.5rem",
                            outline: "none",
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
                    <div className="text-red-500 text-sm mt-1">
                      {errors.email}
                    </div>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-900">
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
                      autoComplete="current-password"
                      style={{
                        border: "none",
                        backgroundColor: "transparent",
                        width: "100%",
                        height: "100%",
                        fontSize: "1rem",
                        lineHeight: "1.5rem",
                        outline: "none",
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
                        <EyeSlashIcon className="w-5 h-5" />
                      ) : (
                        <EyeIcon className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  {errors.password && touched.password && (
                    <div className="text-red-500 text-sm mt-1">
                      {errors.password}
                    </div>
                  )}
                </div>

                <p className="text-[15px] text-gray-500 -mt-4">
                  We&apos;ll never share your details. See our Privacy Policy.
                </p>

                <div>
                  <div className="flex items-center justify-between mb-[10px]">
                    <label className="inline-flex items-center gap-2 text-[17px] text-gray-900">
                      <Field
                        type="checkbox"
                        name="rememberMe"
                        className="w-[17px] h-[17px] accent-blue-900"
                      />
                      Remember me
                    </label>

                    <Link
                      to="/forgetPassword"
                      className="text-blue-600 hover:underline"
                    >
                      Forgot Password?
                    </Link>
                  </div>

                  {loginStatus === "failed" && lastError && (
                    <div className="mb-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-red-700 text-sm">
                      {lastError}
                    </div>
                  )}

                  <Button
                    type="submit"
                    className="w-full h-16 text-[17px]"
                    disabled={loginStatus === "loading"}
                  >
                    {loginStatus === "loading" ? "Logging in..." : "Login"}
                  </Button>

                  <p className="text-[17px] mt-[10px] text-gray-500">
                    Not registered?{" "}
                    <button
                      type="button"
                      onClick={() => navigate("/signup")}
                      className="text-blue-600 cursor-pointer hover:underline"
                    >
                      Sign up
                    </button>
                  </p>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </main>
  );
}

export default Login;
