import api from "../api/axios";

const login = (data) => api.post("/login", data);

const register = (data) => api.post("/register", data);

const me = () => api.get("/me");

const logout = () => api.post("/logout");

export default {
    login,
    register,
    me,
    logout,
};