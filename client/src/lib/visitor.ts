// lib/auth.ts
import {
  VisitCheckInFormDataType,
  VisitCheckOutFormDataType,
  VisitorFormDataType,
} from "@/types/Visitor";
import axios from "axios";
import axiosInstance from "./axios";

export const registerVisitor = async (visitorInfo: VisitorFormDataType) => {
  try {
    const res = await axiosInstance.post("/visitor", visitorInfo);

    return res.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorMessage =
        error.response?.data?.message || "Failed to register visitor";
      throw new Error(errorMessage);
    }
    throw new Error("An unexpected error occurred");
  }
};

export const checkInVisitor = async (
  visitDetails: VisitCheckInFormDataType
) => {
  try {
    const res = await axiosInstance.post("/check-in", visitDetails);

    return res.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorMessage =
        error.response?.data?.message || "Failed to register visitor";
      throw new Error(errorMessage);
    }
    throw new Error("An unexpected error occurred");
  }
};
export const checkOutVisitor = async (values: VisitCheckOutFormDataType) => {
  try {
    alert(JSON.stringify(values, null, 2));
    const res = await axiosInstance.post("/check-in/check-out", values);
    return res.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorMessage =
        error.response?.data?.message || "Failed to register visitor";
      throw new Error(errorMessage);
    }
    throw new Error("An unexpected error occurred");
  }
};

export const getVisitors = async (queries?: any) => {
  try {
    const res = await axiosInstance.get("/visitor", {
      params: queries,
    });

    return res.data; // You can return the user data or token here
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorMessage =
        error.response?.data?.message || "Failed to get visitors";

      throw new Error(errorMessage);
    }
    throw new Error("An unexpected error occurred");
  }
};

export const getVisitorById = async (visitorId?: string) => {
  try {
    const res = await axiosInstance.get("/visitor/getbyid", {
      params: { visitorId },
    });

    return res.data; // You can return the user data or token here
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorMessage =
        error.response?.data?.message || "Failed to get visitors";

      throw new Error(errorMessage);
    }
    throw new Error("An unexpected error occurred");
  }
};

export const getCheckIn = async (queries?: any) => {
  try {
    const res = await axiosInstance.get("/check-in", {
      params: queries,
    });

    return res.data; // You can return the user data or token here
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorMessage =
        error.response?.data?.message || "Failed to get visitors";

      throw new Error(errorMessage);
    }
    throw new Error("An unexpected error occurred");
  }
};
