// app/layout.tsx
import '../globals.css';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export const metadata = {
    title: 'Tu sitio',
    description: 'Descripción del sitio',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="es">
        <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        </body>
        </html>
    );
}
