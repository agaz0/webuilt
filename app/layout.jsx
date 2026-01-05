import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer"

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata = {
  title: {
    default: "Webuilt | Scalable Web Applications",
    template: "%s | Webuilt",
  },
  description:
    "Webuilt builds scalable, high-performance web applications using Next.js, Java, Spring Boot, and modern cloud technologies.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jakarta.variable} data-scroll-behavior="smooth">
      <body className="font-sans">
        <Navbar />   {/* ✅ THIS WAS MISSING */}
        {children}
        <Footer/>
      </body>
    </html>
  );
}
