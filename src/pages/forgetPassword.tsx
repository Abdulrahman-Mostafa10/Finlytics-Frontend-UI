import LeftScreen from "../components/leftScreen";
import { EnvelopeIcon, XMarkIcon } from "@heroicons/react/24/solid";
import forgetPasswordIcon from "../assets/forgetpassword.png";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import type { FieldProps } from "formik";
import * as Yup from "yup";
import BurgerMenu from "../components/burgerMenu";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { requestPasswordReset, setResetEmail, clearResetFlow } from "../store/slices/authSlice";

interface ForgetPasswordValues {
  email: string;
}

const ForgotPasswordSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email")
    .required("Required")
    .max(50, "Email must be at most 50 characters long")
    .matches(
      /^(?!.*\.\.)[A-Za-z0-9._%+-]+@[A-Za-z.-]+\.(com)$/,
      "Email must be a valid .com address"
    ),
});

function ForgetPassword() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const resetRequestStatus = useAppSelector(
    (s) => s.authentication.resetRequestStatus
  );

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

  const handleSubmit = async (
    values: ForgetPasswordValues,
    { setSubmitting }: any
  ) => {
    try {
      // fresh reset flow and store email in Redux
      dispatch(clearResetFlow());
      dispatch(setResetEmail(values.email));

      const action = await dispatch(requestPasswordReset(values.email));
      if (requestPasswordReset.fulfilled.match(action)) {
        navigate("/verify-reset");
      } else {
        const msg =
          (action.payload as any)?.message ||
          (action.payload as string) ||
          "Password reset is not available or email invalid.";
        alert(msg);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen">
      <div className="hidden md:block md:w-1/2">
        <LeftScreen />
      </div>
      <div className="relative w-full md:w-1/2 bg-white flex items-center justify-center p-6 lg:p-12">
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

        <div className="w-full max-w-md min-w-0 text-center">
          <img
            src={forgetPasswordIcon}
            alt="Forgot Password"
            className="w-40 h-40 mx-auto mb-6"
          />
          <h1 className="text-4xl sm:text-5xl font-normal leading-snug mb-4">
            Forgot Password?
          </h1>
          <p className="text-gray-600 text-base mb-8">
            Enter the email address associated with your account to reset your
            password.
          </p>

          <Formik
            initialValues={{ email: "" }}
            validationSchema={ForgotPasswordSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => {
              const loading =
                isSubmitting || resetRequestStatus === "loading";

              return (
                <Form className="space-y-6">
                  <div>
                    <label className="block mb-1 text-sm font-medium text-gray-900">
                      Email Address
                    </label>

                    <Field name="email">
                      {({ field, form, meta }: FieldProps) => (
                        <div>
                          <div
                            style={wrapperStyle}
                            className={`${
                              meta.touched && meta.error
                                ? "ring-2 ring-red-500"
                                : "ring-0"
                            }`}
                          >
                            <EnvelopeIcon
                              style={iconStyle}
                              aria-hidden="true"
                            />
                            <input
                              {...field}
                              type="email"
                              placeholder="example@gmail.com"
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
                                onClick={() =>
                                  form.setFieldValue("email", "")
                                }
                                className="text-gray-400 hover:text-gray-600 focus:outline-none"
                                aria-label="Clear email"
                                style={{ flexShrink: 0 }}
                              >
                                <XMarkIcon className="w-5 h-5" />
                              </button>
                            )}
                          </div>
                          {meta.touched && meta.error && (
                            <div className="text-red-500 text-sm mt-1 text-left w-full">
                              {meta.error}
                            </div>
                          )}
                        </div>
                      )}
                    </Field>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full h-16 bg-[#091B6C] text-white font-medium text-[17px] rounded-lg flex items-center justify-center gap-2 hover:bg-blue-900 transition disabled:opacity-60"
                  >
                    {loading ? "Sending..." : "Confirm Email"}
                  </button>
                </Form>
              );
            }}
          </Formik>
        </div>
      </div>
    </main>
  );
}

export default ForgetPassword;
