import "./globals.css";

export const metadata = {
  title: "Marvel Trophy Hall",
  description: "Cinematic Marvel-themed trophy showcase",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
