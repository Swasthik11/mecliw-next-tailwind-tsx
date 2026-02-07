
import "./globals.css";

export const metadata = {
  title: "Mecliw Clinic",
  description: "Medical Clinic Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
