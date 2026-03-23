import Contact from "../models/ContactModel.js"

// 🔥 CREATE (Form Submit)
export const createContact = async (req, res) => {
  try {
    const { name, email, message } = req.body

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      })
    }

    // Save to DB
    const newContact = await Contact.create({
      name,
      email,
      message
    })

    res.status(201).json({
      success: true,
      message: "Contact saved successfully",
      data: newContact
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}


// 🔥 GET ALL DATA
export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 })

    res.json({
      success: true,
      data: contacts
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}


// 🔥 DELETE
export const deleteContact = async (req, res) => {
  try {
    const { id } = req.params

    await Contact.findByIdAndDelete(id)

    res.json({
      success: true,
      message: "Deleted successfully"
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}