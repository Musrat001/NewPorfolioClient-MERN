import {
  Bell,
  Copy,
  FolderGit2,
  Layers,
  LayoutDashboard,
  Plus,
  Search,
  Settings,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import {
  DashboardLayout,
  MainLayout,
  PageLayout,
} from '../../../shared/components/layout/index.js';
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Dropdown,
  EmptyState,
  ErrorState,
  Input,
  LoadingIndicator,
  Modal,
  Select,
  Skeleton,
  SkeletonCard,
  Switch,
  Tabs,
  Textarea,
  Tooltip,
  useToast,
} from '../../../shared/components/ui/index.js';

const SIDEBAR_DEMO_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'tokens', label: 'Design Tokens', icon: Layers },
  { id: 'projects', label: 'Shell Preview', icon: FolderGit2 },
  { id: 'settings', label: 'Preferences', icon: Settings },
];

export const DesignSystemPage = () => {
  const { addToast } = useToast();
  const [showDashboardShell, setShowDashboardShell] = useState(false);
  const [activeSidebarId, setActiveSidebarId] = useState('overview');

  const [inputValue, setInputValue] = useState('');
  const [selectValue, setSelectValue] = useState('react');
  const [checked, setChecked] = useState(true);
  const [switched, setSwitched] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const showcaseContent = (
    <div className="space-y-10">
      {/* Typography & Tokens */}
      <section className="space-y-4">
        <h2 className="ds-heading-2">Typography &amp; Tokens</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="space-y-3">
            <p className="ds-heading-1">Heading 1 · Display</p>
            <p className="ds-heading-2">Heading 2 · Section</p>
            <p className="ds-heading-3">Heading 3 · Card Title</p>
            <p className="ds-heading-4">Heading 4 · Subsection</p>
            <p className="ds-body">
              Body text uses readable line height and balanced contrast across light and dark
              charcoal surfaces.
            </p>
            <p className="ds-small">
              Small helper text and inline code like <code className="ds-code">npm run dev</code>.
            </p>
          </Card>

          <Card className="space-y-4">
            <h3 className="ds-heading-4">Surface &amp; Accent Tokens</h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="space-y-1.5">
                <div className="h-12 rounded-xl border border-slate-200 bg-[var(--bg-canvas)] dark:border-[#222736]" />
                <p className="text-xs font-medium">Canvas</p>
              </div>
              <div className="space-y-1.5">
                <div className="h-12 rounded-xl border border-slate-200 bg-[var(--bg-surface)] dark:border-[#222736]" />
                <p className="text-xs font-medium">Surface</p>
              </div>
              <div className="space-y-1.5">
                <div className="h-12 rounded-xl border border-slate-200 bg-[var(--bg-surface-elevated)] dark:border-[#222736]" />
                <p className="text-xs font-medium">Elevated</p>
              </div>
              <div className="space-y-1.5">
                <div className="h-12 rounded-xl bg-blue-600 dark:bg-blue-500" />
                <p className="text-xs font-medium">Accent</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Buttons & Badges */}
      <section className="space-y-4">
        <h2 className="ds-heading-2">Buttons &amp; Badges</h2>
        <Card className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="primary" isLoading>
              Saving
            </Button>
            <Button variant="secondary" size="sm">
              Small
            </Button>
            <Button variant="primary" size="lg">
              Large
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Badge tone="neutral">Neutral</Badge>
            <Badge tone="accent">Accent</Badge>
            <Badge tone="success">Success</Badge>
            <Badge tone="warning">Warning</Badge>
            <Badge tone="danger">Danger</Badge>
          </div>
        </Card>
      </section>

      {/* Form Controls */}
      <section className="space-y-4">
        <h2 className="ds-heading-2">Form Controls</h2>
        <Card className="grid gap-6 md:grid-cols-2">
          <Input
            label="Project Name"
            placeholder="e.g. JSON Diff Studio"
            leftIcon={Search}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            helperText="Used as the display title across the platform."
          />

          <Input
            label="API Endpoint (Error State)"
            defaultValue="invalid-url"
            error="Must start with https:// or /api/"
          />

          <Select
            label="Primary Framework"
            value={selectValue}
            onChange={(e) => setSelectValue(e.target.value)}
            options={[
              { value: 'react', label: 'React 19 + Vite' },
              { value: 'node', label: 'Node.js + Express' },
              { value: 'mongo', label: 'MongoDB + Mongoose' },
            ]}
            helperText="Select a stack component."
          />

          <Textarea
            label="Description"
            rows={3}
            placeholder="Write a concise summary..."
            helperText="Supports plain text descriptions."
          />

          <Checkbox
            label="Enable strict validation"
            description="Validate payloads before saving to the database."
            checked={checked}
            onChange={setChecked}
          />

          <Switch
            label="Public visibility"
            description="Allow visitors to access this item without signing in."
            checked={switched}
            onChange={setSwitched}
          />
        </Card>
      </section>

      {/* Interactive Overlays & Tabs */}
      <section className="space-y-4">
        <h2 className="ds-heading-2">Interactive Overlays &amp; Navigation</h2>
        <Card className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={() => setModalOpen(true)}>Open Modal</Button>

            <Dropdown
              triggerLabel="Quick Actions"
              items={[
                {
                  id: 'copy',
                  label: 'Copy Token',
                  icon: Copy,
                  onSelect: () => addToast({ title: 'Copied to clipboard', tone: 'success' }),
                },
                {
                  id: 'notify',
                  label: 'Send Info Toast',
                  icon: Bell,
                  onSelect: () =>
                    addToast({
                      title: 'System Notification',
                      description: 'This toast auto-dismisses after 4 seconds.',
                      tone: 'info',
                    }),
                },
                {
                  id: 'delete',
                  label: 'Simulate Error',
                  icon: Trash2,
                  danger: true,
                  onSelect: () =>
                    addToast({
                      title: 'Action failed',
                      description: 'Example error notification.',
                      tone: 'error',
                    }),
                },
              ]}
            />

            <Tooltip content="Keyboard-accessible tooltip">
              <Button variant="secondary">Hover or Focus Me</Button>
            </Tooltip>

            <Button
              variant="secondary"
              onClick={() =>
                addToast({
                  title: 'Design System Ready',
                  description: 'All tokens and primitives are active.',
                  tone: 'success',
                })
              }
            >
              Trigger Toast
            </Button>
          </div>

          <Tabs
            tabs={[
              {
                id: 'tokens',
                label: 'Design Tokens',
                content: (
                  <p className="ds-body">
                    CSS custom properties in <code className="ds-code">src/index.css</code> power
                    both dark charcoal and light themes seamlessly.
                  </p>
                ),
              },
              {
                id: 'motion',
                label: 'Motion Rules',
                content: (
                  <p className="ds-body">
                    Wrapped in <code className="ds-code">MotionConfig reducedMotion="user"</code> to
                    respect OS accessibility preferences.
                  </p>
                ),
              },
              {
                id: 'layout',
                label: 'Layout Primitives',
                content: (
                  <p className="ds-body">
                    Includes <code className="ds-code">Navbar</code>,{' '}
                    <code className="ds-code">Footer</code>,{' '}
                    <code className="ds-code">Container</code>,{' '}
                    <code className="ds-code">PageLayout</code>, and{' '}
                    <code className="ds-code">DashboardLayout</code>.
                  </p>
                ),
              },
            ]}
          />
        </Card>
      </section>

      {/* States & Loaders */}
      <section className="space-y-4">
        <h2 className="ds-heading-2">Loading, Empty &amp; Error States</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <LoadingIndicator label="Fetching workspace metadata..." />
          <SkeletonCard />
          <EmptyState
            title="No saved snippets"
            description="Create your first developer snippet to see it listed here."
            action={
              <Button size="sm">
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Create Snippet</span>
              </Button>
            }
          />
          <ErrorState
            title="Connection interrupted"
            message="Could not synchronize with the remote service."
            onRetry={() =>
              addToast({
                title: 'Retry triggered',
                description: 'Re-attempting request...',
                tone: 'warning',
              })
            }
          />
        </div>

        <Card interactive className="space-y-3">
          <p className="ds-heading-4">Interactive Card &amp; Inline Skeleton</p>
          <div className="flex items-center gap-4">
            <LoadingIndicator inline label="Syncing..." size="sm" />
            <Skeleton className="h-3 w-48" />
          </div>
        </Card>
      </section>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Confirm Design System Action"
        description="Modals support Escape-key closing, backdrop click, and reduced motion."
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setModalOpen(false);
                addToast({ title: 'Confirmed', tone: 'success' });
              }}
            >
              Confirm
            </Button>
          </>
        }
      >
        <p className="ds-body">
          This dialog uses consistent border tokens, surface contrast, and accessible ARIA roles.
        </p>
      </Modal>
    </div>
  );

  if (showDashboardShell) {
    return (
      <DashboardLayout
        sidebarItems={SIDEBAR_DEMO_ITEMS}
        activeItemId={activeSidebarId}
        onSelectItem={setActiveSidebarId}
        title="Dashboard Shell Preview"
        subtitle="Layout-only preview (no dashboard features implemented yet)"
        headerActions={
          <Button variant="secondary" size="sm" onClick={() => setShowDashboardShell(false)}>
            Exit Shell Preview
          </Button>
        }
      >
        {showcaseContent}
      </DashboardLayout>
    );
  }

  return (
    <MainLayout>
      <PageLayout
        eyebrow="Phase 2 · Design System"
        title="UI Component Showcase"
        description="Temporary showcase demonstrating all reusable primitives, typography scales, layout shells, and dark/light themes."
        actions={
          <Button variant="secondary" onClick={() => setShowDashboardShell(true)}>
            <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
            <span>Preview Dashboard Shell</span>
          </Button>
        }
      >
        {showcaseContent}
      </PageLayout>
    </MainLayout>
  );
};
