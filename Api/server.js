import "dotenv/config";

import app from "./app.js";
import mongoose from "mongoose";
import { createServer } from "http";
import { initSocket } from "./Config/socket.js";

const port = process.env.PORT || 5000;

const httpServer = createServer(app);

initSocket(httpServer);

mongoose
  .connect(process.env.DATA_BASE, {
    dbName: process.env.DATABASE_NAME,
  })
  .then(() => {
    console.log("Database connected");

    httpServer.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  .catch((err) => {
    console.log(err.message);
  });
