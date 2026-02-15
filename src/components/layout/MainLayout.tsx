import { ReactNode } from "react";
import Navigation from "./Navigation";
import WhatsAppFloatingButton from "../ui/WhatsAppFloatingButton";

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="min-h-screen flex w-full overflow-x-hidden">
      <Navigation />
      <main className="flex-1 lg:ml-20 w-full min-w-0">
        {children}
      </main>
      <WhatsAppFloatingButton />
    </div>
  );
};

export default MainLayout;
