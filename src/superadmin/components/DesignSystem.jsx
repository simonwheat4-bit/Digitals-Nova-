import React from 'react';
import { Search, ChevronLeft, ChevronRight, X, AlertCircle, Inbox, Loader2 } from 'lucide-react';

export function PageHeader({ title, subtitle, category, badge, actions }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
      <div className="min-w-0">
        {category && (
          <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-0.5">
            {category}
          </div>
        )}
        <div className="flex items-center gap-2.5 flex-wrap">
          <h1 className="dn-ent-heading text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 truncate">
            {title}
          </h1>
          {badge}
        </div>
        {subtitle && (
          <p className="dn-ent-secondary text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {actions}
        </div>
      )}
    </div>
  );
}

export function StatusBadge({ children, tone = 'neutral' }) {
  const clsMap = {
    neutral: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
    indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
    amber: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800',
    rose: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800'
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium border ${clsMap[tone] || clsMap.neutral}`}>
      {children}
    </span>
  );
}

export function KpiCard({
  label,
  value,
  subtext,
  icon: Icon,
  badge,
  tone = 'indigo',
  active = false,
  onClick
}) {
  const iconCls = {
    indigo: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400',
    emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400',
    amber: 'bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400',
    rose: 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400',
    slate: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
  }[tone] || 'bg-indigo-50 text-indigo-600';

  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`dn-ent-card ${onClick ? 'dn-ent-card-hover cursor-pointer text-left w-full' : ''} ${
        active ? 'ring-2 ring-indigo-600 border-indigo-500' : ''
      } p-4 flex flex-col justify-between transition`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="dn-ent-secondary text-xs font-semibold text-slate-700 dark:text-slate-200 leading-snug">
          {label}
        </span>
        {Icon && (
          <span className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${iconCls}`}>
            <Icon className="w-3.5 h-3.5" />
          </span>
        )}
      </div>
      <div className="mt-2.5 flex items-baseline justify-between gap-2 flex-wrap">
        <span className="dn-ent-heading text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 dn-ent-tabular">
          {value}
        </span>
        {badge}
      </div>
      {subtext && (
        <div className="dn-ent-muted mt-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-400 truncate">
          {subtext}
        </div>
      )}
    </Tag>
  );
}

export function SearchInput({ value, onChange, placeholder = 'Search...', className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <Search className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
      />
    </div>
  );
}

export function FilterBar({ search, onSearchChange, searchPlaceholder, filters = [], rightActions }) {
  return (
    <div className="dn-ent-card p-3 flex flex-wrap items-center justify-between gap-2.5">
      <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[200px]">
        {typeof onSearchChange === 'function' && (
          <SearchInput
            value={search || ''}
            onChange={onSearchChange}
            placeholder={searchPlaceholder || 'Search records...'}
            className="w-full sm:w-64"
          />
        )}
        {filters}
      </div>
      {rightActions && <div className="flex items-center gap-2 shrink-0">{rightActions}</div>}
    </div>
  );
}

export function Pagination({ page, pageSize, total, onPageChange }) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  if (total <= pageSize) return null;
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(total, page * pageSize);

  return (
    <div className="flex items-center justify-between px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
      <span className="dn-ent-tabular">
        Showing {start}–{end} of {total}
      </span>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="px-2.5 py-1 rounded-md dn-ent-btn-secondary disabled:opacity-40 cursor-pointer flex items-center gap-1"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Prev</span>
        </button>
        <span className="px-2 font-medium dn-ent-tabular">
          {page} / {totalPages}
        </span>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="px-2.5 py-1 rounded-md dn-ent-btn-secondary disabled:opacity-40 cursor-pointer flex items-center gap-1"
        >
          <span>Next</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

export function DataTable({
  columns = [],
  rows = [],
  rowKey,
  emptyTitle = 'No matching records',
  emptyDescription = 'Adjust your search or filters to view results.',
  page = 1,
  pageSize = 12,
  onPageChange
}) {
  const paginatedRows = onPageChange
    ? rows.slice((page - 1) * pageSize, page * pageSize)
    : rows;

  if (!rows || rows.length === 0) {
    return (
      <div className="dn-ent-card p-8 text-center">
        <Inbox className="w-7 h-7 mx-auto text-slate-500 dark:text-slate-400 mb-2" />
        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{emptyTitle}</div>
        <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">{emptyDescription}</div>
      </div>
    );
  }

  return (
    <div className="dn-ent-table-wrap">
      <table className="dn-ent-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} className={col.thClassName || ''}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {paginatedRows.map((row, idx) => (
            <tr key={rowKey ? rowKey(row, idx) : idx}>
              {columns.map((col) => (
                <td key={col.key} className={col.tdClassName || ''}>
                  {col.render ? col.render(row, idx) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {onPageChange && (
        <Pagination page={page} pageSize={pageSize} total={rows.length} onPageChange={onPageChange} />
      )}
    </div>
  );
}

export function DetailDrawer({ open, onClose, title, subtitle, children, footer }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[1px]">
      <div className="flex-1" onClick={onClose} />
      <aside className="w-full max-w-xl bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 h-full flex flex-col shadow-xl">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="dn-ent-heading text-base font-bold text-slate-900 dark:text-slate-50 truncate">{title}</h3>
            {subtitle && (
              <p className="dn-ent-secondary text-xs text-slate-600 dark:text-slate-300 mt-0.5 truncate">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Close drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 space-y-4">{children}</div>
        {footer && (
          <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-center justify-end gap-2">
            {footer}
          </div>
        )}
      </aside>
    </div>
  );
}

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  tone = 'rose',
  busy = false
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[1px] flex items-center justify-center p-4">
      <div className="dn-ent-card max-w-md w-full p-5 space-y-4 shadow-xl">
        <div className="flex items-start gap-3">
          <span
            className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
              tone === 'rose'
                ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400'
                : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400'
            }`}
          >
            <AlertCircle className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{message}</p>
          </div>
        </div>
        <div className="flex items-center justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={onConfirm}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold text-white cursor-pointer disabled:opacity-50 ${
              tone === 'rose' ? 'bg-rose-600 hover:bg-rose-700' : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {busy ? 'Working...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export function StateNotice({ kind = 'empty', title, description, onRetry }) {
  return (
    <div className="dn-ent-card p-8 text-center">
      {kind === 'loading' ? (
        <Loader2 className="w-6 h-6 mx-auto text-indigo-600 animate-spin mb-2" />
      ) : kind === 'error' ? (
        <AlertCircle className="w-6 h-6 mx-auto text-rose-500 mb-2" />
      ) : (
        <Inbox className="w-6 h-6 mx-auto text-slate-400 mb-2" />
      )}
      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{title}</div>
      {description && (
        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{description}</p>
      )}
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 px-3.5 py-1.5 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer"
        >
          Retry
        </button>
      )}
    </div>
  );
}
