import "./globals.css";

export const metadata = {
  title: "Zevix Labs — Intelligent Technology. Real-World Impact.",
  description: "Zevix Labs builds intelligent AI solutions and modern e-commerce experiences that help ambitious businesses move forward.",
  keywords: ["Zevix Labs", "AI solutions", "e-commerce", "automation", "software development"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
