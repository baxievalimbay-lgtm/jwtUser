import express from "express"
import cookieParser from "cookie-parser"
import authRoutes from "./routes/auth.routes.js"
import dotenv from "dotenv"
dotenv.config()
const app = express()

app.use(express.json())
app.use(cookieParser())

app.use("/auth",authRoutes)
app.use((err,req,res,next)=>{
res.status(500).json({
message:err.message
})
})
export default app