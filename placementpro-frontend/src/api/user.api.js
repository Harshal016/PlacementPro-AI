import api from "./axios";

export const getCurrentUser = async () => {
    const response = await api.get("/auth/get-me");
    return response.data;
};