import { createColorScheme, createLocalStorage } from '@ui-sdk/core';
import { Preferences, usePreference } from '@ui-sdk/react/preferences';
import { Toggle } from '@ui-sdk/react/toggle';
import './dashboard.css';

const userId = 'sample-user-001';
const theme = createColorScheme({ storage: createLocalStorage('lost-found-dashboard-theme') });
const reports = [
  { id: 'LR-0001', type: 'lost', title: 'Black backpack', category: 'Bag', description: 'Backpack with a key ring', location: 'Library', date: '2026-12-29', status: 'open', userId },
  { id: 'FR-0001', type: 'found', title: 'Brown wallet', category: 'Wallet', description: 'Small leather wallet', location: 'Cafeteria', date: '2026-12-28', status: 'open', userId },
  { id: 'LR-0002', type: 'lost', title: 'House keys', category: 'Keys', description: 'Three keys on a ring', location: 'Room 302', date: '2026-12-26', status: 'closed', userId },
  { id: 'FR-0002', type: 'found', title: 'Student ID card', category: 'ID card', description: 'ID card found near the gate', location: 'Main Gate', date: '2026-12-24', status: 'closed', userId },
  { id: 'LR-0003', type: 'lost', title: 'Phone', category: 'Phone', description: 'Black phone with a case', location: 'Computer Lab', date: '2026-12-29', status: 'open', userId: 'sample-user-002' },
];

const niceDate = (date) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(date));

function MyReports({ items, currentUserId }) {
  const own = items.filter((item) => item.userId === currentUserId);
  const { resolved } = usePreference(theme);
  return (
    <Preferences preferences={[theme]}>
      <section className="dashboard spi:mx-auto spi:max-w-5xl spi:rounded-xl spi:border spi:border-[var(--dash-border)] spi:bg-[var(--dash-bg)] spi:p-5 spi:sm:p-8" aria-label="My Reports">
        <header className="spi:mb-7 spi:flex spi:items-start spi:justify-between spi:gap-4">
          <div>
            <p className="spi:mb-2 spi:text-xs spi:font-medium spi:text-[var(--dash-muted)]">Lost and found / Dashboard</p>
            <h1 className="spi:m-0 spi:text-2xl spi:font-semibold spi:tracking-tight">My Reports</h1>
            <p className="spi:mt-2 spi:mb-0 spi:text-sm spi:text-[var(--dash-muted)]">Your lost and found items, all in one place.</p>
          </div>
          <Toggle pressed={resolved === 'dark'} onPressedChange={(pressed) => theme.set(pressed ? 'dark' : 'light')} className="spi:rounded-md spi:border spi:border-[var(--dash-border)] spi:bg-[var(--dash-surface)] spi:px-3 spi:py-2 spi:text-xs spi:shrink-0 spi:font-medium spi:focus-visible:outline-2 spi:focus-visible:outline-offset-2">
            Dark mode
          </Toggle>
        </header>
        <dl className="spi:m-0 spi:grid spi:grid-cols-2 spi:overflow-hidden spi:rounded-md spi:border spi:border-[var(--dash-border)]">
          {['lost', 'found'].map((type, index) => (
            <div key={type} className={`spi:bg-[var(--dash-surface)] spi:p-4 spi:sm:p-5 ${index ? 'spi:border-l spi:border-[var(--dash-border)]' : ''}`}>
              <dt className="spi:text-sm spi:font-medium spi:capitalize spi:text-[var(--dash-muted)]">{type} reports</dt>
              <dd className="spi:m-0 spi:mt-3 spi:text-3xl spi:font-semibold spi:tracking-tight spi:tabular-nums">{own.filter((item) => item.type === type).length}</dd>
            </div>
          ))}
        </dl>
        <div className="spi:mt-8 spi:mb-3 spi:flex spi:items-baseline spi:justify-between spi:gap-3">
          <h2 className="spi:m-0 spi:text-base spi:font-semibold">Your reports</h2>
          <span className="spi:text-xs spi:text-[var(--dash-muted)]">{own.length} {own.length === 1 ? 'report' : 'reports'}</span>
        </div>
        {own.length ? (
          <ul className="spi:m-0 spi:list-none spi:overflow-hidden spi:rounded-md spi:border spi:border-[var(--dash-border)] spi:p-0">
            {own.map((report) => (
              <li key={report.id} className="spi:grid spi:grid-cols-[minmax(0,1fr)_auto] spi:gap-x-3 spi:gap-y-2 spi:border-b spi:border-[var(--dash-border)] spi:p-4 spi:last:border-b-0 spi:sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto] spi:sm:items-center">
                <div className="spi:min-w-0">
                  <p className="spi:m-0 spi:text-sm spi:font-semibold spi:wrap-break-word">{report.title}</p>
                  <p className="spi:mt-1 spi:mb-0 spi:text-xs spi:text-[var(--dash-muted)]">{report.category} · <span className="spi:capitalize">{report.type}</span></p>
                </div>
                <div className="spi:col-start-1 spi:row-start-2 spi:min-w-0 spi:text-sm spi:sm:col-start-2 spi:sm:row-start-1">
                  <p className="spi:m-0 spi:wrap-break-word">{report.location}</p>
                  <time dateTime={report.date} className="spi:block spi:mt-1 spi:text-xs spi:text-[var(--dash-muted)]">{niceDate(report.date)}</time>
                </div>
                <span data-status={report.status} className="report-status spi:col-start-2 spi:row-start-1 spi:inline-flex spi:justify-self-end spi:self-start spi:sm:col-start-3 spi:sm:self-center spi:w-fit spi:items-center spi:gap-1.5 spi:rounded-full spi:px-2.5 spi:py-1 spi:text-xs spi:font-medium spi:capitalize">
                  <span aria-hidden="true" className="spi:size-1.5 spi:rounded-full spi:bg-current" />{report.status}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="spi:rounded-md spi:border spi:border-dashed spi:border-[var(--dash-border)] spi:p-10 spi:text-center">
            <p className="spi:m-0 spi:text-sm spi:font-semibold">No reports yet</p>
            <p className="spi:mt-2 spi:mb-0 spi:text-sm spi:text-[var(--dash-muted)]">Your submitted lost and found reports will appear here.</p>
          </div>
        )}
      </section>
    </Preferences>
  );
}

export default function Dashboards() {
  return <MyReports items={reports} currentUserId={userId} />;
}
