// lib/auth.ts
import { UserLoginCredentials, UserSignUpCredentials } from "@/types/user";
import logToConsole from "@/utils/logger";
import axios from "axios";
import axiosInstance from "./axios";

export const registerUser = async (UserInfo: UserSignUpCredentials) => {
  try {
    const res = await axiosInstance.post("/auth/register", UserInfo, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return res.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorMessage = error.response?.data?.message || "Failed to sign up";
      throw new Error(errorMessage);
    }
    throw new Error("An unexpected error occurred");
  }
};

export const loginUser = async (User: UserLoginCredentials) => {
  try {
    const res = await axiosInstance.post("/auth/login", User, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return res.data; // You can return the user data or token here
  } catch (error) {
    logToConsole(error);
    if (axios.isAxiosError(error)) {
      const errorMessage = error.response?.data?.message || "Failed to sign in";

      throw new Error(errorMessage);
    }
    throw new Error("An unexpected error occurred");
  }
};
