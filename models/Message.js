import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    sender: { type: String, required: true }, // User ka naam/email
    content: { type: String, required: true }, // Message text
  },
  { timestamps: true } // Message kab aya wo time auto save hoga
);

const Message = mongoose.models.Message || mongoose.model("Message", messageSchema);
export default Message;