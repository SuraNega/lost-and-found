import { useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { createColorScheme, createLocalStorage } from '@ui-sdk/core';
import { Preferences, usePreference } from '@ui-sdk/react/preferences';
import { Toggle } from '@ui-sdk/react/toggle';
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover';
import {
  ListChecks,
  MagnifyingGlass,
  Handbag,
  HandPalm,
  ClipboardText,
  UserCircle,
  Sun,
  Moon,
  DotsThree,
  ClockCounterClockwise,
  CaretLeft,
  CaretUpDown,
} from '@phosphor-icons/react';
import { buttonProps } from './components/Button.jsx';
import Users from './modules/users/index.jsx';
import Dashboards from './modules/dashboards/index.jsx';
import Search from './modules/search/index.jsx';
import Claims from './modules/claims/index.jsx';
import FoundItems from './modules/found-items/index.jsx';
import LostItems from './modules/lost-items/index.jsx';

const theme = createColorScheme({ global: true, storage: createLocalStorage('lost-found-theme') });
const reports = ['/dashboards', 'My reports', ListChecks];
const history = ['/dashboards/history', 'History', ClockCounterClockwise];
const search = ['/search', 'Search', MagnifyingGlass];
const lost = ['/lost-items', 'Lost items', Handbag];
const found = ['/found-items', 'Found items', HandPalm];
const claims = ['/claims', 'Claims', ClipboardText];
const account = ['/users', 'Account', UserCircle];
const routes = [reports, history, search, lost, found, claims, account];

function Theme({ label = false }) {
  const { resolved } = usePreference(theme);
  const dark = resolved === 'dark';
  return (
    <Toggle
      pressed={dark}
      onPressedChange={(pressed) => theme.set(pressed ? 'dark' : 'light')}
      aria-label="Dark theme"
      title={dark ? 'Light theme' : 'Dark theme'}
      {...buttonProps({
        variant: 'ghost',
        size: 'lg',
        iconOnly: !label,
        className: 'theme-toggle',
      })}
    >
      {dark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
      {label && <span>Appearance</span>}
    </Toggle>
  );
}
function NavItem({ item, nested = false, mobileOnly = false, onNavigate }) {
  const [to, label, Icon] = item;
  return (
    <NavLink
      to={to}
      end={to === '/dashboards'}
      className={({ isActive }) =>
        [isActive ? 'active' : '', nested ? 'nested' : '', mobileOnly ? 'mobile-link' : '']
          .filter(Boolean)
          .join(' ')
      }
      onClick={onNavigate}
    >
      <Icon size={20} aria-hidden="true" />
      {to === '/dashboards' ? (
        <>
          <span className="desktop-label">{label}</span>
          <span className="mobile-label">Reports</span>
        </>
      ) : (
        <span>{label}</span>
      )}
    </NavLink>
  );
}
function ProfileIdentity() {
  return (
    <>
      <span className="avatar" aria-hidden="true">
        DS
      </span>
      <span className="profile-label">
        <strong>Demo student</strong>
        <small>Demo session</small>
      </span>
    </>
  );
}
function AccountMenu() {
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        {...buttonProps({ variant: 'ghost', size: 'lg', className: 'profile-trigger' })}
      >
        <span className="desktop-label profile-content">
          <ProfileIdentity />
          <CaretUpDown size={16} aria-hidden="true" />
        </span>
        <span className="mobile-label">
          <DotsThree size={24} aria-hidden="true" />
          <span>More</span>
        </span>
        <span className="spi:sr-only">account menu</span>
      </PopoverTrigger>
      <PopoverContent side="top" align="end" sideOffset={8} className="menu-panel">
        <PopoverTitle className="profile-card-title">
          <ProfileIdentity />
        </PopoverTitle>
        <nav aria-label="Account options">
          <NavItem item={account} onNavigate={() => setOpen(false)} />
        </nav>
        <Theme label />
      </PopoverContent>
    </Popover>
  );
}
export default function App() {
  const { pathname } = useLocation();
  const current =
    pathname === '/dashboards/history'
      ? history
      : routes.find(([path]) => pathname === path || pathname.startsWith(path + '/'));
  const heading = current?.[1] || 'Lost & Found';
  const isHistory = current === history;
  const isReports = current === reports;
  const showPageTitle = isReports || isHistory || pathname === '/';
  return (
    <Preferences preferences={[theme]}>
      <div className="app-shell">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <aside className="app-sidebar">
          <Link to="/" className="brand-link">
            Lost &amp; Found
          </Link>
          <nav
            className="app-nav"
            aria-label="Main navigation"
            data-history={isHistory ? '' : undefined}
          >
            <NavItem item={reports} />
            <NavItem item={history} nested />
            <NavItem item={search} mobileOnly />
            <NavItem item={claims} mobileOnly />
            <AccountMenu />
          </nav>
        </aside>
        <main className="app-main" id="main-content">
          <header className={showPageTitle ? 'workspace-header' : 'workspace-header peer-header'}>
            <div className="heading-lead">
              {isHistory && (
                <Link to="/dashboards" className="page-back" aria-label="Back to my reports">
                  <CaretLeft size={21} aria-hidden="true" />
                </Link>
              )}
              {showPageTitle && <h1>{heading}</h1>}
            </div>
            {isReports && (
              <Link className="page-history" to="/dashboards/history" aria-label="Report history">
                <ClockCounterClockwise size={21} aria-hidden="true" />
                <span>History</span>
              </Link>
            )}
            <div className="desktop-actions">
              <Theme />
            </div>
          </header>
          <div className="workspace-content">
            <Routes>
              <Route path="/" element={<p>Find and report lost or found items.</p>} />
              <Route path="/users/*" element={<Users />} />
              <Route path="/dashboards/history" element={<Dashboards history />} />
              <Route path="/dashboards/*" element={<Dashboards />} />
              <Route path="/search/*" element={<Search />} />
              <Route path="/claims/*" element={<Claims />} />
              <Route path="/found-items/*" element={<FoundItems />} />
              <Route path="/lost-items/*" element={<LostItems />} />
            </Routes>
          </div>
        </main>
      </div>
    </Preferences>
  );
}
