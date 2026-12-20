import jwt from "jsonwebtoken";

const socketAuth = (socket, next) => {
  try {
    const token = socket.handshake.auth?.token;

    if (!token) {
      return next(new Error("Authentication required"));
    }

    const decoded = jwt.verify(token, process.env.SECRET_JWT);

    if (!decoded.id || !decoded.role) {
      return next(new Error("Invalid token payload"));
    }

    socket.user = {
      userId: decoded.id,
      role: decoded.role,
    };

    next();
  } catch (error) {
    next(new Error("Invalid or expired token"));
  }
};

export default socketAuth;
