import { motion as Motion } from 'framer-motion';
import { useId, useState } from 'react';

export const Tabs = ({ tabs = [], defaultTab, value, onChange, className = '' }) => {
  const [internalTab, setInternalTab] = useState(defaultTab || tabs[0]?.id);
  const activeId = value ?? internalTab;
  const activeTab = tabs.find((tab) => tab.id === activeId) || tabs[0];
  const baseId = useId();

  const handleSelect = (tabId) => {
    if (value === undefined) {
      setInternalTab(tabId);
    }
    onChange?.(tabId);
  };

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label="Tabs"
        className="inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-[#222736] dark:bg-[#0b0d11]"
      >
        {tabs.map((tab) => {
          const isSelected = tab.id === activeTab?.id;
          return (
            <button
              key={tab.id}
              id={`${baseId}-tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              onClick={() => handleSelect(tab.id)}
              className={`relative rounded-[10px] px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                isSelected
                  ? 'text-slate-900 dark:text-zinc-50'
                  : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              {isSelected && (
                <Motion.span
                  layoutId={`${baseId}-active-pill`}
                  transition={{ duration: 0.18 }}
                  className="absolute inset-0 rounded-[10px] bg-white shadow-xs dark:bg-[#181c26]"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab && (
        <div
          id={`${baseId}-panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeTab.id}`}
          className="mt-4"
        >
          {activeTab.content}
        </div>
      )}
    </div>
  );
};
