# Intro to Backend

## Setup

1. Create a `.env` file in the `backend` folder.
2. Copy the values from `.env.example`.
3. Replace `MONGODB_URI` with your MongoDB connection string.
4. Replace `JWT_SECRET` with a long random secret.
5. Start the server with `npm run dev`.

## Authentication flow

1. `POST /api/v1/users/register`
   Creates a user with `firstName`, `lastName`, `username`, `email`, `password`, and optional `image`, hashes the password, and returns a JWT access token.
2. `POST /api/v1/users/login`
   Checks the email and password, then returns a fresh JWT access token.
3. `GET /api/v1/users/me`
   Requires `Authorization: Bearer <token>` and returns the connected user.
4. `POST /api/v1/users/logout`
   Requires `Authorization: Bearer <token>`. In this version, logout means the client removes the token.

## Posts routes

- `GET /api/v1/posts/getPosts` is public.
- `POST /api/v1/posts/create` requires JWT.
- `PATCH /api/v1/posts/update/:id` requires JWT.
- `DELETE /api/v1/posts/delete/:id` requires JWT.

## Error handling

- Controllers use `asyncHandler` so async errors go to one place.
- `ApiError` lets us throw clean HTTP errors like 400, 401, 404, and 409.
- `errorHandler` sends a consistent JSON response to the client.
