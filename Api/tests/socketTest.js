import "dotenv/config";
import { io } from "socket.io-client";

const SOCKET_URL = "http://localhost:5000";
const CONVERSATION_ID = process.env.CONVERSATION_ID;

// User connection
const userSocket = io(SOCKET_URL, {
  auth: {
    token: process.env.SOCKET_USER_TOKEN,
  },
  reconnection: false,
});

// Admin connection
const adminSocket = io(SOCKET_URL, {
  auth: {
    token: process.env.SOCKET_ADMIN_TOKEN,
  },
  reconnection: false,
});

// User connected
userSocket.on("connect", () => {
  console.log("User connected:", userSocket.id);

  userSocket.emit(
    "joinConversation",
    { conversationId: CONVERSATION_ID },
    (response) => {
      console.log("User join:", response);
    },
  );
});

// Admin connected
adminSocket.on("connect", () => {
  console.log("Admin connected:", adminSocket.id);

  adminSocket.emit(
    "joinConversation",
    { conversationId: CONVERSATION_ID },
    (response) => {
      console.log("Admin join:", response);
    },
  );
});

// Receive message
userSocket.on("newMessage", (message) => {
  console.log("USER RECEIVED:", message);
});

adminSocket.on("newMessage", (message) => {
  console.log("ADMIN RECEIVED:", message);
});

// Connection errors
userSocket.on("connect_error", (error) => {
  console.log("User connection error:", error.message);
});

adminSocket.on("connect_error", (error) => {
  console.log("Admin connection error:", error.message);
});

// Disconnect
userSocket.on("disconnect", (reason) => {
  console.log("User disconnected:", reason);
});

adminSocket.on("disconnect", (reason) => {
  console.log("Admin disconnected:", reason);
});
