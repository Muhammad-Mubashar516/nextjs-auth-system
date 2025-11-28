import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: true 
    },
    email: { 
      type: String, 
      required: true, 
      unique: true // Email duplicate nahi ho sakti
    },
    password: { 
      type: String, 
      required: true 
    },
  },
  { timestamps: true } // Ye auto created_at aur updated_at add karega
);

// Agar model pehle se memory me hai to wo use karo, warna naya banao
const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;