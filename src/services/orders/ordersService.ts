import { instance as axiosInstance } from "@/lib/axios/axiosInstance";
import { baseURL } from "@/redux/api/base/baseApi";

export const getAllOrders = async () => {
    return await axiosInstance({
        url: `${baseURL}/orders`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
    });
};

export const createOrder = async (data: any) => {
    return await axiosInstance({
        url: `${baseURL}/orders`,
        method: "POST",
        data,
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
    });
};

export const updateOrder = async (id: string, data: any) => {
    return await axiosInstance({
        url: `${baseURL}/orders/${id}`,
        method: "PATCH",
        data,
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
    });
};
