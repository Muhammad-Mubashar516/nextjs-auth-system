import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/login", // Agar banda login nahi hai to yahan bhejo
  },
});

export const config = { 
  matcher: ["/dashboard"] // Sirf dashboard ko protect karo
};