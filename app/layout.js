import "./globals.css";

export const metadata = {
  title: 'Manzi Portfolio',
  description: "Manzi's portfolio hub for the 100-project roadmap: a searchable project index by phase and stack, featured builds, live counts and direct GitHub links."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
