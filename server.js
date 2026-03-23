import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import contactRoutes from "./Routers/ContactRoutes.js"

dotenv.config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Database
connectDB()

// Routes
app.use("/api/contact", contactRoutes)

// Test route
app.get("/", (req, res) => {
  res.send("🚀 Server running...")
})

// Server start
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`🔥 Server started on port ${PORT}`)
})