import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { authService } from "../../service/authService";

/* ===== Existing thunks (unchanged) ===== */
export const sendVerificationCode = createAsyncThunk(
  "authentication/sendVerificationCode",
  async (email: string, { rejectWithValue }) => {
    try {
      return await authService.sendVerificationCode(email);
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Register failed");
    }
  }
);

export const verifyEmail = createAsyncThunk(
  "authentication/verifyEmail",
  async (
    payload: Parameters<typeof authService.verifyEmail>[0],
    { rejectWithValue }
  ) => {
    try {
      return await authService.verifyEmail(payload);
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Register failed");
    }
  }
);

export const signup = createAsyncThunk(
  "authentication/signup",
  async (
    payload: Parameters<typeof authService.signup>[0],
    { rejectWithValue }
  ) => {
    try {
      return await authService.signup(payload);
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Register failed");
    }
  }
);

export const login = createAsyncThunk(
  "authentication/login",
  async (
    payload: Parameters<typeof authService.login>[0],
    { rejectWithValue }
  ) => {
    try {
      return await authService.login(payload);
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Login failed");
    }
  }
);

export const refreshAccessToken = createAsyncThunk(
  "authentication/refreshAccessToken",
  async (_, { rejectWithValue }) => {
    try {
      return await authService.refresh();
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Refresh failed");
    }
  }
);

/* ===== NEW: password reset thunks (additive) ===== */
export const requestPasswordReset = createAsyncThunk(
  "authentication/requestPasswordReset",
  async (email: string, { rejectWithValue }) => {
    try {
      return await authService.requestResetPassword(email);
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data || "Password reset request failed"
      );
    }
  }
);

export const performPasswordReset = createAsyncThunk(
  "authentication/performPasswordReset",
  async (
    payload: Parameters<typeof authService.resetPassword>[0],
    { rejectWithValue }
  ) => {
    try {
      return await authService.resetPassword(payload);
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Reset password failed");
    }
  }
);

