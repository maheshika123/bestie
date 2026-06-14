//import './globals.css'; // Tailwind CSS styles ටික load කරගන්න

export const metadata = {
  title: 'Happy 8th Anniversary! ❤️',
  description: 'Celebrating 8 beautiful years of togetherness.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}