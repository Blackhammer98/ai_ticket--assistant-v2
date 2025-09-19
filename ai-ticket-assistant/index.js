import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { serve } from "inngest/express";
import userRoutes from "./routes/user.route.js";
import ticketsRoutes from "./routes/tickets.route.js";
import { inngest } from "./inngest/client.js";
import { onTicketCreated } from "./inngest/functions/on-ticket-create.js";
import { onUserSignup } from "./inngest/functions/on-signup.js";
import dotenv from "dotenv";

dotenv.config();
const PORT = process.env.PORT || 3001;

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", userRoutes);
app.use("/api/tickets", ticketsRoutes);
app.use(
  "/api/inngest",
  serve({
    client: inngest,
    functions: [onUserSignup, onTicketCreated],
  })
);
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected ✅");
    app.listen(PORT, () => console.log("🚀 Server at http://localhost:3001"));
  

  })
  .catch((err) => console.error("❌ MongoDB error: ", err));
