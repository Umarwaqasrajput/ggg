import React from "react";
import "./globals.css";

export const metadata = {
  title: "Stylish Project Pink-Purple",
  description: "Another stylish Next.js project with a pink-purple theme",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>My Stylish Website</h1>
          <nav>
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Services</a>
            <a href="#">Contact</a>
          </nav>
        </header>
        {children}
        <footer>© 2025 Stylish Project. Made with ❤ by Umar</footer>
      </body>
    </html>
  );
}
