import { useState } from 'react';
import { Container } from './Container.jsx';
import { DashboardHeader } from './DashboardHeader.jsx';
import { DashboardSidebar } from './DashboardSidebar.jsx';

export const DashboardLayout = ({
  sidebarItems = [],
  activeItemId,
  onSelectItem,
  title,
  subtitle,
  headerActions,
  children,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[var(--bg-canvas)]">
      <DashboardSidebar
        items={sidebarItems}
        activeItemId={activeItemId}
        onSelectItem={onSelectItem}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((prev) => !prev)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader
          title={title}
          subtitle={subtitle}
          actions={headerActions}
          onOpenMobileMenu={() => setMobileOpen(true)}
        />
        <main className="flex-1 py-6 sm:py-8">
          <Container size="xl">{children}</Container>
        </main>
      </div>
    </div>
  );
};
