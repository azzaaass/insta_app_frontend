import api from "../api/axios";

const getUsers = () => api.get("/users");

export default {
    getUsers,
};