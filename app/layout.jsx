import { AuthProvider } from "./Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata = {
  title: "Auth App Production",
  description: "Secure Next.js Authentication",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* flex-col aur min-h-screen isliye taake footer hamesha niche rahe */}
      <body className="flex flex-col min-h-screen bg-gray-50">
        <AuthProvider>
          
          {/* 1. Navbar Sabse Upar */}
          <Navbar />
          
          {/* 2. Main Content (Beech mein) */}
          <main className="flex-grow">
            {children}
          </main>
          
          {/* 3. Footer Sabse Niche */}
          <Footer />

        </AuthProvider>
      </body>
    </html>
  );
}