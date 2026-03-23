import express from "express"

const router = express.Router()

// 🔥 POST - Contact Form
router.post("/", (req, res) => {
  const { name, email, message } = req.body

  // validation
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "All fields are required"
    })
  }

  console.log("📩 Data:", name, email, message)

  res.status(200).json({
    success: true,
    message: "Form submitted successfully"
  })
})

// 🔥 GET - Test
router.get("/", (req, res) => {
  res.json({
    message: "Contact API working"
  })
})

export default router