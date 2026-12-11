import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100,
            default: "New Chat"
        },

        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

conversationSchema.index({
    owner: 1,
    updatedAt: -1
});

const Conversation = mongoose.model(
    "Conversation",
    conversationSchema
);

export default Conversation;