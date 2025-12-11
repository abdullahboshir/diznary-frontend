
import { instance as axiosInstance } from '@/lib/axios/axiosInstance';
import { baseURL } from '@/redux/api/base/baseApi';

export const createPaymentIntent = async (amount: number, currency: string = 'usd') => {
    return await axiosInstance({
        url: `${baseURL}/payment/create-intent`,
        method: 'POST',
        data: { amount, currency },
        withCredentials: true,
    });
};
