import { instance as axiosInstance } from "@/lib/axios/axiosInstance";
import { baseURL } from "@/redux/api/base/baseApi";

export const getAllCustomers = async () => {
    return await axiosInstance({
        url: `${baseURL}/customer/getCustomers`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
    });
};
