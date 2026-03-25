const express = require('express');
const {
    getPosts,
    getPost,
    createPost,
    updatePost,
    deletePost
} = require('../controllers/postController');

const router = express.Router();

const { protect } = require('../middlewares/authMiddleware');

router
    .route('/')
    .get(getPosts)
    .post(protect, createPost);

router
    .route('/:slug')
    .get(getPost);

router
    .route('/:id')
    .put(protect, updatePost)
    .delete(protect, deletePost);

module.exports = router;
