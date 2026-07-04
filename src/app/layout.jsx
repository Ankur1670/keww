import "@/styles/globals.scss";

export const metadata = {
  title: "Industrial Automation & Electrical Panel Manufacturer in India | KEEW Control",
  description: "KEEW Control is a leading industrial automation company and electrical panel manufacturer in India, providing PLC, SCADA, LT panels, HT panels, turnkey EPC projects, VFD solutions, and industrial electrical services since 1987.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}