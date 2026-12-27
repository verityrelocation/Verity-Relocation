import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-dm-sans" });

export const metadata = {
  title: "Verity Relocation | Washer & Dryer Rental $60/Month in the Triangle",
  description: "Skip the laundromat. Rent a washer and dryer for $60 a month with free delivery, free installation, and free repairs. Serving Raleigh, Durham, Chapel Hill, Cary, Apex, Morrisville and surrounding areas.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "'DM Sans', sans-serif", background: "#F7F5F0" }} className={dmSans.variable}>
        {children}
      </body>
    </html>
  );
}
