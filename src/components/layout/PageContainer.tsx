import { Header } from "./Header";
import { Footer } from "./Footer";
import { HRBot } from "@/components/common/HRBot";

interface PageContainerProps {
  children: React.ReactNode;
}

export function PageContainer({ children }: PageContainerProps) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <HRBot />
      <Footer />
    </div>
  );
}
