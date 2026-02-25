import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "Gem Melody — Steven Universe Music",
  description: "Discover the music of Steven Universe! Explore character playlists, iconic episodes, and fan discussions celebrating the show's unforgettable soundtrack.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={{ background: "#0f081e" }}>
      <body style={{
        margin: 0, padding: 0,
        background: "#0f081e", color: "#ffffff",
        WebkitFontSmoothing: "antialiased",
      }}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}