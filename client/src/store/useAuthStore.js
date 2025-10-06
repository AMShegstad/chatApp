import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import toast from 'react-hot-toast';

// UseAuthStore -> works like a class of authorization methods for the client to use

export const useAuthStore = create((set) => ({
    authUser:null,
    isSigningUp: false,
    isLoggingIn: false,
    isUpdatingProfile: false,
    isCheckingAuth:true,

    checkAuth: async() => {
        try {
            const res = await axiosInstance.get("/auth/check");
            set({ authUser: res.data });
        } catch (error) {
            console.log("Error in checkAuth: ", error.message);
            set({ authUser: null });
        } finally {
            set({ isCheckingAuth: false });
        }
    },

    signUp: async (data) => {
        //console.log("signup -> useAuthStore", data)
        set({ isSigningUp: true })

        try {
            const res = await axiosInstance.post("/auth/signup", data);
            set({ authUser: res.data });
            console.log("Signup successful, showing toast");
            toast.success("Account created successfully");
            
        } catch (error) {
            console.log("Signup error:", error);
            console.log("Error response:", error.response?.data);
            toast.error(error.response?.data?.message || "Failed to create account");
        } finally {
            set({ isSigningUp: false });
        }
    },

    logout: async () => {
        try {
            await axiosInstance.post("/auth/logout");
            set({ authUser: null });
            toast.success("Logged out successfully");
        } catch (error) {
            toast.error(error.response?.data?.message);
        }
    },

    login: async (data) => {
        console.log("login test");
        set({ isLoggingIn: true });
        try {
            const res = await axiosInstance.post("/auth/login", data);
            set({ authUser: res.data });
            toast.success("Logged in successfully");
        } catch (error) {
            toast.error(error.response.data.message);
        } finally {
            set({ isLoggingIn: false });
        }
    },

    updateProfile: async(data) => {
        console.log("updateProfile test");
        set({ isUpdatingProfile: true });
        try {

            const res = await axiosInstance.put("/auth/update-profile", data);
            set({ authUser: res.data });
            toast.success("Profile updated successfully");
        } catch (error) {
            console.log("error in update profile:", error);
            toast.error("error.response.data.message");
        } finally {
            set ({ isUpdatingProfile: false });
        }
    }
}))