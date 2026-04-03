import mongoose, { Schema } from "mongoose";
import  bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const userSchema = new Schema(
    {
                firstName: {
                    type: String,
                    required: true,
                    trim: true,
                    maxlength: 50,
                    minlength: 1,
                },

                lastName: {
                    type: String,
                    required: true,
                    trim: true,
                    maxlength: 50,
                    minlength: 1,
                },

                username: {
                    type: String,
                    required: true,
                    unique: true,
                    lowercase: true,
                    trim: true,
                    maxlength: 30,
                    minlength: 1,
                },

                password: {
                    type: String,
                    required: true,
                    minlength: 6,
                    maxlength: 50,
                },

                email: {
                    type: String,
                    required: true,
                    unique: true,
                    lowercase: true,
                    trim: true,
                },

                image: {
                    type: String,
                    trim: true,
                    default: "",
                },


    },

    {
        timestamps: true,
    }

    )

userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10);

    next();
});

userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
}

userSchema.methods.generateAccessToken = function () {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not configured");
    }

    return jwt.sign(
        {
            id: this._id,
            email: this.email,
            username: this.username,
            firstName: this.firstName,
            lastName: this.lastName,
            image: this.image,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || "7d",
        }
    );
};

export const User = mongoose.model('User', userSchema);
