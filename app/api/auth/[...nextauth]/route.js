import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectMongoDB } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";

const authOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {},

      async authorize(credentials) {
        const { email, password } = credentials;

        try {
          // 1. Database se connect
          await connectMongoDB();
          
          // 2. User dhundo
          const user = await User.findOne({ email });
          if (!user) {
            return null; // User nahi mila
          }

          // 3. Password match karo (Input vs Database Hash)
          const passwordsMatch = await bcrypt.compare(password, user.password);
          if (!passwordsMatch) {
            return null; // Password ghalat hai
          }

          // 4. Agar sab sahi hai to user return karo
          return user;
          
        } catch (error) {
          console.log("Error: ", error);
        }
      },
    }),
  ],
  session: {
    strategy: "jwt", // JSON Web Token strategy use karenge
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/login", // Default NextAuth page ki jagah apna custom page
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };