import api from "../api/axios";

const getUsers = () => api.get("/users");

const getMe = () => api.get("/me");

const getUserPosts = (userId) => api.get(`/users/${userId}/posts`);

export default {
    getUsers,
    getMe,
    getUserPosts,
};