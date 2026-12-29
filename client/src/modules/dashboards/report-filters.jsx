import { useState } from 'react';
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover';
import {
  Calendar,
  CalendarGrid,
  CalendarHeading,
  CalendarPrevious,
  CalendarNext,
} from '@ui-sdk/react/calendar';
import { fuzzyScore, matchRanges, matchSegments } from '@ui-sdk/core/text-match';
import {
  FunnelSimple,
  X,
  CaretRight,
  CaretLeft,
  ArrowLeft,
  Check,
  Tag,
  ListDashes,
  MapPin,
  CalendarBlank,
} from '@phosphor-icons/react';
import { emptyFilters, niceDate } from './reports.js';
import { Button, buttonProps } from '../../components/Button.jsx';
import SearchBox from '../../components/SearchBox.jsx';

const fields = [
  ['type', 'Type', ListDashes],
  ['category', 'Category', Tag],
  ['location', 'Location', MapPin],
  ['date', 'Date', CalendarBlank],
];
const dateLabel = (range) =>
  !range ? '' : range[0] === range[1] ? niceDate(range[0]) : range.map(niceDate).join('–');

function FilterBack({ onClick }) {
  return (
    <Button
      variant="secondary"
      size="sm"
      iconOnly
      autoFocus
      onClick={onClick}
      aria-label="Back to filters"
    >
      <ArrowLeft size={17} aria-hidden="true" />
    </Button>
  );
}

function DateRange({ range, items, onApply, onBack }) {
  const [value, setValue] = useState(range);
  const [anchor, setAnchor] = useState(null);
  const latest = items.reduce((date, item) => (item.date > date ? item.date : date), '');
  return (
    <div className="date-range">
      <p className="spi:sr-only" aria-live="polite">
        {anchor
          ? niceDate(anchor) + ' — Choose end date'
          : dateLabel(value) || 'Choose a start and end date'}
      </p>
      <Calendar
        mode="range"
        value={value}
        onValueChange={setValue}
        onAnchorChange={setAnchor}
        defaultMonth={(range?.[0] || latest).slice(0, 7)}
        weekdayFormat="narrow"
        showOutsideDays={false}
      >
        <div className="calendar-nav">
          <FilterBack onClick={onBack} />
          <CalendarPrevious {...buttonProps({ variant: 'ghost', size: 'sm', iconOnly: true })}>
            <CaretLeft size={18} />
          </CalendarPrevious>
          <CalendarHeading />
          <CalendarNext {...buttonProps({ variant: 'ghost', size: 'sm', iconOnly: true })}>
            <CaretRight size={18} />
          </CalendarNext>
        </div>
        <CalendarGrid />
      </Calendar>
      <footer className="range-actions">
        <Button variant="secondary" size="sm" onClick={() => onApply(null)}>
          Clear
        </Button>
        <Button
          size="sm"
          className="date-apply"
          disabled={!value || !!anchor}
          onClick={() => onApply(value)}
        >
          Apply
        </Button>
      </footer>
    </div>
  );
}

function FilterOptions({ field, label, items, current, onChoose, onBack }) {
  const [query, setQuery] = useState('');
  const options =
    field === 'type'
      ? ['lost', 'found']
      : [...new Set(items.map((item) => item[field]))].filter(Boolean).sort();
  const name = field === 'category' ? 'categories' : field === 'location' ? 'locations' : 'types';
  const term = query.trim();
  const visible = term ? options.filter((v) => fuzzyScore(v, term) > 0) : ['', ...options];
  const searchable = field === 'location' || options.length > 5;
  return (
    <>
      <div className="filter-subhead">
        <FilterBack onClick={onBack} />
        {searchable ? (
          <SearchBox
            label={'Search ' + name}
            value={query}
            onChange={setQuery}
            className="option-search"
            clearLabel="Clear filter search"
          />
        ) : (
          <span>{label}</span>
        )}
      </div>
      <div className="filter-options">
        {visible.length ? (
          visible.map((value) => (
            <Button
              variant="ghost"
              size="sm"
              className="filter-option"
              key={value}
              aria-pressed={current === value}
              onClick={() => onChoose(value)}
            >
              <span className="filter-option-label" data-field={field}>
                {term
                  ? matchSegments(value, matchRanges(value, term, 'fuzzy')).map((segment, index) =>
                      segment.match ? <strong key={index}>{segment.text}</strong> : segment.text,
                    )
                  : value || 'Any'}
              </span>
              {current === value && <Check size={16} aria-hidden="true" />}
            </Button>
          ))
        ) : (
          <p className="filter-no-results" role="status">
            No matching {name}
          </p>
        )}
      </div>
    </>
  );
}

