import express from "express"
import { createContact, deleteContact, getContacts, updateContact , getActivityLogs} from "../controller/contact.js"
import { authMiddleware } from "../middleWare/authMiddleWare.js"

const router = express.Router()


router.post("/create-contact",authMiddleware,createContact)
router.get("/get-contacts", authMiddleware, getContacts)
router.put("/update-contact/:id", authMiddleware, updateContact)
router.delete("/delete-contact/:id", authMiddleware, deleteContact)
router.get("/activity",  getActivityLogs)

export default router