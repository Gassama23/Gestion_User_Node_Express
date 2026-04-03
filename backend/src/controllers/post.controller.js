import mongoose from "mongoose";
import { Post } from "../models/post.model.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

const createPost = asyncHandler(async (req, res) => {
    const { name, description, age } = req.body;

    if (!name || !description || age === undefined) {
        throw new ApiError(400, "All fields are required");
    }

    const post = await Post.create({ name, description, age });

    res.status(201).json({
        success: true,
        message: "Post created successfully",
        data: post,
    });
});

const getPosts = asyncHandler(async (req, res) => {
    const posts = await Post.find();

    res.status(200).json({
        success: true,
        message: "Posts fetched successfully",
        data: posts,
    });
});

const updatePost = asyncHandler(async (req, res) => {
    if (Object.keys(req.body).length === 0) {
        throw new ApiError(400, "No data provided for the update");
    }

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        throw new ApiError(400, "Invalid post id");
    }

    const post = await Post.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
    });

    if (!post) {
        throw new ApiError(404, "Post not found");
    }

    res.status(200).json({
        success: true,
        message: "Post updated successfully",
        data: post,
    });
});

const deletePost = asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        throw new ApiError(400, "Invalid post id");
    }

    const deletedPost = await Post.findByIdAndDelete(req.params.id);

    if (!deletedPost) {
        throw new ApiError(404, "Post not found");
    }

    res.status(200).json({
        success: true,
        message: "Post deleted successfully",
    });
});

export {
    createPost,
    getPosts,
    updatePost,
    deletePost,
};