export default function ReportFilters({ items, query, setQuery, filters, setFilters }) {
  const [open, setOpen] = useState(false);
  const [toolbar, setToolbar] = useState(null);
  const [field, setField] = useState('');
  const value = (key) => (key === 'date' ? dateLabel(filters.date) : filters[key]);
  const active = fields.filter(([key]) => filters[key]);
  const selected = fields.find(([key]) => key === field);
  const back = () => setField('');
  const clear = () => setFilters(emptyFilters);
  const remove = (key) => setFilters((current) => ({ ...current, [key]: emptyFilters[key] }));
  const choose = (next) => {
    setFilters((current) => ({ ...current, [field]: next }));
    setOpen(false);
    back();
  };
  return (
    <>
      <div ref={setToolbar} className="report-toolbar" role="search" aria-label="Find my reports">
        <SearchBox
          label="Search reports"
          value={query}
          onChange={setQuery}
          className="report-search"
        />
        <Popover
          open={open}
          onOpenChange={(next) => {
            setOpen(next);
            if (!next) back();
          }}
        >
          <PopoverTrigger
            {...buttonProps({ variant: 'secondary', size: 'sm', iconOnly: true })}
            aria-label="Filter reports"
            title="Filter reports"
          >
            <FunnelSimple size={21} aria-hidden="true" />
          </PopoverTrigger>
          <PopoverContent
            anchor={toolbar}
            side="bottom"
            align="end"
            sideOffset={8}
            className={
              'menu-panel report-filter-panel ' +
              (field === 'date' || field === 'location' ? 'wide-filter-panel' : '')
            }
          >
            {selected ? (
              <PopoverTitle className="spi:sr-only">{selected[1]}</PopoverTitle>
            ) : (
              <div className="filter-heading">
                <PopoverTitle>Filters</PopoverTitle>
                {active.length > 0 && (
                  <Button variant="link" size="sm" onClick={clear}>
                    Clear
                  </Button>
                )}
              </div>
            )}
            {!selected ? (
              fields.map(([key, label, Icon]) => (
                <Button
                  variant="ghost"
                  size="sm"
                  className="filter-option"
                  key={key}
                  onClick={() => setField(key)}
                >
                  <Icon size={17} aria-hidden="true" />
                  <span>{label}</span>
                  <small>{value(key) || 'Any'}</small>
                  <CaretRight size={14} aria-hidden="true" />
                </Button>
              ))
            ) : field === 'date' ? (
              <DateRange range={filters.date} items={items} onApply={choose} onBack={back} />
            ) : (
              <FilterOptions
                key={field}
                field={field}
                label={selected[1]}
                items={items}
                current={filters[field]}
                onChoose={choose}
                onBack={back}
              />
            )}
          </PopoverContent>
        </Popover>
      </div>
      {active.length > 0 && (
        <div className="filter-chips" aria-label="Applied filters">
          {active.map(([key, label]) => (
            <Button
              variant="secondary"
              size="sm"
              key={key}
              className="filter-chip"
              aria-label={'Remove ' + label.toLowerCase() + ' filter: ' + value(key)}
              onClick={() => remove(key)}
            >
              <span>
                {label}: <strong>{value(key)}</strong>
              </span>
              <X size={13} aria-hidden="true" />
            </Button>
          ))}
        </div>
      )}
    </>
  );
}
