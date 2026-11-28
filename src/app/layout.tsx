/**
 * File: layout.tsx
 * Author: Alyssa DaCosta
 * Date: November 27, 2026
 * This file defines the shared layout of the student portal. 
 * It receives the page content through the children prop.
 * It places the navigation above the content and the footer below it.
 * The output is a consistent layout for the application.
 */

// Imports
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

// Page metadata
export const metadata: Metadata = {
  title: "New Generation High School",
  description: "Student Administration Portal",
};

// Props interface
interface LayoutProps {
  children: ReactNode;
}

// Root layout component
const RootLayout = ({ children }: LayoutProps) => {
  return (
    <html lang="en">
      <body className="bg-amber-50 text-slate-800 min-h-screen flex flex-col">
        <Navbar />

        <div className="flex-1">
          {children}
        </div>

        <Footer />
      </body>
    </html>
  );
};

export default RootLayout;