import Aside from '../../components/layout/Aside';
import '../globals.css';
import { Toaster } from '@/components/ui/sonner';

export const metadata = {
  title: 'Sport Connect',
  description: 'Sport Connect is a social network for sport enthusiasts.',
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Aside />
      <main className="tablet:ml-20 laptop:ml-60 ml-15 flex-grow bg-[#F9FAFB] px-4 py-6 lg:py-10">
        {children}
        <Toaster />
      </main>
    </>
  );
}
