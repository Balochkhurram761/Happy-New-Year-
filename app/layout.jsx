import "./globals.css";

export const metadata = {
  title: "Happy Holidays | KOR TECH Auto Industries",
  description:
    "Season's greetings to our valued customers and partners from KOR TECH Auto Industries (Pvt.) Ltd.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
