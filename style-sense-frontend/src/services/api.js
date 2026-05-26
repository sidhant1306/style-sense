import axios from "axios";

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080",
})

api.interceptors.request.use(
    config => {
        const token = localStorage.getItem("token");
        if(token) {
            console.log("Attaching token to request:", token);
            config.headers["Authorization"] = `Bearer ${token}`;
        }
        return config;
    },
    error => {
        return Promise.reject(error);
    }
);
