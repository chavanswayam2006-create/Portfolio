import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Swayam Chavan | Full Stack Web Developer & Data Analyst",
  description: "Crafting High-Performance Websites & Turning Business Data into Actionable Insights. Swayam Chavan is a web developer based in Maharashtra, India.",
  keywords: ["Swayam Chavan", "Full Stack Web Developer", "Data Analyst", "Next.js", "React", "UI/UX", "India"],
  openGraph: {
    title: "Swayam Chavan | Full Stack Web Developer & Data Analyst",
    description: "Crafting High-Performance Websites & Turning Business Data into Actionable Insights.",
    type: "website",
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark scroll-smooth w-full overflow-x-hidden">
      <body className={`${inter.className} min-h-screen bg-primary text-text-main selection:bg-accent/30 selection:text-white flex flex-col w-full overflow-x-hidden relative`}>
        {/* Glow Effects Background */}
        <div className="fixed top-[-50%] left-[-20%] w-[70vw] h-[70vw] rounded-full bg-accent/5 blur-[120px] pointer-events-none -z-10" />
        <div className="fixed bottom-[-50%] right-[-20%] w-[70vw] h-[70vw] rounded-full bg-accent/5 blur-[120px] pointer-events-none -z-10" />
        {children}
      </body>
    </html>
  );
}
