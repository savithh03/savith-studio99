import './globals.css';
import Providers from '../components/Providers';

export const metadata = {
  title: 'Savith Samarahewa — Designer',
  description: 'Portfolio of Savith Samarahewa — Graphic Designer & Design Engineer'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
