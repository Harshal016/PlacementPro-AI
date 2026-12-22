import api from "./axios";

export const createOrder = async (plan) => {

    const response = await api.post(
        "/payment/create-order",
        { plan }
    );

    return response.data;
};

export const verifyPayment = async (data) => {

    const response = await api.post(
        "/payment/verify",
        data
    );

    return response.data;
};