"use client";

import { useState, type ReactNode } from "react";

export interface TabItem {
  label: string;
  content: ReactNode;
  icon?: ReactNode;
  count?: number;
}

interface TabsProps {
  tabs: TabItem[];
  defaultTab?: string;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  className?: string;
}

export default function Tabs({
  tabs,
  defaultTab,
  activeTab,
  onTabChange,
  className = "",
}: TabsProps) {
  const [selectedTab, setSelectedTab] = useState(
    defaultTab ?? tabs[0]?.label ?? "",
  );

  const currentTab = activeTab ?? selectedTab;

  function handleTabChange(tab: string) {
    setSelectedTab(tab);
    onTabChange?.(tab);
  }

  const activeContent = tabs.find((tab) => tab.label === currentTab)?.content;

  return (
    <div className={`flex min-h-0 flex-col ${className}`}>
      <div
        className="grid shrink-0 border-b border-gray-200"
        style={{
          gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))`,
        }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.label}
            type="button"
            onClick={() => handleTabChange(tab.label)}
            className={`flex items-center justify-center gap-2 border-b-2 py-4 text-sm font-semibold transition-colors ${
              currentTab === tab.label
                ? "border-black text-black"
                : "border-transparent text-gray-400"
            }`}
          >
            {tab.icon}
            {tab.label}
            {tab.count !== undefined && ` (${tab.count})`}
          </button>
        ))}
      </div>

      <div className="min-h-0 flex-1">{activeContent}</div>
    </div>
  );
}
