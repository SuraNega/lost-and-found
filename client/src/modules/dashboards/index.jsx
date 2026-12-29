import { useState } from 'react';
import {
  Backpack,
  Wallet,
  Key,
  IdentificationCard,
  Package,
  Circle,
  CheckCircle,
  MagnifyingGlass,
} from '@phosphor-icons/react';
import { Button } from '../../components/Button.jsx';
import ReportFilters from './report-filters.jsx';
import { emptyFilters, niceDate, reportsFor, filterReports } from './reports.js';
import { reports, userId } from './mock-reports.js';
import './dashboard.css';

const categories = { Bag: Backpack, Wallet, Keys: Key, 'ID card': IdentificationCard };

function Status({ status }) {
  return (
    <span className="report-status" data-status={status}>
      {status === 'closed' ? (
        <CheckCircle size={13} aria-hidden="true" />
      ) : (
        <Circle size={8} weight="fill" aria-hidden="true" />
      )}
      {status}
    </span>
  );
}
function Report({ report }) {
  const Icon = categories[report.category] || Package;
  return (
    <li className="report-row">
      <div className="report-item">
        <div className="item-icon">
          <Icon size={22} aria-hidden="true" />
        </div>
        <div className="report-name">
          <p>{report.title}</p>
          <div className="report-details">
            <span>{report.category}</span>
            <Status status={report.status} />
          </div>
        </div>
      </div>
      <div className="report-meta">
        <span>{report.location}</span>
        <time dateTime={report.date}>{niceDate(report.date)}</time>
      </div>
    </li>
  );
}
function TypeGroups({ items }) {
  return (
    <div className="type-groups">
      {['lost', 'found'].map((type) => {
        const group = items.filter((r) => r.type === type);
        if (!group.length) return null;
        return (
          <section className="type-group" key={type}>
            <h2>{type === 'lost' ? 'Lost reports' : 'Found reports'}</h2>
            <ul className="report-list">
              {group.map((report) => (
                <Report key={report.id} report={report} />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
function MyReports({ items, currentUserId, history = false }) {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState(emptyFilters);
  const base = reportsFor(items, currentUserId, history);
  const visible = filterReports(base, query, filters);
  return (
    <section className="dashboard" aria-label={history ? 'Closed reports' : 'Active reports'}>
      {base.length > 0 && (
        <ReportFilters
          items={base}
          query={query}
          setQuery={setQuery}
          filters={filters}
          setFilters={setFilters}
        />
      )}
      {!base.length ? (
        <div className="empty">
          <Package size={28} aria-hidden="true" />
          <p>{history ? 'No closed reports' : 'No active reports'}</p>
          <span>
            {history
              ? 'Closed reports will appear here.'
              : 'Your submitted reports will appear here.'}
          </span>
        </div>
      ) : visible.length ? (
        <TypeGroups items={visible} />
      ) : (
        <div className="empty" role="status">
          <MagnifyingGlass size={28} aria-hidden="true" />
          <p>No matching reports</p>
          <span>Try a different search or clear your filters.</span>
          <Button
            variant="link"
            onClick={() => {
              setQuery('');
              setFilters(emptyFilters);
            }}
          >
            Clear search and filters
          </Button>
        </div>
      )}
    </section>
  );
}
export default function Dashboards({ history = false }) {
  return (
    <MyReports
      key={history ? 'history' : 'active'}
      items={reports}
      currentUserId={userId}
      history={history}
    />
  );
}
