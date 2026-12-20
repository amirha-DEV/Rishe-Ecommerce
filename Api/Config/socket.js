
import { Server } from "socket.io";
import mongoose from "mongoose";
import socketAuth from "../Middleware/socketAuth.js";
import Conversation from "../Modules/Conversation/conversationMd.js";

let io;

export const initSocket = (httpServer) => {
  io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  io.use(socketAuth);

  io.on("connection", (socket) => {
    console.log(`User connected: ${socket.user.userId}`);

    socket.join(socket.user.userId.toString());

    socket.on("joinConversation", async (data, callback) => {
      try {
        const conversationId = data?.conversationId;

        if (!mongoose.isValidObjectId(conversationId)) {
          return callback?.({
            success: false,
            message: "Invalid conversation ID",
          });
        }

        const conversation = await Conversation.findById(conversationId);

        if (!conversation) {
          return callback?.({
            success: false,
            message: "Conversation not found",
          });
        }

        if (
          socket.user.role === "user" &&
          conversation.userId.toString() !== socket.user.userId.toString()
        ) {
          return callback?.({
            success: false,
            message: "Access denied",
          });
        }

        if (!["user", "admin", "superAdmin"].includes(socket.user.role)) {
          return callback?.({
            success: false,
            message: "Access denied",
          });
        }

        socket.join(conversation._id.toString());

        return callback?.({
          success: true,
          message: "Joined conversation successfully",
          conversationId: conversation._id,
        });
      } catch (error) {
        console.error("Join conversation error:", error.message);

        return callback?.({
          success: false,
          message: "Failed to join conversation",
        });
      }
    });

    socket.on("disconnect", () => {
      console.log(`User disconnected: ${socket.user.userId}`);
    });
  });

  return io;
};

export const getIO = () => {
  if (!io) {
    throw new Error("Socket.IO has not been initialized");
  }

  return io;
};
