
import { instance as axiosInstance } from '@/lib/axios/axiosInstance';
import { baseURL } from '@/redux/api/base/baseApi';

export const initSSLCommerzPayment = async (data: {
    amount: number;
    product_name: string;
    cus_name: string;
    cus_email: string;
    cus_phone?: string;
}) => {
    // Expected response: { status: 'SUCCESS', GatewayPageURL: '...' } inside data
    return await axiosInstance({
        url: `${baseURL}/payment/sslcommerz-init`,
        method: 'POST',
        data,
        withCredentials: true,
    });
};
