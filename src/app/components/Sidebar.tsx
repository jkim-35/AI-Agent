import { useState, useRef, useEffect } from "react";
import {
  Plus,
  Search,
  FolderKanban,
  Calendar,
  Clock,
  PanelLeftClose,
  Anchor,
  Droplets,
  MoreHorizontal,
  Pencil,
  Trash2,
  Share2,
  Archive,
  Check,
  X,
  CalendarClock,
  Timer,
  Repeat,
  Database,
  Ship,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ChevronDown,
  ChevronRight,
  Sun,
  Moon,
  Map,
  Eye,
  Satellite,
  Navigation,
} from "lucide-react";
import { cn } from "../../lib/utils";
import type { Session } from "../data/mockData";
import type { ScheduledPrompt } from "./PromptSchedulerModal";
import { dataLinks, type DataLink } from "../data/mockData";
import { useTheme } from "./ThemeContext";
import svgPaths from "../../imports/svg-0hkkvg107c";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  onNewSession: () => void;
  onSelectSession: (id: string) => void;
  selectedSessionId?: string;
  sessions: Session[];
  scheduledPrompts: ScheduledPrompt[];
  onRenameSession: (id: string, newTitle: string) => void;
  onDeleteSession: (id: string) => void;
  onShareSession: (id: string) => void;
  onArchiveSession: (id: string) => void;
  onDeleteScheduled: (id: string) => void;
  onSearchClick: () => void;
  onSwitchToHyperion?: () => void;
}

function SynmaxLogo() {
  const { isDark } = useTheme();
  return (
    <svg width="140" height="34" viewBox="0 0 139.785 33.9234" fill="none" className="shrink-0">
      <path clipRule="evenodd" d={svgPaths.p791ea80} fill={isDark ? "#e0e8ec" : "#2C294F"} fillRule="evenodd" />
      <path d={svgPaths.p17fd1900} fill={isDark ? "#e0e8ec" : "#2C294F"} />
      <path d={svgPaths.p24ec0900} fill={isDark ? "#e0e8ec" : "#2C294F"} />
      <path d={svgPaths.p3b292700} fill={isDark ? "#e0e8ec" : "#2C294F"} />
      <path d={svgPaths.p33a80800} fill={isDark ? "#e0e8ec" : "#2C294F"} />
      <path d={svgPaths.p1db96e80} fill={isDark ? "#e0e8ec" : "#2C294F"} />
      <path d={svgPaths.p3ae1af80} fill={isDark ? "#e0e8ec" : "#2C294F"} />
      <path d={svgPaths.p226e1000} fill={isDark ? "#e0e8ec" : "#2C294F"} />
      <path d={svgPaths.p48e900} fill={isDark ? "#e0e8ec" : "#2C294F"} />
      <path d={svgPaths.pbf6b400} fill={isDark ? "#e0e8ec" : "#2C294F"} />
      <path d={svgPaths.p10f79770} fill={isDark ? "#e0e8ec" : "#2C294F"} />
      <path d={svgPaths.p1db7d1c0} fill={isDark ? "#e0e8ec" : "#2C294F"} />
      <path d={svgPaths.p2b4c4c80} fill={isDark ? "#e0e8ec" : "#2C294F"} />
    </svg>
  );
}

function SynmaxIcon() {
  const { isDark } = useTheme();
  return (
    <svg width="28" height="28" viewBox="0 0 62.6441 60.6358" fill="none" className="shrink-0">
      <path clipRule="evenodd" d={svgPaths.pfbfa80} fill={isDark ? "#e0e8ec" : "#2C294F"} fillRule="evenodd" />
    </svg>
  );
}

// ── Context Menu ──

interface ContextMenuProps {
  x: number;
  y: number;
  sessionId: string;
  sessionTitle: string;
  onRename: () => void;
  onDelete: () => void;
  onShare: () => void;
  onArchive: () => void;
  onClose: () => void;
}

