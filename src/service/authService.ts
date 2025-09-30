import api from "../utilities/api";
import { apiRoutes } from "../utilities/apiRoutes";

interface VerifyEmailPayload {
  email: string;
  code: string;
  challengeToken: string;
}

interface SignupPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  verificationToken: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

interface LoginResponse {
  success: true;
  message: string;
  data: {
    user: {
      id: string;
      email: string;
      firstName: string;
      lastName: string;
      role: "user" | "admin";
    };
    accessToken: string;
  };
}

interface RefreshResponse {
  success: true;
  message: string;
  accessToken: string;
}

/** ===== Password reset only (new) ===== */
interface RequestResetResponse {
  success: boolean;
  message: string;
}

interface PerformResetPayload {
  email: string;
  verificationCode: string; // 6-char, uppercase
  newPassword: string;
}

interface PerformResetResponse {
  success: boolean;
  message: string;
}
/** ===================================== */

const sendVerificationCode = async (email: string) => {
  const response = await api.post(apiRoutes.sendVerificationCode, { email });
  return response.data;
};

const verifyEmail = async (payload: VerifyEmailPayload) => {
  const response = await api.post(apiRoutes.verifyEmail, payload);
  return response.data;
};

const signup = async (payload: SignupPayload) => {
  const response = await api.post(apiRoutes.signup, payload);
  return response.data;
};

const login = async (payload: LoginPayload) => {
  const response = await api.post<LoginResponse>(
    apiRoutes.login,
    payload,
    { withCredentials: true }
  );
  return response.data;
};

const refresh = async (): Promise<RefreshResponse> => {
  const { data } = await api.post<RefreshResponse>(
    apiRoutes.refreshToken,
    {},
    { withCredentials: true }
  );
  return data;
};

/** ===== Password reset only (new) ===== */
const requestResetPassword = async (
  email: string
): Promise<RequestResetResponse> => {
  const response = await api.post<RequestResetResponse>(
    apiRoutes.requestResetPassword,
    { email }
  );
  return response.data;
};

const resetPassword = async (
  payload: PerformResetPayload
): Promise<PerformResetResponse> => {
  const response = await api.post<PerformResetResponse>(
    apiRoutes.resetPassword,
    payload
  );
  return response.data;
};
/** ===================================== */

export const authService = {
  sendVerificationCode,
  verifyEmail,
  signup,
  login,
  refresh,
  // new
  requestResetPassword,
  resetPassword,
};
