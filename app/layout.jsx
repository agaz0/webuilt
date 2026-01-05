import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: {
    default: "Web Development Company | Your Agency",
    template: "%s | Your Agency",
  },
  description:
    "We build scalable web applications using Next.js, Java, Spring Boot, and React.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body >
        <Navbar className="bg-red-500"/>
        {children}
        <Footer />
      </body>
    </html>
  );
}
