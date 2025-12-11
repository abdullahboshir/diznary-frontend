
import { instance as axiosInstance } from '@/lib/axios/axiosInstance';
import { baseURL } from '@/redux/api/base/baseApi';

export const createProduct = async (data: any) => {
    return await axiosInstance({
        url: `${baseURL}/product/createProduct`,
        method: 'POST',
        data,
        withCredentials: true,
    });
};

export const getAllProducts = async () => {
    return await axiosInstance({
        url: `${baseURL}/product/getProducts`,
        method: 'GET',
        withCredentials: true,
    });
};
