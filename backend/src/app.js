import express from "express";
import errorHandler from "./middlewares/error.middleware.js";

const app = express();

app.use(express.json());

import userRouter from './routes/user.route.js';
import postRouter from './routes/post.route.js';


app.use("/api/v1/users", userRouter);
app.use("/api/v1/posts", postRouter);

app.use(errorHandler);



export default app;
