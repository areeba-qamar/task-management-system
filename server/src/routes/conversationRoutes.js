import express from "express";

import {
    createConversation,
    getConversations,
    getMessages,
    deleteConversation
} from "../controllers/conversationController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/", createConversation);

router.get("/", getConversations);

router.get("/:id/messages", getMessages);

router.delete("/:id", deleteConversation);

export default router;