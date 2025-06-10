import Aside from '../../components/layout/Aside';
import '../globals.css';
import { Toaster } from '@/components/ui/sonner';
import ClickSpark from '@/components/animations/ClickSpark';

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
      <ClickSpark
        sparkColor="#808080"
        sparkSize={20}
        sparkRadius={15}
        sparkCount={8}
        duration={600}
      >
        <Aside />
        <main className="tablet:ml-20 bg-background z-10 ml-15 flex-grow px-4 py-6 lg:py-10 xl:ml-60">
          {children}
          <Toaster />
        </main>
      </ClickSpark>
    </>
  );
}
