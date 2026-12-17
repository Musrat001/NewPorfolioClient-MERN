import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PageLayout } from '../../../shared/components/layout/index.js';
import { Button, EmptyState, Input } from '../../../shared/components/ui/index.js';
import { ToolCard } from '../components/ToolCard.jsx';
import { TOOL_CATEGORIES, TOOLS_CATALOG } from '../data/toolsCatalog.js';

export const ToolsDirectoryPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredTools = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return TOOLS_CATALOG.filter((tool) => {
      const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
      const matchesQuery =
        !query ||
        tool.name.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query) ||
        tool.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <PageLayout
      eyebrow="Developer Productivity"
      title="Developer Tools"
      description="Fast, browser-native utilities built for everyday engineering workflows. No sign-in required."
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full sm:max-w-sm">
          <Input
            aria-label="Search developer tools"
            placeholder="Search tools (e.g. JSON, Base64, Regex)..."
            leftIcon={Search}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter by category"
        >
          {TOOL_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <Button
                key={category}
                size="sm"
                variant={isActive ? 'primary' : 'secondary'}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            );
          })}
        </div>
      </div>

      {filteredTools.length === 0 ? (
        <EmptyState
          title="No matching tools"
          description="Try clearing your search query or selecting a different category."
          action={
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
            >
              Reset Filters
            </Button>
          }
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      )}
    </PageLayout>
  );
};