function SessionContextMenu({ x, y, onRename, onDelete, onShare, onArchive, onClose }: ContextMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  // Ensure menu stays within viewport
  useEffect(() => {
    if (menuRef.current) {
      const rect = menuRef.current.getBoundingClientRect();
      if (rect.bottom > window.innerHeight) {
        menuRef.current.style.top = `${y - rect.height}px`;
      }
      if (rect.right > window.innerWidth) {
        menuRef.current.style.left = `${x - rect.width}px`;
      }
    }
  }, [x, y]);

  const menuItems = [
    { label: "Rename", icon: <Pencil size={13} />, action: onRename, color: "text-[#00171F]/60" },
    { label: "Share", icon: <Share2 size={13} />, action: onShare, color: "text-[#00171F]/60" },
    { label: "Archive", icon: <Archive size={13} />, action: onArchive, color: "text-[#00171F]/60" },
    { label: "Delete", icon: <Trash2 size={13} />, action: onDelete, color: "text-red-500" },
  ];

  return (
    <div
      ref={menuRef}
      className="fixed z-[100] bg-white rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.12)] border border-black/8 py-1.5 w-[172px] overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      style={{ top: y, left: x }}
    >
      {menuItems.map((item, idx) => (
        <div key={item.label}>
          {idx === menuItems.length - 1 && (
            <div className="h-px bg-black/8 mx-2.5 my-1" />
          )}
          <button
            onClick={() => {
              item.action();
              onClose();
            }}
            className={cn(
              "w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] font-medium tracking-[-0.1px] transition-colors hover:bg-[#EDF3F5]",
              item.color
            )}
          >
            {item.icon}
            {item.label}
          </button>
        </div>
      ))}
    </div>
  );
}

// ── Session Item with inline rename + context menu ──

function SessionItem({
  session,
  isSelected,
  isMaritime,
  onSelect,
  onRename,
  onDelete,
  onShare,
  onArchive,
}: {
  session: Session;
  isSelected: boolean;
  isMaritime: boolean;
  onSelect: () => void;
  onRename: (newTitle: string) => void;
  onDelete: () => void;
  onShare: () => void;
  onArchive: () => void;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(session.title);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [isMoreHovered, setIsMoreHovered] = useState(false);
  const [isRowHovered, setIsRowHovered] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { isDark } = useTheme();

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const handleMoreClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setContextMenu({ x: rect.right + 4, y: rect.top });
  };

  const commitRename = () => {
    const trimmed = editValue.trim();
    if (trimmed && trimmed !== session.title) {
      onRename(trimmed);
    } else {
      setEditValue(session.title);
    }
    setIsEditing(false);
  };

  const cancelRename = () => {
    setEditValue(session.title);
    setIsEditing(false);
  };

  const startRename = () => {
    setEditValue(session.title);
    setIsEditing(true);
  };

  return (
    <>
      <div
        onClick={() => !isEditing && onSelect()}
        onContextMenu={handleContextMenu}
        className={cn(
          "group w-full text-left p-2 rounded-[10px] transition-colors relative",
          isDark
            ? cn(
                isSelected && "bg-white/8",
                !isSelected && isRowHovered && !isMoreHovered && "bg-white/8",
                isEditing && "bg-white/8 ring-1 ring-[#00A1E1]/30"
              )
            : cn(
                isSelected && "bg-black/5",
                !isSelected && isRowHovered && !isMoreHovered && "bg-black/5",
                isEditing && "bg-black/5 ring-1 ring-[#00A1E1]/30"
              )
        )}
        onMouseEnter={() => setIsRowHovered(true)}
        onMouseLeave={() => { setIsRowHovered(false); setIsMoreHovered(false); }}
      >
        {/* More button — visible on hover */}
        {!isEditing && (
          <button
            onClick={handleMoreClick}
            onMouseEnter={() => setIsMoreHovered(true)}
            onMouseLeave={() => setIsMoreHovered(false)}
            className={cn(
              "absolute top-2.5 right-2 p-1 rounded-md transition-all",
              isDark ? "text-white/30" : "text-[#00171F]/30",
              isRowHovered ? "opacity-100" : "opacity-0",
              isDark
                ? isMoreHovered && "bg-white/10 text-white/60"
                : isMoreHovered && "bg-black/8 text-[#00171F]/60"
            )}
          >
            <MoreHorizontal size={14} />
          </button>
        )}

        <div className="flex items-center gap-2 mb-1">
          {isMaritime ? (
            <Anchor size={14} className={isDark ? "text-white/40 shrink-0" : "text-[#00171F]/40 shrink-0"} />
          ) : (
            <Droplets size={14} className={isDark ? "text-white/40 shrink-0" : "text-[#00171F]/40 shrink-0"} />
          )}

          {isEditing ? (
            <div className="flex items-center gap-1 flex-1 min-w-0">
              <input
                ref={inputRef}
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") commitRename();
                  if (e.key === "Escape") cancelRename();
                }}
                onBlur={commitRename}
                className="flex-1 min-w-0 text-[13px] font-medium text-[#00171F] bg-white border border-[#00A1E1]/30 rounded-md px-2 py-0.5 outline-none focus:border-[#00A1E1] focus:ring-1 focus:ring-[#00A1E1]/20 transition-all"
                onClick={(e) => e.stopPropagation()}
              />
              <button
                onClick={(e) => { e.stopPropagation(); commitRename(); }}
                className="p-0.5 text-[#00E96C] hover:bg-[#00E96C]/10 rounded transition-colors"
              >
                <Check size={12} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); cancelRename(); }}
                className="p-0.5 text-[#00171F]/30 hover:bg-black/5 rounded transition-colors"
              >
                <X size={12} />
              </button>
            </div>
          ) : (
            <span className={cn("text-[14px] font-medium tracking-[-0.15px] truncate leading-5 pr-6", isDark ? "text-white/60" : "text-[#00171F]/60")}>
              {session.title}
            </span>
          )}
        </div>

        {!isEditing && (
          <>
            <p className={cn("text-[12px] font-medium truncate pl-[22px] leading-4", isDark ? "text-white/40" : "text-[#00171F]/40")}>
              {session.preview}
            </p>
            <div className={cn("text-[10px] font-medium pl-[22px] mt-1 flex items-center gap-1.5 tracking-[0.12px]", isDark ? "text-white/30" : "text-[#00171F]/30")}>
              <Clock size={10} />
              {session.date}
            </div>
          </>
        )}
      </div>

      {/* Context Menu Portal */}
      {contextMenu && (
        <SessionContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          sessionId={session.id}
          sessionTitle={session.title}
          onRename={startRename}
          onDelete={onDelete}
          onShare={onShare}
          onArchive={onArchive}
          onClose={() => setContextMenu(null)}
        />
      )}
    </>
  );
}

