import { LanguageProvider } from "./_component/LanguageContext";
import { Cairo } from "next/font/google";
import ScrollToTop from "./_component/ScrollToTop"; 
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "700", "900"], 
  display: "swap",
});

export const metadata = {
  title: "Carbon Emissions",
  description: "Sustainability and Carbon Tracking System",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar">
      <body className={cairo.className}>
        <LanguageProvider>
          {children}
          <ScrollToTop />
        </LanguageProvider>
      </body>
    </html>
  );
}