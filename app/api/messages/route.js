import { connectMongoDB } from "@/lib/mongodb";
import Message from "@/models/Message";
import { NextResponse } from "next/server";

// GET: Purane messages load karne k liye
export async function GET() {
  await connectMongoDB();
  const messages = await Message.find().sort({ createdAt: 1 }); // Purane se naya
  return NextResponse.json(messages);
}

// POST: Naya message DB me save karne k liye
export async function POST(req) {
  const { sender, content } = await req.json();
  await connectMongoDB();
  await Message.create({ sender, content });
  return NextResponse.json({ message: "Sent" });
}