/* ===== Slice ===== */
const authSlice = createSlice({
  name: "authentication",
  initialState: {
    /* --- existing signup/login state (unchanged) --- */
    email: "",
    challengeToken: "",
    verificationToken: "",
    sendVerificationCodeStatus: "idle" as
      | "idle"
      | "loading"
      | "succeeded"
      | "failed",
    verifyEmailStatus: "idle" as "idle" | "loading" | "succeeded" | "failed",
    signupStatus: "idle" as "idle" | "loading" | "succeeded" | "failed",
    loginStatus: "idle" as "idle" | "loading" | "succeeded" | "failed",
    refreshStatus: "idle" as "idle" | "loading" | "succeeded" | "failed",
    user: null as null | {
      id: string;
      email: string;
      firstName: string;
      lastName: string;
      role: "user" | "admin";
    },
    accessToken: "",
    lastError: "",
    lastMessage: "",
    signupDetails: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    },

    /* --- NEW: password reset-only state --- */
    resetEmail: "",
    resetCode: "",
    resetRequestStatus: "idle" as "idle" | "loading" | "succeeded" | "failed",
    resetStatus: "idle" as "idle" | "loading" | "succeeded" | "failed",
    lastResetError: "",
  },
  reducers: {
    // existing
    resetAuthStatuses: (state) => {
      state.sendVerificationCodeStatus = "idle";
      state.verifyEmailStatus = "idle";
      state.signupStatus = "idle";
      state.loginStatus = "idle";
      state.refreshStatus = "idle";
      // NEW: reset-only
      state.resetRequestStatus = "idle";
      state.resetStatus = "idle";
      state.lastResetError = "";
    },
    setEmail: (state, action) => {
      state.email = action.payload;
    },
    setSignupDetails: (state, action) => {
      state.signupDetails = action.payload;
    },

    /* --- NEW: reset-only reducers --- */
    setResetEmail: (state, action: PayloadAction<string>) => {
      state.resetEmail = action.payload;
    },
    setResetCode: (state, action: PayloadAction<string>) => {
      state.resetCode = action.payload;
    },
    clearResetFlow: (state) => {
      state.resetEmail = "";
      state.resetCode = "";
      state.resetRequestStatus = "idle";
      state.resetStatus = "idle";
      state.lastResetError = "";
    },
  },
  extraReducers: (builder) => {
    builder
      /* ---- existing signup flow (unchanged) ---- */
      .addCase(sendVerificationCode.pending, (state) => {
        state.sendVerificationCodeStatus = "loading";
      })
      .addCase(sendVerificationCode.fulfilled, (state, action) => {
        state.challengeToken = action.payload.challengeToken;
        state.email = action.meta.arg;
        state.sendVerificationCodeStatus = "succeeded";
      })
      .addCase(sendVerificationCode.rejected, (state) => {
        state.sendVerificationCodeStatus = "failed";
      })

      .addCase(verifyEmail.pending, (state) => {
        state.verifyEmailStatus = "loading";
      })
      .addCase(verifyEmail.fulfilled, (state, action) => {
        // IMPORTANT: keep exactly as before so signup VerifyScreen keeps working
        state.verificationToken = action.payload.user.verificationToken;
        state.verifyEmailStatus = "succeeded";
      })
      .addCase(verifyEmail.rejected, (state) => {
        state.verifyEmailStatus = "failed";
      })

      .addCase(signup.pending, (state) => {
        state.signupStatus = "loading";
      })
      .addCase(signup.fulfilled, (state) => {
        state.signupStatus = "succeeded";
      })
      .addCase(signup.rejected, (state) => {
        state.signupStatus = "failed";
      })

      .addCase(login.pending, (state) => {
        state.loginStatus = "loading";
        state.lastError = "";
        state.lastMessage = "";
      })
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload.data.user;
        state.accessToken = action.payload.data.accessToken;
        state.loginStatus = "succeeded";
        state.lastMessage = action.payload.message || "Login successful";
      })
      .addCase(login.rejected, (state, action) => {
        state.loginStatus = "failed";
        state.lastError =
          (action.payload as any)?.message ||
          (action.payload as any)?.error ||
          (action.payload as string) ||
          "Login failed";
        state.lastMessage = "";
      })

      .addCase(refreshAccessToken.pending, (state) => {
        state.refreshStatus = "loading";
        state.lastError = "";
      })
      .addCase(refreshAccessToken.fulfilled, (state, action) => {
        state.accessToken = action.payload.accessToken;
        state.refreshStatus = "succeeded";
      })
      .addCase(refreshAccessToken.rejected, (state, action) => {
        state.refreshStatus = "failed";
        state.lastError =
          (action.payload as any)?.message ||
          (action.payload as string) ||
          "Refresh failed";
      })

      /* ---- NEW: password reset flow (additive, isolated) ---- */
      .addCase(requestPasswordReset.pending, (state) => {
        state.resetRequestStatus = "loading";
        state.lastResetError = "";
      })
      .addCase(requestPasswordReset.fulfilled, (state, action) => {
        state.resetRequestStatus = "succeeded";
        // Mirror email only in reset namespace (does NOT touch signup email)
        if (typeof action.meta.arg === "string") {
          state.resetEmail = action.meta.arg;
        }
      })
      .addCase(requestPasswordReset.rejected, (state, action) => {
        state.resetRequestStatus = "failed";
        state.lastResetError =
          (action.payload as any)?.message ||
          (action.payload as string) ||
          "Password reset request failed";
      })

      .addCase(performPasswordReset.pending, (state) => {
        state.resetStatus = "loading";
        state.lastResetError = "";
        state.lastMessage = ""; // clear any old success text
      })
      .addCase(performPasswordReset.fulfilled, (state, action) => {
        state.resetStatus = "succeeded";
        state.lastResetError = "";
        state.lastMessage =
          (action.payload as any)?.message ||
          "Password has been reset successfully";
      })
      .addCase(performPasswordReset.rejected, (state, action) => {
        state.resetStatus = "failed";
        state.lastMessage = ""; // clear success text
        state.lastResetError =
          (action.payload as any)?.message ||
          (action.payload as string) ||
          "Reset password failed";
      });
  },
});

export default authSlice.reducer;
export const {
  resetAuthStatuses,
  setEmail,
  setSignupDetails,
  // new
  setResetEmail,
  setResetCode,
  clearResetFlow,
} = authSlice.actions;
