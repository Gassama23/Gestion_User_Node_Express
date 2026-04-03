import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

const verifyJWT = asyncHandler(async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        throw new ApiError(401, "Unauthorized request");
    }

    const token = authHeader.split(" ")[1];

    if (!process.env.JWT_SECRET) {
        throw new ApiError(500, "JWT_SECRET is not configured");
    }

    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decodedToken?.id).select("-password");

    if (!user) {
        throw new ApiError(401, "Invalid or expired token");
    }

    req.user = user;
    next();
});

export default verifyJWT;