// ── Main Sidebar ──

export function Sidebar({
  isOpen,
  onToggle,
  onNewSession,
  onSelectSession,
  selectedSessionId,
  sessions,
  scheduledPrompts,
  onRenameSession,
  onDeleteSession,
  onShareSession,
  onArchiveSession,
  onDeleteScheduled,
  onSearchClick,
  onSwitchToHyperion,
}: SidebarProps) {
  const [activeTab, setActiveTab] = useState<"ongoing" | "scheduled">("ongoing");
  const [isDataLinksExpanded, setIsDataLinksExpanded] = useState(false);
  const [isProductsExpanded, setIsProductsExpanded] = useState(false);

  const formatScheduleDate = (dateStr: string) => {
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const freqLabel = (f: string) => {
    const labels: Record<string, string> = {
      once: "One-time",
      daily: "Daily",
      weekly: "Weekly",
      monthly: "Monthly"
    };
    return labels[f] || f;
  };

  const { theme, toggleTheme } = useTheme();

  return (
    <div className={cn(
      "h-full border-r flex flex-col transition-all duration-300 shrink-0 font-['Inter',sans-serif]",
      isOpen ? "w-[280px]" : "w-16",
      theme === "dark"
        ? "bg-[#0a1419] border-white/10 text-[#e0e8ec]"
        : "bg-[#edf3f5] border-black/15 text-[#00171F]"
    )}>
      {/* Logo + Collapse Toggle */}
      <div className={cn(
        "flex items-center shrink-0",
        isOpen ? "px-6 pt-6 pb-[26px] justify-between" : "p-3 justify-center pt-6 pb-[26px]"
      )}>
        {isOpen ? (
          <>
            <SynmaxLogo />
            <button
              onClick={onToggle}
              className={cn(
                "p-1 rounded transition-colors",
                theme === "dark" ? "hover:bg-white/10 text-[#e0e8ec]" : "hover:bg-black/5 text-[#2C294F]"
              )}
              title="Collapse Sidebar"
            >
              <PanelLeftClose size={16} />
            </button>
          </>
        ) : (
          <button
            onClick={onToggle}
            className={cn(
              "p-1.5 rounded-lg transition-colors",
              theme === "dark" ? "hover:bg-white/10" : "hover:bg-black/5"
            )}
            title="Expand Sidebar"
          >
            <SynmaxIcon />
          </button>
        )}
      </div>

      {/* Menus */}
      <div className={cn(isOpen ? "px-5 pb-[18px]" : "px-2 pb-[18px]")}>
        {/* Create New Session Button */}
        {isOpen ? (
          <button
            onClick={onNewSession}
            className="w-full py-2.5 px-5 rounded-full text-white font-medium tracking-[-0.3px] flex items-center justify-center gap-2 mb-4 font-[Inter] text-[14px]"
            style={{
              backgroundImage: `url("data:image/svg+xml;utf8,<svg viewBox='0 0 232 44' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%25' width='100%25' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(17.678 14.15 -35.514 -9.4543 14.848 -34.5)'><stop stop-color='rgba(46,224,170,1)' offset='0'/><stop stop-color='rgba(30,169,219,1)' offset='0.61019'/><stop stop-color='rgba(48,129,183,1)' offset='0.78586'/><stop stop-color='rgba(66,90,147,1)' offset='0.96154'/></radialGradient></defs></svg>")`
            }}
          >
            <Plus size={18} strokeWidth={1.5} />
            Create New Session
          </button>
        ) : (
          <button
            onClick={onNewSession}
            className="w-10 h-10 mx-auto rounded-full text-white flex items-center justify-center hover:opacity-90 transition-opacity mb-3"
            style={{
              backgroundImage: `url("data:image/svg+xml;utf8,<svg viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%25' width='100%25' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(2.2 3.8 -3.8 2.2 7 5.5)'><stop stop-color='rgba(46,224,170,1)' offset='0'/><stop stop-color='rgba(30,169,219,1)' offset='0.55586'/><stop stop-color='rgba(48,129,183,1)' offset='0.7587'/><stop stop-color='rgba(66,90,147,1)' offset='0.96154'/></radialGradient></defs></svg>")`
            }}
            title="Create New Session"
          >
            <Plus size={18} strokeWidth={1.5} />
          </button>
        )}

        {/* Search & Saved links */}
        {isOpen ? (
          <div className="space-y-0.5">
            <button className={cn(
              "w-full flex items-center gap-3 px-2 py-2.5 rounded text-[14px] tracking-[-0.25px] transition-colors",
              theme === "dark" ? "text-[#e0e8ec] hover:bg-white/8" : "text-[#14113b] hover:bg-black/5"
            )} onClick={onSearchClick}>
              <Search size={18} strokeWidth={2} className={theme === "dark" ? "text-[#e0e8ec]/70" : "text-[#2C294F]"} />
              Search Sessions
            </button>
            
            {/* Data Library Dropdown */}
            <div className="space-y-0.5">
              <button 
                className={cn(
                  "w-full flex items-center gap-3 px-2 py-2.5 rounded text-[14px] tracking-[-0.25px] transition-colors",
                  theme === "dark" ? "text-[#e0e8ec] hover:bg-white/8" : "text-[#14113b] hover:bg-black/5"
                )}
                onClick={() => setIsDataLinksExpanded(!isDataLinksExpanded)}
              >
                <Database size={18} strokeWidth={2} className={theme === "dark" ? "text-[#e0e8ec]/70" : "text-[#2C294F]"} />
                <span className="flex-1 text-left">Data Library</span>
                {isDataLinksExpanded ? (
                  <ChevronDown size={16} className={theme === "dark" ? "text-[#e0e8ec]/40" : "text-[#2C294F]/40"} />
                ) : (
                  <ChevronRight size={16} className={theme === "dark" ? "text-[#e0e8ec]/40" : "text-[#2C294F]/40"} />
                )}
              </button>
              
              {/* Dropdown Content */}
              {isDataLinksExpanded && (
                <div className="pl-2 space-y-0 animate-in fade-in slide-in-from-top-1 duration-200">
                  {dataLinks.map((link) => {
                    const statusConfig = {
                      connected: { icon: CheckCircle2, color: '#07c881', label: 'Connected' },
                      disconnected: { icon: XCircle, color: '#00171F', label: 'Disconnected' },
                      error: { icon: AlertCircle, color: '#ef4444', label: 'Error' },
                    };
                    const config = statusConfig[link.status];
                    const StatusIcon = config.icon;
                    const typeIcon = link.type === 'ep' ? Droplets : link.type === 'maritime' ? Ship : Database;
                    const TypeIcon = typeIcon;

                    return (
                      <div
                        key={link.id}
                        className="group w-full px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                        title={link.description}
                      >
                        <div className="flex items-center gap-2 mb-0.5">
                          <div
                            className="w-5 h-5 rounded flex items-center justify-center shrink-0"
                            style={{
                              backgroundColor: link.type === 'ep' ? '#07c88110' : link.type === 'maritime' ? '#00a4e810' : '#00171F10'
                            }}
                          >
                            <TypeIcon
                              size={11}
                              style={{
                                color: link.type === 'ep' ? '#07c881' : link.type === 'maritime' ? '#00a4e8' : '#00171F'
                              }}
                            />
                          </div>
                          <span className={cn(
                            "text-[12px] font-semibold tracking-[-0.1px] flex-1 truncate",
                            theme === "dark" ? "text-[#e0e8ec]/70" : "text-[#00171F]/70"
                          )}>
                            {link.name}
                          </span>
                          <StatusIcon
                            size={12}
                            style={{ color: config.color }}
                            className={link.status === 'disconnected' ? 'opacity-30' : ''}
                          />
                        </div>
                        <p className={cn(
                          "text-[10px] pl-7 truncate leading-tight",
                          theme === "dark" ? "text-[#e0e8ec]/35" : "text-[#00171F]/35"
                        )}>
                          {link.lastSync && link.status === 'connected' ? `Synced ${link.lastSync}` : link.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <button className={cn(
              "w-full flex items-center gap-3 px-2 py-2.5 rounded text-[14px] tracking-[-0.25px] transition-colors",
              theme === "dark" ? "text-[#e0e8ec] hover:bg-white/8" : "text-[#14113b] hover:bg-black/5"
            )}>
              <FolderKanban size={18} strokeWidth={2} className={theme === "dark" ? "text-[#e0e8ec]/70" : "text-[#2C294F]"} />
              Projects
            </button>

            {/* Products Dropdown */}
            <div className="space-y-0.5">
              <button
                className={cn(
                  "w-full flex items-center gap-3 px-2 py-2.5 rounded text-[14px] tracking-[-0.25px] transition-colors",
                  theme === "dark" ? "text-[#e0e8ec] hover:bg-white/8" : "text-[#14113b] hover:bg-black/5"
                )}
                onClick={() => setIsProductsExpanded(!isProductsExpanded)}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={theme === "dark" ? "text-[#e0e8ec]/70" : "text-[#2C294F]"}>
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
                </svg>
                <span className="flex-1 text-left">Products</span>
                {isProductsExpanded ? (
                  <ChevronDown size={16} className={theme === "dark" ? "text-[#e0e8ec]/40" : "text-[#2C294F]/40"} />
                ) : (
                  <ChevronRight size={16} className={theme === "dark" ? "text-[#e0e8ec]/40" : "text-[#2C294F]/40"} />
                )}
              </button>

              {isProductsExpanded && (
                <div className="pl-2 space-y-0 animate-in fade-in slide-in-from-top-1 duration-200">
                  {[
                    { name: "Hyperion", description: "E&P Geo Intelligence", icon: (
                      <svg viewBox="0 0 62.6441 60.6358" className="w-[11px] h-[11px]" fill="none">
                        <path clipRule="evenodd" d={svgPaths.pfbfa80} fill="currentColor" fillRule="evenodd" />
                      </svg>
                    ), color: "#0DC0D4" },
                    { name: "Vulcan", description: "Construction Monitoring", icon: <Satellite size={11} strokeWidth={1.8} />, color: "#f59e0b" },
                    { name: "Theia", description: "Satellite Analytics", icon: <Eye size={11} strokeWidth={1.8} />, color: "#8b5cf6" },
                    { name: "Leviaton", description: "LNG Vessel Tracking", icon: <Navigation size={11} strokeWidth={1.8} />, color: "#00a4e8" },
                  ].map(product => (
                    <div
                      key={product.name}
                      className={cn(
                        "group w-full px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer",
                        product.name === "Hyperion" && onSwitchToHyperion
                          ? (theme === "dark" ? "hover:bg-white/10" : "hover:bg-black/5")
                          : ""
                      )}
                      onClick={product.name === "Hyperion" && onSwitchToHyperion ? onSwitchToHyperion : undefined}
                    >
                      <div className="flex items-center gap-2 mb-0.5">
                        <div
                          className="w-5 h-5 rounded flex items-center justify-center shrink-0"
                          style={{ backgroundColor: `${product.color}10` }}
                        >
                          <span style={{ color: product.color }}>{product.icon}</span>
                        </div>
                        <span className={cn(
                          "text-[12px] font-semibold tracking-[-0.1px] flex-1 truncate",
                          theme === "dark" ? "text-[#e0e8ec]/70" : "text-[#00171F]/70"
                        )}>
                          {product.name}
                        </span>
                      </div>
                      <p className={cn(
                        "text-[10px] pl-7 truncate leading-tight",
                        theme === "dark" ? "text-[#e0e8ec]/35" : "text-[#00171F]/35"
                      )}>
                        {product.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-1 flex flex-col items-center">
            <button className={cn(
              "p-2.5 rounded-lg transition-colors",
              theme === "dark" ? "hover:bg-white/10 text-[#e0e8ec]/60" : "hover:bg-black/5 text-[#2C294F]/60"
            )} title="Search Sessions" onClick={onSearchClick}>
              <Search size={18} />
            </button>
            <button className={cn(
              "p-2.5 rounded-lg transition-colors",
              theme === "dark" ? "hover:bg-white/10 text-[#e0e8ec]/60" : "hover:bg-black/5 text-[#2C294F]/60"
            )} title="Data Library">
              <Database size={18} />
            </button>
            <button className={cn(
              "p-2.5 rounded-lg transition-colors",
              theme === "dark" ? "hover:bg-white/10 text-[#e0e8ec]/60" : "hover:bg-black/5 text-[#2C294F]/60"
            )} title="Projects">
              <FolderKanban size={18} />
            </button>
            <button className={cn(
              "p-2.5 rounded-lg transition-colors",
              theme === "dark" ? "hover:bg-white/10 text-[#e0e8ec]/60" : "hover:bg-black/5 text-[#2C294F]/60"
            )} title="Products">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Session History with Tabs */}
      <div className="flex-1 overflow-y-auto px-5 mt-[10px] flex flex-col">
        {isOpen ? (
          <>
            {/* Tabs */}
            <p className={cn("text-[11px] font-semibold uppercase tracking-[0.5px] mb-1.5", theme === "dark" ? "text-white/40" : "text-[#00171F]/40")}>Sessions</p>
            <div className="flex items-center gap-1 mb-2">
              <button
                onClick={() => setActiveTab("ongoing")}
                className={cn(
                  "py-2 mr-3 text-[12px] font-semibold uppercase tracking-[0.6px] transition-all border-b-2",
                  activeTab === "ongoing"
                    ? "text-[#0DC0D4] border-[#0DC0D4]"
                    : theme === "dark" ? "text-white/30 border-transparent hover:text-white/50" : "text-[#00171F]/30 border-transparent hover:text-[#00171F]/50"
                )}
              >
                Ongoing
              </button>
              <button
                onClick={() => setActiveTab("scheduled")}
                className={cn(
                  "py-2 mr-3 text-[12px] font-semibold uppercase tracking-[0.6px] transition-all border-b-2 relative",
                  activeTab === "scheduled"
                    ? "text-[#0DC0D4] border-[#0DC0D4]"
                    : theme === "dark" ? "text-white/30 border-transparent hover:text-white/50" : "text-[#00171F]/30 border-transparent hover:text-[#00171F]/50"
                )}
              >
                Scheduled
                {scheduledPrompts.length > 0 && (
                  <span className="absolute top-[3px] -right-[2.5px] w-4 h-4 bg-[#07c881] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                    {scheduledPrompts.length}
                  </span>
                )}
              </button>
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto -mx-5 px-5">
              {activeTab === "ongoing" ? (
                <div className="space-y-0">
                  {sessions.map((session) => {
                    const isMaritime = session.title.toLowerCase().includes('vessel') ||
                      session.title.toLowerCase().includes('ais') ||
                      session.title.toLowerCase().includes('fleet') ||
                      session.title.toLowerCase().includes('spoof');
                    const isSelected = selectedSessionId === session.id;

                    return (
                      <SessionItem
                        key={session.id}
                        session={session}
                        isSelected={isSelected}
                        isMaritime={isMaritime}
                        onSelect={() => onSelectSession(session.id)}
                        onRename={(newTitle) => onRenameSession(session.id, newTitle)}
                        onDelete={() => onDeleteSession(session.id)}
                        onShare={() => onShareSession(session.id)}
                        onArchive={() => onArchiveSession(session.id)}
                      />
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-2">
                  {scheduledPrompts.length === 0 ? (
                    <div className="py-10 text-center">
                      <CalendarClock size={24} className={cn("mx-auto mb-2", theme === "dark" ? "text-white/15" : "text-[#00171F]/15")} />
                      <p className={cn("text-[12px]", theme === "dark" ? "text-white/30" : "text-[#00171F]/30")}>No scheduled prompts yet</p>
                    </div>
                  ) : (
                    scheduledPrompts.map((sp) => (
                      <div
                        key={sp.id}
                        className={cn(
                          "group w-full text-left p-3 rounded-[10px] transition-colors relative border",
                          theme === "dark"
                            ? "bg-white/[0.04] hover:bg-white/[0.07] border-white/[0.06]"
                            : "bg-white hover:shadow-sm border-black/5"
                        )}
                      >
                        {/* Delete button — visible on hover */}
                        <button
                          onClick={() => onDeleteScheduled(sp.id)}
                          className={cn(
                            "absolute top-2.5 right-2 p-1 rounded-md transition-all opacity-0 group-hover:opacity-100",
                            theme === "dark"
                              ? "text-white/25 hover:bg-red-500/15 hover:text-red-400"
                              : "text-[#00171F]/30 hover:bg-red-50 hover:text-red-500"
                          )}
                        >
                          <Trash2 size={13} />
                        </button>

                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-7 h-7 rounded-lg bg-[#00A1E1]/10 flex items-center justify-center shrink-0">
                            {sp.frequency === "once" ? (
                              <Calendar size={13} className="text-[#00A1E1]" />
                            ) : sp.frequency === "daily" ? (
                              <Timer size={13} className="text-[#00A1E1]" />
                            ) : sp.frequency === "weekly" ? (
                              <CalendarClock size={13} className="text-[#00A1E1]" />
                            ) : (
                              <Repeat size={13} className="text-[#00A1E1]" />
                            )}
                          </div>
                          <span className={cn("text-[13px] font-semibold tracking-[-0.15px] truncate leading-5 pr-6", theme === "dark" ? "text-[#e0e8ec]" : "text-[#00171F]")}>
                            {sp.sessionName || "Unnamed"}
                          </span>
                        </div>

                        <p className={cn("text-[12px] font-medium truncate pl-[34px] leading-4", theme === "dark" ? "text-white/40" : "text-[#00171F]/50")}>
                          {sp.prompt}
                        </p>

                        <div className={cn("text-[10px] font-medium pl-[34px] mt-1 flex items-center gap-1.5 tracking-[0.12px]", theme === "dark" ? "text-white/25" : "text-[#00171F]/30")}>
                          {freqLabel(sp.frequency)} · {formatScheduleDate(sp.date)} at {sp.time}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="px-1 mt-1 flex flex-col items-center space-y-1">
            {sessions.map((session) => {
              const isMaritime = session.title.toLowerCase().includes('vessel') ||
                session.title.toLowerCase().includes('ais') ||
                session.title.toLowerCase().includes('fleet') ||
                session.title.toLowerCase().includes('spoof');
              const isSelected = selectedSessionId === session.id;

              return (
                <button
                  key={session.id}
                  onClick={() => onSelectSession(session.id)}
                  className={cn(
                    "p-2.5 rounded-lg transition-colors",
                    isSelected ? "bg-black/5" : "hover:bg-black/5"
                  )}
                  title={session.title}
                >
                  {isMaritime ? (
                    <Anchor size={16} className={isSelected ? "text-[#00a4e8]" : "text-[#00171F]/35"} />
                  ) : (
                    <Droplets size={16} className={isSelected ? "text-[#07c881]" : "text-[#00171F]/35"} />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Profile + Theme Toggle */}
      <div className={cn(
        "shrink-0 border-t",
        theme === "dark" ? "border-white/8" : "border-black/8",
        isOpen ? "px-5 py-4" : "p-3 flex flex-col items-center gap-3"
      )}>
        {isOpen ? (
          <div className="flex items-center justify-between">
            <div className="w-[34px] h-[34px] rounded-full overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
              <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
                <mask id="profileMask" maskUnits="userSpaceOnUse" width="34" height="34" x="0" y="0" style={{ maskType: "alpha" }}>
                  <circle cx="17" cy="17" r="17" fill="white" />
                </mask>
                <g mask="url(#profileMask)">
                  <circle cx="17" cy="17" r="17" fill={theme === "dark" ? "white" : "black"} fillOpacity="0.5" />
                  <circle cx="17" cy="13.5" r="5.5" fill="white" />
                  <ellipse cx="17" cy="35.25" rx="14.5" ry="13.75" fill="white" />
                </g>
              </svg>
            </div>

            {/* Theme toggle pill */}
            <button
              onClick={toggleTheme}
              className={cn(
                "relative flex items-center w-[68px] h-[32px] rounded-full p-[3px] transition-colors duration-300 cursor-pointer",
                theme === "dark"
                  ? "bg-[#1e2d36]"
                  : "bg-black/[0.08]"
              )}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {/* Icons on both sides */}
              <div className="flex items-center justify-between w-full px-[6px] relative z-0">
                <Sun size={14} className={cn(
                  "transition-colors duration-300",
                  theme === "light" ? "text-[#f59e0b]" : "text-white/30"
                )} />
                <Moon size={14} className={cn(
                  "transition-colors duration-300",
                  theme === "dark" ? "text-[#a5b4fc]" : "text-[#00171F]/30"
                )} />
              </div>
              {/* Sliding knob */}
              <div
                className={cn(
                  "absolute top-[3px] w-[26px] h-[26px] rounded-full shadow-sm transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
                  theme === "dark"
                    ? "left-[39px] bg-[#2a3f4e]"
                    : "left-[3px] bg-white"
                )}
              />
            </button>
          </div>
        ) : (
          <>
            <div className="w-[34px] h-[34px] rounded-full overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
              <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
                <mask id="profileMaskCollapsed" maskUnits="userSpaceOnUse" width="34" height="34" x="0" y="0" style={{ maskType: "alpha" }}>
                  <circle cx="17" cy="17" r="17" fill="white" />
                </mask>
                <g mask="url(#profileMaskCollapsed)">
                  <circle cx="17" cy="17" r="17" fill={theme === "dark" ? "white" : "black"} fillOpacity="0.5" />
                  <circle cx="17" cy="13.5" r="5.5" fill="white" />
                  <ellipse cx="17" cy="35.25" rx="14.5" ry="13.75" fill="white" />
                </g>
              </svg>
            </div>
            <button
              onClick={toggleTheme}
              className={cn(
                "p-2 rounded-lg transition-colors",
                theme === "dark" ? "hover:bg-white/10 text-[#a5b4fc]" : "hover:bg-black/5 text-[#f59e0b]"
              )}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </>
        )}
      </div>
    </div>
  );
}