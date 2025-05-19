import Aside from '../../../components/Aside';
import '../../globals.css';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="es">
        <body className="flex">
        <Aside />
        <main className="flex-grow p-4">{children}</main>
        </body>
        </html>
    );
}