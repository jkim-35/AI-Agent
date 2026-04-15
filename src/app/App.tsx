import { useState, useCallback, useRef, useEffect } from "react";
import { Sidebar } from "./components/Sidebar";
import { ChatArea } from "./components/ChatArea";
import { OutputDashboard } from "./components/OutputDashboard";
import { HomeScreen } from "./components/HomeScreen";
import { SearchSessionsModal } from "./components/SearchSessionsModal";
import { SessionTabs, type TabData } from "./components/SessionTabs";
import { ThemeProvider, useTheme } from "./components/ThemeContext";
import type { ScheduledPrompt } from "./components/PromptSchedulerModal";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { sessionHistory as initialSessions, type Session } from "./data/mockData";
import { HyperionMapView } from "./components/hyperion/HyperionMapView";
import { ModeSwitcher } from "./components/ModeSwitcher";
import { type HyperionContext } from "./types/hyperionContext";
import { contextToPrompt } from "./utils/contextToPrompt";

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

// Per-tab state
interface TabState {
  id: string;
  title: string;
  hasStartedChat: boolean;
  isDashboardOpen: boolean;
  isDashboardExpanded: boolean;
  initialPrompt?: string;
  activePrompt?: string;
  isGenerating: boolean;
  chatWidthPercent: number;
  dataOverrides: Record<string, Record<string, string | number>[]>;
  externalMessages: { userText: string; assistantText: string }[];
  hyperionSource?: HyperionContext;
}

let tabCounter = 0;
function createTab(prompt?: string, hyperionSource?: HyperionContext): TabState {
  tabCounter++;
  return {
    id: `tab-${Date.now()}-${tabCounter}`,
    title: prompt
      ? (prompt.length > 30 ? prompt.slice(0, 30) + "…" : prompt)
      : `New Tab`,
    hasStartedChat: !!prompt,
    isDashboardOpen: false,
    isDashboardExpanded: false,
    initialPrompt: prompt,
    activePrompt: prompt,
    isGenerating: false,
    chatWidthPercent: 30,
    dataOverrides: {},
    externalMessages: [],
    hyperionSource,
  };
}

