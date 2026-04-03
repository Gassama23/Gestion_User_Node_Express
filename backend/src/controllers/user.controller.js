import { User } from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

const buildUserResponse = (user) => ({
    id: user._id,
    firstName: user.firstName,
    lastName: user.lastName,
    username: user.username,
    email: user.email,
    image: user.image,
});

const registerUser = asyncHandler(async (req, res) => {
    const { firstName, lastName, username, email, password, image } = req.body;

    if (!firstName || !lastName || !username || !email || !password) {
        throw new ApiError(400, "First name, last name, username, email and password are required");
    }

    const normalizedEmail = email.toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail });

    if (existing) {
        throw new ApiError(409, "User already exists");
    }

    const user = await User.create({
        firstName,
        lastName,
        username,
        email: normalizedEmail,
        password,
        image,
    });

    const accessToken = user.generateAccessToken();

    res.status(201).json({
        success: true,
        message: "User successfully registered",
        data: {
            user: buildUserResponse(user),
            accessToken,
        },
    });
});

const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        throw new ApiError(400, "Email and password are required");
    }

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
        throw new ApiError(401, "Invalid credentials");
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
        throw new ApiError(401, "Invalid credentials");
    }

    const accessToken = user.generateAccessToken();

    res.status(200).json({
        success: true,
        message: "User logged in successfully",
        data: {
            user: buildUserResponse(user),
            accessToken,
        },
    });
});

const logoutUser = asyncHandler(async (req, res) => {
    res.status(200).json({
        success: true,
        message: "User logged out successfully. Remove the token on the client side.",
    });
});

const getCurrentUser = asyncHandler(async (req, res) => {
    res.status(200).json({
        success: true,
        message: "Current user fetched successfully",
        data: buildUserResponse(req.user),
    });
});

export {
    registerUser,
    loginUser,
    logoutUser,
    getCurrentUser,
};
