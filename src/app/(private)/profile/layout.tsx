import Aside from '../../../components/layout/Aside';
import '../../globals.css';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="flex">
        <Aside />
        <main className="tablet:ml-20 laptop:ml-60 ml-15 flex-grow bg-[#F9FAFB] px-4 py-6 lg:py-10">
          {children}
        </main>
      </body>
    </html>
  );
}
