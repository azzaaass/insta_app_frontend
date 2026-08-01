import api from "../api/axios";

const getPosts = () => {
    return api.get("/posts");
};

const getPost = (id) => {
    return api.get(`/posts/${id}`);
};

const createPost = (data) => {
    return api.post("/posts", data, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
};

const updatePost = (id, data) => {
    data.append("_method", "PUT");

    return api.post(`/posts/${id}`, data, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
};

const deletePost = (id) => {
    return api.delete(`/posts/${id}`);
};

const toggleLike = (postId) => {
    return api.post(`/posts/${postId}/like`);
};

export default {
    getPosts,
    getPost,
    createPost,
    updatePost,
    deletePost,
    toggleLike,
};