function AppContent() {
  const { isDark } = useTheme();
  const [appMode, setAppMode] = useState<"hyperion" | "agent">("hyperion");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isChatCollapsed, setIsChatCollapsed] = useState(() => {
    const saved = localStorage.getItem('chatCollapsed');
    return saved === 'true';
  });
  const [sessions, setSessions] = useState<Session[]>(initialSessions);
  const [selectedSessionId, setSelectedSessionId] = useState<string | undefined>(undefined);
  const [scheduledPrompts, setScheduledPrompts] = useState<ScheduledPrompt[]>([]);
  const [notification, setNotification] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // --- Multi-tab state ---
  const [tabs, setTabs] = useState<TabState[]>([createTab()]);
  const [activeTabId, setActiveTabId] = useState<string>(tabs[0].id);

  const activeTab = tabs.find(t => t.id === activeTabId) ?? tabs[0];

  const updateTab = useCallback((tabId: string, updates: Partial<TabState>) => {
    setTabs(prev => prev.map(t => t.id === tabId ? { ...t, ...updates } : t));
  }, []);

  // Draggable divider state
  const [isDragging, setIsDragging] = useState(false);
  const mainContentRef = useRef<HTMLDivElement>(null);

  const showNotification = useCallback((message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 2500);
  }, []);

  // --- Tab actions ---
  const handleNewTab = useCallback(() => {
    const newTab = createTab();
    setTabs(prev => [...prev, newTab]);
    setActiveTabId(newTab.id);
  }, []);

  const handleCloseTab = useCallback((tabId: string) => {
    setTabs(prev => {
      if (prev.length <= 1) return prev;
      const idx = prev.findIndex(t => t.id === tabId);
      const next = prev.filter(t => t.id !== tabId);
      if (tabId === activeTabId) {
        const newIdx = Math.min(idx, next.length - 1);
        setActiveTabId(next[newIdx].id);
      }
      return next;
    });
  }, [activeTabId]);

  const handleSelectTab = useCallback((tabId: string) => {
    setActiveTabId(tabId);
  }, []);

  // --- Chat / session actions (scoped to active tab) ---
  const handleStartChat = (prompt: string) => {
    updateTab(activeTabId, {
      initialPrompt: prompt,
      activePrompt: prompt,
      hasStartedChat: true,
      title: prompt.length > 30 ? prompt.slice(0, 30) + "…" : prompt,
      isGenerating: true,
    });
    // Simulate generation ending
    setTimeout(() => updateTab(activeTabId, { isGenerating: false }), 3000);
  };

  const handleSendMessage = (text: string) => {
    updateTab(activeTabId, {
      activePrompt: text,
      title: activeTab.title === "New Tab"
        ? (text.length > 30 ? text.slice(0, 30) + "…" : text)
        : activeTab.title,
      isGenerating: true,
    });
    // Simulate generation ending
    setTimeout(() => updateTab(activeTabId, { isGenerating: false }), 3000);

    if (!activeTab.isDashboardOpen) {
      setTimeout(() => {
        updateTab(activeTabId, { isDashboardOpen: true });
        setIsSidebarOpen(false);
      }, 1000);
    }
  };

  const handleNewSession = () => {
    // Open a fresh tab
    const newTab = createTab();
    setTabs(prev => [...prev, newTab]);
    setActiveTabId(newTab.id);
    setSelectedSessionId(undefined);
  };

  const handleSelectSession = (id: string) => {
    setSelectedSessionId(id);
    const session = sessions.find(s => s.id === id);
    // Open in current tab if it's empty, otherwise create new
    if (!activeTab.hasStartedChat) {
      updateTab(activeTabId, {
        hasStartedChat: true,
        title: session?.title ?? `Session ${id}`,
        initialPrompt: undefined,
      });
    } else {
      const newTab = createTab();
      newTab.hasStartedChat = true;
      newTab.title = session?.title ?? `Session ${id}`;
      setTabs(prev => [...prev, newTab]);
      setActiveTabId(newTab.id);
    }
  };

  const handleRenameSession = useCallback((id: string, newTitle: string) => {
    setSessions((prev) => prev.map((s) => s.id === id ? { ...s, title: newTitle } : s));
    showNotification("Session renamed");
  }, [showNotification]);

  const handleDeleteSession = useCallback((id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    if (selectedSessionId === id) {
      setSelectedSessionId(undefined);
    }
    showNotification("Session deleted");
  }, [selectedSessionId, showNotification]);

  const handleShareSession = useCallback((id: string) => {
    const session = sessions.find((s) => s.id === id);
    if (session) {
      navigator.clipboard.writeText(`synmax.ai/session/${id}`).catch(() => {});
      showNotification(`Link copied for "${session.title}"`);
    }
  }, [sessions, showNotification]);

  const handleArchiveSession = useCallback((id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    if (selectedSessionId === id) {
      setSelectedSessionId(undefined);
    }
    showNotification("Session archived");
  }, [selectedSessionId, showNotification]);

  const handleSchedulePrompt = useCallback((scheduled: ScheduledPrompt) => {
    setScheduledPrompts(prev => [...prev, scheduled]);
  }, []);

  const handleDeleteScheduled = useCallback((id: string) => {
    setScheduledPrompts(prev => prev.filter(s => s.id !== id));
    showNotification("Scheduled prompt deleted");
  }, [showNotification]);

  const handleDataModify = useCallback((overrides: Record<string, Record<string, string | number>[]>) => {
    setTabs(prev => prev.map(t => t.id === activeTabId
      ? { ...t, dataOverrides: { ...t.dataOverrides, ...overrides } }
      : t
    ));
  }, [activeTabId]);

  const handleInjectChatMessage = useCallback((userText: string, assistantText: string) => {
    setTabs(prev => prev.map(t => t.id === activeTabId
      ? { ...t, externalMessages: [...t.externalMessages, { userText, assistantText }] }
      : t
    ));
  }, [activeTabId]);

  // --- Hyperion ↔ Agent transition ---
  const handleLegacyTransition = useCallback((ctx: HyperionContext) => {
    setIsTransitioning(true);

    // Check if there's meaningful context (sub-regions or well statuses selected)
    const hasContext = ctx.regionFilter.subRegions.length > 0 || ctx.searchQuery.trim() !== "";

    setTimeout(() => {
      if (hasContext) {
        // Context-driven: create session with auto-generated prompt + dashboard
        const prompt = contextToPrompt(ctx);
        const newTab = createTab(prompt, ctx);
        newTab.isGenerating = true;
        setTabs(prev => [...prev, newTab]);
        setActiveTabId(newTab.id);
        setIsSidebarOpen(false);

        // Auto-open dashboard
        setTimeout(() => {
          setTabs(prev => prev.map(t => t.id === newTab.id
            ? { ...t, isDashboardOpen: true, isGenerating: false }
            : t
          ));
        }, 1200);
      } else {
        // No specific context — go to landing page, but mark tab as coming from Hyperion
        const emptyTab = tabs.find(t => !t.hasStartedChat);
        if (emptyTab) {
          setActiveTabId(emptyTab.id);
          // Mark existing empty tab as Hyperion-sourced so return button appears
          setTabs(prev => prev.map(t => t.id === emptyTab.id ? { ...t, hyperionSource: ctx } : t));
        } else {
          const newTab = createTab(undefined, ctx);
          setTabs(prev => [...prev, newTab]);
          setActiveTabId(newTab.id);
        }
        setIsSidebarOpen(true);
      }
      setAppMode("agent");
      setTimeout(() => setIsTransitioning(false), 400);
    }, 400);
  }, [tabs]);

  const handleReturnToMap = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(() => {
      setAppMode("hyperion");
      setTimeout(() => setIsTransitioning(false), 400);
    }, 400);
  }, []);

  const handleModeSwitch = useCallback((mode: "hyperion" | "agent") => {
    if (mode === appMode || isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setAppMode(mode);
      if (mode === "agent" && !tabs.some(t => t.hasStartedChat)) {
        // If no active session, just show homescreen
      }
      setTimeout(() => setIsTransitioning(false), 400);
    }, 400);
  }, [appMode, isTransitioning, tabs]);

  const toggleChatCollapse = useCallback(() => {
    setIsChatCollapsed(prev => {
      const newValue = !prev;
      localStorage.setItem('chatCollapsed', String(newValue));
      return newValue;
    });
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsDragging(true);
    e.preventDefault();
  }, []);

  // Document-level mouse move/up for reliable drag tracking
  useEffect(() => {
    if (!isDragging) return;

    document.body.style.cursor = "col-resize";

    const handleMove = (e: MouseEvent) => {
      const currentRef = mainContentRef.current;
      if (!currentRef) return;
      const rect = currentRef.getBoundingClientRect();
      const newWidthPercent = ((e.clientX - rect.left) / rect.width) * 100;
      updateTab(activeTabId, { chatWidthPercent: Math.max(25, Math.min(75, newWidthPercent)) });
    };

    const handleUp = () => {
      setIsDragging(false);
    };

    document.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseup", handleUp);
    return () => {
      document.body.style.cursor = "";
      document.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseup", handleUp);
    };
  }, [isDragging, activeTabId, updateTab]);

  // Build tab data for the tab bar
  const tabBarData: TabData[] = tabs.map(t => ({
    id: t.id,
    title: t.title,
    prompt: t.activePrompt,
    hasActivity: false,
    isGenerating: t.isGenerating,
    hasHyperionSource: !!t.hyperionSource,
  }));

  // Shorthand for active tab state
  const hasStartedChat = activeTab.hasStartedChat;
  const isDashboardOpen = activeTab.isDashboardOpen;
  const isDashboardExpanded = activeTab.isDashboardExpanded;
  const chatWidthPercent = activeTab.chatWidthPercent;

  return (
    <div className={cn(
      "relative flex h-screen w-full overflow-hidden font-['Inter',sans-serif] selection:bg-[#00A1E1]/20 transition-colors duration-300",
      isDark
        ? "bg-[#0f1a20] text-[#e0e8ec]"
        : "bg-[#edf3f5] text-[#00171F]"
    )}>

      {/* Toast notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className={cn(
              "fixed top-5 left-1/2 -translate-x-1/2 z-[200] text-white text-[13px] font-medium px-5 py-2.5 rounded-full shadow-lg tracking-[-0.1px]",
              isDark ? "bg-[#e0e8ec] text-[#0f1a20]" : "bg-[#2c294f] text-white"
            )}
          >
            {notification}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════ HYPERION MAP VIEW ═══════ */}
      <motion.div
        className="absolute inset-0 z-10"
        style={{ display: appMode === "hyperion" && !isTransitioning ? "flex" : appMode === "hyperion" && isTransitioning ? "flex" : "none" }}
        animate={{
          scale: appMode === "agent" ? 0.92 : 1,
          opacity: appMode === "agent" ? 0 : 1,
          filter: appMode === "agent" ? "blur(4px)" : "blur(0px)",
        }}
        transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
      >
        <HyperionMapView onAnalyzeWithAI={handleLegacyTransition} />
      </motion.div>

      {/* ═══════ AGENT VIEW ═══════ */}
      <motion.div
        className="absolute inset-0 z-20 flex"
        style={{ display: appMode === "agent" ? "flex" : isTransitioning ? "flex" : "none" }}
        initial={false}
        animate={{
          x: appMode === "agent" ? 0 : "100%",
          opacity: appMode === "agent" ? 1 : 0,
        }}
        transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
      >
        {/* Sidebar */}
        <Sidebar
          isOpen={isSidebarOpen}
          onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
          onNewSession={handleNewSession}
          onSelectSession={handleSelectSession}
          selectedSessionId={selectedSessionId}
          sessions={sessions}
          scheduledPrompts={scheduledPrompts}
          onRenameSession={handleRenameSession}
          onDeleteSession={handleDeleteSession}
          onShareSession={handleShareSession}
          onArchiveSession={handleArchiveSession}
          onDeleteScheduled={handleDeleteScheduled}
          onSearchClick={() => setIsSearchOpen(true)}
          onSwitchToHyperion={handleReturnToMap}
        />

        {/* Search Sessions Modal */}
        <SearchSessionsModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          sessions={sessions}
          onSelectSession={handleSelectSession}
        />

      {/* Main Content Area */}
      <div
        className={cn(
          "flex-1 flex flex-col min-w-0 relative",
          isDragging && "select-none"
        )}
        ref={mainContentRef}
      >
        {/* Session Tabs Bar - always visible when there are tabs */}
        {tabs.length > 0 && (
          <SessionTabs
            tabs={tabBarData}
            activeTabId={activeTabId}
            onSelectTab={handleSelectTab}
            onCloseTab={handleCloseTab}
            onNewTab={handleNewTab}
            onReturnToMap={handleReturnToMap}
          />
        )}

        {/* Tab content — all tabs rendered, only active visible (preserves state) */}
        <div className="flex-1 flex min-w-0 overflow-hidden relative">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTabId;
            const tabDashboardOpen = tab.isDashboardOpen;
            const tabDashboardExpanded = tab.isDashboardExpanded;
            const tabChatWidth = tab.chatWidthPercent;

            return (
              <div
                key={tab.id}
                className="absolute inset-0 flex min-w-0"
                style={{ display: isActive ? "flex" : "none" }}
              >
                {!tab.hasStartedChat ? (
                  <div className="flex-1 flex min-w-0">
                    <HomeScreen
                      onStartChat={handleStartChat}
                      userName="John"
                      onSchedulePrompt={handleSchedulePrompt}
                    />
                  </div>
                ) : (
                  <div className="flex-1 flex min-w-0">
                    {/* Chat Area */}
                    <div
                      className={cn(
                        "flex flex-col min-w-0 h-full",
                        isDragging ? "" : "transition-all duration-300",
                        isChatCollapsed || tabDashboardExpanded
                          ? "w-12 shrink-0"
                          : !tabDashboardOpen
                            ? "w-full"
                            : ""
                      )}
                      style={
                        tabDashboardOpen && !isChatCollapsed && !tabDashboardExpanded
                          ? { width: `${tabChatWidth}%` }
                          : undefined
                      }
                    >
                      <ChatArea
                          onSendMessage={handleSendMessage}
                          isSidebarOpen={isSidebarOpen}
                          isDashboardOpen={tabDashboardOpen}
                          isChatCollapsed={isChatCollapsed || tabDashboardExpanded}
                          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
                          toggleDashboard={() => updateTab(tab.id, { isDashboardOpen: !tabDashboardOpen })}
                          toggleChatCollapse={() => {
                            if (tabDashboardExpanded) {
                              updateTab(tab.id, { isDashboardExpanded: false });
                            } else {
                              toggleChatCollapse();
                            }
                          }}
                          initialPrompt={tab.initialPrompt}
                          onSchedulePrompt={handleSchedulePrompt}
                          onDataModify={handleDataModify}
                          externalMessages={tab.externalMessages}
                          hyperionSource={tab.hyperionSource}
                      />
                    </div>

                    {/* Draggable Divider */}
                    {tabDashboardOpen && !isChatCollapsed && !tabDashboardExpanded && isActive && (
                      <div
                        onMouseDown={handleMouseDown}
                        className={cn(
                          "relative w-0 h-full z-30 shrink-0 group",
                          "cursor-col-resize"
                        )}
                      >
                        <div
                          className={cn(
                            "absolute top-0 left-[-1px] w-[2px] h-full transition-colors duration-150",
                            isDragging
                              ? "bg-[#00A1E1]"
                              : isDark
                                ? "bg-white/10 group-hover:bg-[#00A1E1]/60"
                                : "bg-[#d1d9de] group-hover:bg-[#00A1E1]/60"
                          )}
                        />
                        <div className="absolute top-0 left-[-5px] w-[10px] h-full" />
                        <div
                          className={cn(
                            "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-150",
                            isDragging && "opacity-100"
                          )}
                        >
                          {[0, 1, 2, 3, 4].map((i) => (
                            <div
                              key={i}
                              className={cn(
                                "w-[3px] h-[3px] rounded-full",
                                isDragging
                                  ? "bg-[#00A1E1]"
                                  : isDark
                                    ? "bg-white/40"
                                    : "bg-[#00171F]/25"
                              )}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Dashboard */}
                    {tabDashboardOpen && (
                      <div
                        className={cn(
                          "h-full overflow-hidden z-20 shrink-0",
                          isDragging ? "" : "transition-all duration-300"
                        )}
                        style={{
                          width: tabDashboardExpanded || isChatCollapsed
                            ? "calc(100% - 48px)"
                            : `${100 - tabChatWidth}%`,
                        }}
                      >
                        <div className="h-full min-w-0">
                          <OutputDashboard
                            isOpen={true}
                            onClose={() => updateTab(tab.id, { isDashboardOpen: false, isDashboardExpanded: false })}
                            isExpanded={tabDashboardExpanded}
                            onToggleExpand={() => updateTab(tab.id, { isDashboardExpanded: !tabDashboardExpanded })}
                            activePrompt={tab.activePrompt}
                            onSendFollowUp={handleSendMessage}
                            externalDataOverrides={tab.dataOverrides}
                            onInjectChatMessage={handleInjectChatMessage}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      </motion.div>
    </div>
  );
}
