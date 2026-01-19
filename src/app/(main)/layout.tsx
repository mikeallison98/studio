import SiteHeader from '@/components/site-header';
import SiteSidebar from '@/components/site-sidebar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <SiteSidebar />
      <SidebarInset>
        <SiteHeader />
        <main className="p-4 sm:p-6 md:p-10 bg-background">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
