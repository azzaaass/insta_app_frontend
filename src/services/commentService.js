import api from "../api/axios";

const getComments = (postId) => {
    return api.get(`/posts/${postId}/comments`);
};

const createComment = (postId, data) => {
    return api.post(`/posts/${postId}/comments`, data);
};

const deleteComment = (commentId) => {
    return api.delete(`/comments/${commentId}`);
};

export default {
    getComments,
    createComment,
    deleteComment,
};