// app/layout.tsx
import '../globals.css';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';

export const metadata = {
  title: 'Sport Connect',
  description: 'Sport Connect is a social network for sport enthusiasts.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="relative z-10 flex-grow">{children}</main>
      <Footer />
    </>
  );
}
