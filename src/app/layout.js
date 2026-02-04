import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Jonas Santos",
  description: "Portifólio criado por @Jonas Santos",
};

export default function RootLayout({ children }) {

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#F1F5F6] dark:bg-[#353333] dark:text-white`}
      >
      <ThemeProvider attribute="class" enableSystem defaultTheme="system" disableTransitionOnChange>
        {children}
      </ThemeProvider>
        
      </body>
    </html>
  );
}
