import express from "express";
import dotenv from "dotenv";
import connectDb from "./configs/db.js";
import authRouter from "./routes/authRoute.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import userRouter from "./routes/userRoute.js";
import courseRouter from "./routes/courseRoute.js";
import paymentRouter from "./routes/paymentRoute.js";
import aiRouter from "./routes/aiRoute.js";
import reviewRouter from "./routes/reviewRoute.js";
import blogRouter from "./routes/blogRoute.js";
import leadRouter from "./routes/leadRoutes.js";


dotenv.config();

const app = express();
const port = process.env.PORT || 8000;

// Required in production for secure cookies
app.set("trust proxy", 1);
// ✅ Allowed origins
const allowedOrigins = [
    "https://timelessaesthetics.in",
    "https://www.timelessaesthetics.in",
    process.env.FRONTEND_URL
  ];
  
  // ✅ CORS middleware (BEST VERSION)
  app.use(
    cors({
      origin: (origin, callback) => {
        // allow requests with no origin (Postman, mobile apps)
        if (!origin) return callback(null, true);
  
        if (allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
  
        return callback(new Error("CORS not allowed: " + origin));
      },
      credentials: true,
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"]
    })
  );
  
  // ✅ IMPORTANT: Handle preflight requests
  app.options("*", cors());

  
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/course", courseRouter);
app.use("/api/payment", paymentRouter);
app.use("/api/ai", aiRouter);
app.use("/api/review", reviewRouter);
app.use("/api/blogs", blogRouter);
app.use("/api/leads", leadRouter); 


app.get("/", (req, res) => {
    res.send("Hello From Server");
});

connectDb().then(() => {
    app.listen(port, () => {
        console.log(`🚀 Server started on port ${port}`);
    });
});
