import { connectMongoDB } from "@/lib/mongodb";
import User from "@/models/User";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    // 1. Frontend se data receive karna
    const { name, email, password } = await req.json();

    // 2. Database connect karna
    await connectMongoDB();

    // 3. Check: Kya user pehle se exist karta hai?
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return NextResponse.json(
            { message: "User already exists." }, 
            { status: 400 }
        );
    }

    // 4. Security: Password ko Hash karna (Encrypt)
    const hashedPassword = await bcrypt.hash(password, 10);

    // 5. User ko Database me create karna
    await User.create({ name, email, password: hashedPassword });

    return NextResponse.json({ message: "User registered." }, { status: 201 });

  } catch (error) {
    return NextResponse.json(
      { message: "Error occurred while registering." },
      { status: 500 }
    );
  }
}