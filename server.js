import express from "express";
import dotenv from "dotenv";
import routes from "./routes/index.js";
import mongoose from "mongoose";
import cors from 'cors';
dotenv.config();
const allowedOrigins = [
    'http://localhost:5173',                   // Local development URL
    'https://softy-front.vercel.app/'//'https://your-frontend-project.vercel.app' // Replace with your actual Vercel domain
];
const corsOptions = {
    // 1. Specify the exact origin URL of your client application.
    // This replaces the forbidden default '*' wildcard.
    origin: allowedOrigins,
    
    // 2. Explicitly enable credentials (cookies, auth headers, etc.).
    // This allows the browser to read the response.
    credentials: true,
    
    // 3. (Optional but good practice) Define the HTTP methods your API supports.
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    
    // 4. (Optional) Define the headers your client is allowed to send.
    allowedHeaders: ['Content-Type', 'Authorization'],
};
const app = express();
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// connect to Mongo
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));
  
app.use((err, req, res, next) => {
  console.error("Unexpected error:", err);
  res.status(500).json({ message: "Something went wrong" });
});
// register routes
app.use("/api", routes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port12 ${process.env.PORT}`));
