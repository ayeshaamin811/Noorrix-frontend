import "./globals.css";
import "../styles/global.css";

import ScrollToHash from "@/components/ScrollToHash";
import WhatsAppButton from "@/components/WhatsApp/WhatsAppButton";
import ChatBot from "@/components/ChatBot/ChatBot";
import Snowfall from "@/components/Snowfall/Snowfall";

import { AuthProvider } from "@/context/AuthContext";
import { FavouritesProvider } from "@/context/FavouritesContext";

export const metadata = {
  title: "Noorrix Motors | Quality Used Cars UK",

  description:
    "Noorrix Motors — quality used cars, vans, servicing, warranty and vehicle sourcing across the UK.",

  verification: {
    google: "ve-wE6-Z_V6TVozOwkwYgyMGqPdDr76cTr2YCl7OvdU",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* Browser extensions (e.g. ColorZilla) add attributes to <body> before React loads */}
      <body suppressHydrationWarning>
        {/* Google Fonts */}
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />

        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Great+Vibes&family=Lato:wght@300;400&family=Montserrat:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />

        <ScrollToHash />

        <AuthProvider>
          <FavouritesProvider>
            {children}
          </FavouritesProvider>
        </AuthProvider>

        <WhatsAppButton />
        <ChatBot />

        {/* Christmas snow: remove this line (and its import) after the season */}
        <Snowfall />
      </body>
    </html>
  );
}