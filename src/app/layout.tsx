import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vanitha Sivananthan | BICT Undergraduate & Portfolio",
  description:
    "Personal Portfolio of Vanitha Sivananthan - Information and Communication Technology undergraduate at Rajarata University of Sri Lanka. Web Developer, UI/UX Designer & Project Management Enthusiast.",
  keywords: [
    "Vanitha Sivananthan",
    "BICT Undergraduate",
    "Rajarata University of Sri Lanka",
    "UI/UX Designer",
    "Web Developer",
    "Machine Learning Corn Disease",
    "Homeya Smart Home IoT",
    "Sri Lanka Developer",
  ],
  authors: [{ name: "Vanitha Sivananthan" }],
  openGraph: {
    title: "Vanitha Sivananthan | BICT Undergraduate & Web Developer",
    description:
      "Explore the portfolio, projects, machine learning research, and UI/UX designs of Vanitha Sivananthan.",
    url: "https://vanithasivananthan.dev",
    siteName: "Vanitha Sivananthan Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" style={{ colorScheme: "dark" }}>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
