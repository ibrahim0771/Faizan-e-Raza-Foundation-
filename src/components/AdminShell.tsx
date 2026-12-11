import React, { useState } from 'react';
import {
  Archive,
  Award,
  BookOpen,
  Globe,
  HeartHandshake,
  HelpCircle,
  Inbox,
  LayoutDashboard,
  Library,
  LogOut,
  Menu,
  Palette,
  Smartphone,
  Sparkles,
  Trophy,
  Users,
  UserCheck,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScreenId } from '../types/app';

interface AdminShellProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export const AdminShell: React.FC<AdminShellProps> = ({
  children,
  title,
  subtitle,
  actions,
}) => {
  const {
    screen,
    navigate,
    branding,
    inquiries,
    logoutAdmin,
    adminEmail,
    adminLanguage,
    setAdminLanguage,
    adminT,
    adminIsRtl,
  } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navItems: {
    screen: ScreenId;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    { screen: 'admin-dashboard', label: adminT.navDashboard, icon: <LayoutDashboard className="w-4 h-4 shrink-0" /> },
    { screen: 'admin-leaderboard', label: adminT.navLeaderboard, icon: <Trophy className="w-4 h-4 shrink-0" /> },
    { screen: 'admin-quiz', label: adminT.navQuizMgmt, icon: <HelpCircle className="w-4 h-4 shrink-0" /> },
    { screen: 'admin-wazifa', label: adminT.navWazifa, icon: <Sparkles className="w-4 h-4 shrink-0" /> },
    {
      screen: 'admin-participants',
      label: adminT.navParticipants,
      icon: <Users className="w-4 h-4 shrink-0" />,
    },
    { screen: 'admin-archive', label: adminT.navArchive, icon: <Archive className="w-4 h-4 shrink-0" /> },
    { screen: 'admin-awards', label: adminT.navAwards, icon: <Award className="w-4 h-4 shrink-0" /> },
    {
      screen: 'admin-welfare',
      label: adminT.navWelfare,
      icon: <HeartHandshake className="w-4 h-4 shrink-0" />,
    },
    {
      screen: 'admin-books',
      label: adminT.navBooks,
      icon: <Library className="w-4 h-4 shrink-0" />,
    },
    {
      screen: 'admin-media',
      label: adminT.navMedia,
      icon: <BookOpen className="w-4 h-4 shrink-0" />,
    },
    {
      screen: 'admin-leadership',
      label: adminT.navLeadership,
      icon: <UserCheck className="w-4 h-4 shrink-0" />,
    },
    { screen: 'admin-branding', label: adminT.navBranding, icon: <Palette className="w-4 h-4 shrink-0" /> },
    {
      screen: 'admin-inbox',
      label: adminT.navInbox,
      icon: <Inbox className="w-4 h-4 shrink-0" />,
      badge: inquiries.length,
    },
  ];

  const SidebarContent = (
    <div className="flex flex-col justify-between h-full p-4">
      <div className="flex flex-col gap-6 overflow-y-auto">
        <div className="flex items-center justify-between gap-2 px-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={branding.logoUrl}
              alt={branding.foundationName}
              className="w-10 h-10 rounded-control object-cover border border-border-subtle bg-warm-ivory shrink-0"
            />
            <div className="min-w-0">
              <p
                className={`font-bold text-sm text-primary-text truncate ${
                  adminIsRtl ? 'font-urdu-heading py-0.5' : ''
                }`}
              >
                {adminIsRtl ? 'فیضانِ رضا' : 'Faizan-e-Raza'}
              </p>
              <span className="text-xs font-semibold text-deep-emerald block leading-normal">
                {adminT.adminPortal}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="lg:hidden w-8 h-8 rounded-control bg-soft-green text-deep-emerald flex items-center justify-center shrink-0"
            aria-label={adminT.closeSidebar}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav aria-label="Admin Navigation" className="flex flex-col gap-1">
          {navItems.map((item) => {
            const active = screen === item.screen;
            return (
              <button
                key={item.screen}
                type="button"
                onClick={() => {
                  navigate(item.screen);
                  setDrawerOpen(false);
                }}
                className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-control text-sm font-semibold transition-colors text-start ${
                  active
                    ? 'bg-soft-green text-deep-emerald'
                    : 'text-secondary-text hover:bg-soft-green/60 hover:text-primary-text'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  {item.icon}
                  <span className="truncate leading-normal">{item.label}</span>
                </span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-deep-emerald text-white text-xs tabular-nums shrink-0">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-2 mt-4 pt-3 border-t border-border-subtle">
        {adminEmail && (
          <div className="px-2 py-1 text-[11px] text-muted-text truncate">
            {adminT.signedInAs}{' '}
            <span className="font-semibold text-deep-emerald block truncate" dir="ltr">
              {adminEmail}
            </span>
          </div>
        )}
        <button
          type="button"
          onClick={() => {
            window.history.pushState({}, '', '/');
            navigate('home');
          }}
          className="flex items-center justify-center gap-2 px-3 py-2 rounded-control border border-border-subtle text-deep-emerald text-xs font-semibold hover:bg-soft-green transition-colors"
        >
          <Smartphone className="w-4 h-4 shrink-0" />
          <span>{adminT.openPublicPortal}</span>
        </button>

        <button
          type="button"
          onClick={() => logoutAdmin()}
          className="flex items-center justify-center gap-2 px-3 py-2 rounded-control bg-error-red/10 text-error-red text-xs font-semibold hover:bg-error-red/20 transition-colors"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>{adminT.signOutAdmin}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div
      dir={adminIsRtl ? 'rtl' : 'ltr'}
      lang={adminLanguage}
      className="min-h-screen flex islamic-bg-canvas text-primary-text"
    >
      {/* Desktop Left/Right Sidebar */}
      <aside className="relative z-10 w-64 bg-white-surface/95 border-e border-border-subtle hidden lg:block sticky top-0 h-screen shrink-0">
        {SidebarContent}
      </aside>

      {/* Mobile / Tablet Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label={adminT.adminPortal}
        >
          <div
            className="fixed inset-0 bg-primary-text/40"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-white-surface h-full border-e border-border-subtle shadow-featured">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col min-w-0">
        <header className="bg-white-surface/95 border-b border-border-subtle px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={adminT.openAdminNav}
              className="lg:hidden w-9 h-9 rounded-control bg-soft-green text-deep-emerald flex items-center justify-center shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1
                className={`text-lg sm:text-xl font-bold text-primary-text truncate py-0.5 ${
                  adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
                }`}
              >
                {title}
              </h1>
              <p className="text-xs sm:text-sm text-muted-text truncate leading-normal">
                {subtitle || adminT.adminSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            {actions}

            {/* Admin Portal Dedicated Language Switcher (Isolated from Public App) */}
            <div
              role="group"
              aria-label={adminT.languageLabel}
              className="inline-flex items-center gap-1 p-1 rounded-control bg-warm-ivory border border-border-subtle shrink-0"
            >
              <Globe className="w-3.5 h-3.5 text-deep-emerald ms-1.5 me-0.5 shrink-0" />
              <button
                type="button"
                onClick={() => setAdminLanguage('en')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  adminLanguage === 'en'
                    ? 'bg-deep-emerald text-white shadow-sm'
                    : 'text-secondary-text hover:text-primary-text'
                }`}
              >
                {adminT.langEn}
              </button>
              <button
                type="button"
                onClick={() => setAdminLanguage('ur')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors font-urdu leading-normal ${
                  adminLanguage === 'ur'
                    ? 'bg-deep-emerald text-white shadow-sm'
                    : 'text-secondary-text hover:text-primary-text'
                }`}
              >
                {adminT.langUr}
              </button>
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6 max-w-7xl w-full mx-auto flex flex-col gap-6 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
};

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title,
  message,
  confirmLabel,
  onConfirm,
  onCancel,
}) => {
  const { adminT, adminIsRtl, adminLanguage } = useApp();
  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      dir={adminIsRtl ? 'rtl' : 'ltr'}
      lang={adminLanguage}
      className="fixed inset-0 z-50 bg-primary-text/50 flex items-center justify-center p-4"
    >
      <div className="bg-white-surface border border-border-subtle rounded-card max-w-md w-full p-6 shadow-featured flex flex-col gap-4">
        <h3
          className={`text-lg font-bold text-primary-text ${
            adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
          }`}
        >
          {title}
        </h3>
        <p className="text-sm text-secondary-text leading-relaxed">{message}</p>
        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-control border border-border-subtle text-sm font-semibold text-primary-text hover:bg-warm-ivory"
          >
            {adminT.cancel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded-control bg-error-red text-white text-sm font-semibold hover:bg-error-red/90"
          >
            {confirmLabel || adminT.confirmDelete}
          </button>
        </div>
      </div>
    </div>
  );
};
