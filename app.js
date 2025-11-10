import express from "express";
import cors from "cors";
import hpp from "hpp";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import userRoutes from "./src/routes/userRoute.js";
import courseRoutes from "./src/routes/courseRoute.js";


const limiter = rateLimit({
    windowMs: 15*60*1000,
    max: 100,
    statusCode: 429,
    handler: (request, response) => {
    response.status(429).json({ message: "Too many requests!" });
  }

});

const app = express();
app.use(limiter);
app.use(cors({ origin: true, credentials: true }));
app.use(hpp());
app.use(helmet());
app.use(cookieParser());
app.use(express.json({limit: "10mb"}));
app.use(express.urlencoded({limit: "1mb"}));

app.use("/api/users", userRoutes);
app.use("/api/courses", courseRoutes);

export default app;