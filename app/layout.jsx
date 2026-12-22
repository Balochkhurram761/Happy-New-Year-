import "./globals.css";

export const metadata = {
  title: "Happy Holidays | KOR TECH Auto Industries",
  description:
    "Season's greetings from KOR TECH Auto Industries (Pvt.) Ltd. Wishing you a joyful Christmas and a prosperous New Year.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
