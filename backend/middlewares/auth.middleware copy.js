export const authMiddleware = (req, res, next) => {
  if (!req.cookies.user_id) {
    // Generate a simple unique ID (e.g., using a library like uuid)
    const userId = "user-" + Math.random().toString(36).substr(2, 9);

    // Set the cookie on the response
    res.cookie("user_id", userId, { maxAge: 900000, httpOnly: true });
    console.log(`New user session created with ID: ${userId}`);
    req.userId = userId;
  } else {
    console.log(`User session ID: ${req.cookies.user_id}`);
    req.userId = req.cookies.user_id;
  }
  next();
};
