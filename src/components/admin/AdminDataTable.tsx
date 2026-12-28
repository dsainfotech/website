import { ComponentType, ReactNode, useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Inbox,
  Search,
  X,
} from 'lucide-react';
import { AdminSelect, AdminSelectOption } from './AdminSelect';
import {
  AdminActionItem,
  AdminActionMenu,
  AdminInlineActionButtons,
} from './AdminActionMenu';

export type SortDirection = 'asc' | 'desc';

export interface AdminDataTableColumn<T> {
  key: string;
  header: ReactNode;
  render: (row: T) => ReactNode;
  sortValue?: (row: T) => string | number | Date | boolean | null | undefined;
  align?: 'left' | 'right' | 'center';
  className?: string;
  headerClassName?: string;
  hideBelow?: 'sm' | 'md' | 'lg' | 'xl';
}

export interface AdminDataTableFilter<T> {
  key: string;
  label: string;
  type: 'select' | 'tabs';
  value: string;
  onChange: (value: string) => void;
  options: AdminSelectOption<string>[];
  allValue?: string;
  placeholder?: string;
  searchable?: boolean;
  includeCounts?: boolean;
  matchRow?: (row: T, selectedValue: string) => boolean;
}

export interface AdminDataTableProps<T> {
  data: T[];
  columns: AdminDataTableColumn<T>[];
  getRowId: (row: T) => string;
  title?: string;
  subtitle?: string;
  loading?: boolean;
  loadingRows?: number;
  error?: string | null;
  search?: {
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    filterFn?: (row: T, query: string) => boolean;
  };
  filters?: AdminDataTableFilter<T>[];
  actions?: (row: T) => AdminActionItem[];
  inlineActionLimit?: number;
  actionsHeader?: string;
  actionsMenuAriaLabel?: (row: T) => string;
  onRowClick?: (row: T) => void;
  defaultSort?: { key: string; direction: SortDirection };
  pagination?:
    | boolean
    | {
        defaultPageSize?: number;
        pageSizeOptions?: number[];
      };
  toolbarStart?: ReactNode;
  toolbarEnd?: ReactNode;
  emptyState?: {
    icon?: ComponentType<{ className?: string }>;
    title: string;
    description?: string;
    action?: ReactNode;
  };
  minWidthClass?: string;
  className?: string;
  compact?: boolean;
  onFilteredRowsChange?: (rows: T[]) => void;
}

const HIDE_BELOW_CLASSES: Record<NonNullable<AdminDataTableColumn<unknown>['hideBelow']>, string> = {
  sm: 'hidden sm:table-cell',
  md: 'hidden md:table-cell',
  lg: 'hidden lg:table-cell',
  xl: 'hidden xl:table-cell',
};

function compareSortValues(
  a: string | number | Date | boolean | null | undefined,
  b: string | number | Date | boolean | null | undefined
): number {
  if (a == null && b == null) return 0;
  if (a == null) return 1;
  if (b == null) return -1;
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  if (typeof a === 'boolean' && typeof b === 'boolean') return Number(a) - Number(b);
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });
}

function getPageNumbers(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 5) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }
  const pages: (number | 'ellipsis')[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push('ellipsis');
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

export function AdminDataTable<T>({
  data,
  columns,
  getRowId,
  title,
  subtitle,
  loading = false,
  loadingRows = 5,
  error,
  search,
  filters = [],
  actions,
  inlineActionLimit = 0,
  actionsHeader = 'Actions',
  actionsMenuAriaLabel,
  onRowClick,
  defaultSort,
  pagination = true,
  toolbarStart,
  toolbarEnd,
  emptyState,
  minWidthClass = 'min-w-[680px]',
  className = '',
  compact = false,
  onFilteredRowsChange,
}: AdminDataTableProps<T>) {
  const [internalSearch, setInternalSearch] = useState('');
  const searchValue = search?.value !== undefined ? search.value : internalSearch;
  const setSearchValue = (next: string) => {
    if (search?.onChange) {
      search.onChange(next);
    } else {
      setInternalSearch(next);
    }
  };

  const [sortKey, setSortKey] = useState<string | null>(defaultSort?.key ?? null);
  const [sortDir, setSortDir] = useState<SortDirection>(defaultSort?.direction ?? 'asc');

  const paginationEnabled = pagination !== false;
  const defaultPageSize =
    typeof pagination === 'object' ? pagination.defaultPageSize ?? 10 : 10;
  const pageSizeOptions =
    typeof pagination === 'object'
      ? pagination.pageSizeOptions ?? [5, 10, 20, 50]
      : [5, 10, 20, 50];

  const [pageSize, setPageSize] = useState<number>(defaultPageSize);
  const [page, setPage] = useState<number>(1);

  const tabFilters = filters.filter((f) => f.type === 'tabs');
  const selectFilters = filters.filter((f) => f.type === 'select');

  const activeFilterSignature = useMemo(
    () => `${searchValue}|${filters.map((f) => `${f.key}:${f.value}`).join('|')}`,
    [searchValue, filters]
  );

  useEffect(() => {
    setPage(1);
  }, [activeFilterSignature, pageSize]);

  const filteredData = useMemo(() => {
    const q = searchValue.trim().toLowerCase();
    return data.filter((row) => {
      for (const filter of filters) {
        const allVal = filter.allValue ?? 'all';
        if (filter.value !== allVal && filter.matchRow && !filter.matchRow(row, filter.value)) {
          return false;
        }
      }
      if (q && search?.filterFn && !search.filterFn(row, q)) {
        return false;
      }
      return true;
    });
  }, [data, filters, search, searchValue]);

  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData;
    const col = columns.find((c) => c.key === sortKey);
    if (!col?.sortValue) return filteredData;
    const copy = [...filteredData];
    copy.sort((a, b) => {
      const result = compareSortValues(col.sortValue!(a), col.sortValue!(b));
      return sortDir === 'asc' ? result : -result;
    });
    return copy;
  }, [columns, filteredData, sortDir, sortKey]);

  useEffect(() => {
    onFilteredRowsChange?.(sortedData);
  }, [onFilteredRowsChange, sortedData]);

  const totalItems = sortedData.length;
  const totalPages = paginationEnabled ? Math.max(1, Math.ceil(totalItems / pageSize)) : 1;
  const safePage = Math.min(page, totalPages);

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const pagedRows = useMemo(() => {
    if (!paginationEnabled) return sortedData;
    const start = (safePage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [pageSize, paginationEnabled, safePage, sortedData]);

  const hasActiveFilters =
    Boolean(searchValue.trim()) ||
    filters.some((f) => f.value !== (f.allValue ?? 'all'));

  const clearAllFilters = () => {
    setSearchValue('');
    filters.forEach((f) => f.onChange(f.allValue ?? 'all'));
  };

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      if (sortDir === 'asc') {
        setSortDir('desc');
      } else {
        setSortKey(null);
        setSortDir('asc');
      }
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const startIndex = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endIndex = paginationEnabled ? Math.min(totalItems, safePage * pageSize) : totalItems;

  const pageSizeSelectOptions: AdminSelectOption<string>[] = useMemo(
    () => pageSizeOptions.map((n) => ({ value: String(n), label: `${n} / page` })),
    [pageSizeOptions]
  );

  const EmptyIcon = emptyState?.icon ?? Inbox;
  const cellPaddingX = compact ? 'px-4' : 'px-5';
  const cellPaddingY = compact ? 'py-2.5' : 'py-3';
  const hasToolbar =
    Boolean(toolbarStart) ||
    Boolean(toolbarEnd) ||
    Boolean(search) ||
    tabFilters.length > 0 ||
    selectFilters.length > 0;

  return (
    <div className={className}>
      {tabFilters.length > 0 ? (
        <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            {tabFilters.map((filter) => (
              <div
                key={filter.key}
                role="tablist"
                aria-label={filter.label}
                className="flex w-fit flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-[#0B1020]"
              >
                {filter.options.map((opt) => {
                  const active = filter.value === opt.value;
                  const count =
                    typeof opt.count === 'number'
                      ? opt.count
                      : filter.includeCounts && filter.matchRow
                        ? opt.value === (filter.allValue ?? 'all')
                          ? data.length
                          : data.filter((row) => filter.matchRow!(row, opt.value)).length
                        : undefined;

                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => filter.onChange(opt.value)}
                      className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? 'bg-white text-slate-950 shadow-sm dark:bg-[#2948D6] dark:text-white'
                          : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {typeof count === 'number' ? (
                        <span className="ml-1.5 font-mono text-[11px] tabular-nums opacity-70">
                          {count}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          {toolbarEnd && !search && selectFilters.length === 0 ? (
            <div className="flex items-center gap-2">{toolbarEnd}</div>
          ) : null}
        </div>
      ) : null}

      {error ? (
        <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
          {error}
        </div>
      ) : null}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#0B1020]">
        {title || subtitle ? (
          <div className="flex flex-col gap-2 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
            <div>
              {title ? (
                <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                  {title}
                </h2>
              ) : null}
              {subtitle ? (
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
              ) : null}
            </div>
            {!hasToolbar && toolbarEnd ? <div>{toolbarEnd}</div> : null}
          </div>
        ) : null}

        {search || selectFilters.length > 0 || toolbarStart || (toolbarEnd && (search || selectFilters.length > 0)) ? (
          <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50/40 px-4 py-3 lg:flex-row lg:items-center lg:justify-between dark:border-white/10 dark:bg-white/[0.015]">
            <div className="flex flex-1 flex-wrap items-center gap-2.5">
              {toolbarStart}

              {search ? (
                <div className="relative w-full sm:w-64 lg:w-72">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder={search.placeholder ?? 'Search records...'}
                    className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#4F79FF] focus:outline-none focus:ring-2 focus:ring-[#4F79FF]/20 dark:border-white/12 dark:bg-[#080D1A] dark:text-slate-100"
                  />
                  {searchValue ? (
                    <button
                      type="button"
                      onClick={() => setSearchValue('')}
                      aria-label="Clear search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-slate-200 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  ) : null}
                </div>
              ) : null}

              {selectFilters.map((filter) => {
                const enrichedOptions = filter.includeCounts && filter.matchRow
                  ? filter.options.map((opt) => ({
                      ...opt,
                      count:
                        typeof opt.count === 'number'
                          ? opt.count
                          : opt.value === (filter.allValue ?? 'all')
                            ? data.length
                            : data.filter((row) => filter.matchRow!(row, opt.value)).length,
                    }))
                  : filter.options;

                return (
                  <div key={filter.key} className="w-full sm:w-auto sm:min-w-[160px]">
                    <AdminSelect
                      ariaLabel={filter.label}
                      value={filter.value}
                      onChange={filter.onChange}
                      options={enrichedOptions}
                      placeholder={filter.placeholder ?? filter.label}
                      searchable={filter.searchable}
                      size="sm"
                      fullWidth
                      clearable={filter.value !== (filter.allValue ?? 'all')}
                      onClear={() => filter.onChange(filter.allValue ?? 'all')}
                    />
                  </div>
                );
              })}

              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/[0.08] dark:hover:text-white cursor-pointer whitespace-nowrap"
                >
                  <X className="h-3.5 w-3.5" />
                  Clear
                </button>
              ) : null}
            </div>

            {toolbarEnd ? <div className="flex shrink-0 items-center gap-2">{toolbarEnd}</div> : null}
          </div>
        ) : null}

        {loading ? (
          <div className="divide-y divide-slate-200 dark:divide-white/10">
            {Array.from({ length: loadingRows }, (_, idx) => (
              <div key={idx} className="flex h-12 items-center gap-4 px-5">
                <div className="h-3.5 w-1/3 animate-pulse rounded bg-slate-200 dark:bg-white/10" />
                <div className="h-3.5 w-1/4 animate-pulse rounded bg-slate-200/80 dark:bg-white/[0.07]" />
                <div className="ml-auto h-3.5 w-16 animate-pulse rounded bg-slate-200/70 dark:bg-white/[0.06]" />
              </div>
            ))}
          </div>
        ) : pagedRows.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <EmptyIcon className="mx-auto h-7 w-7 text-slate-400" aria-hidden="true" />
            <p className="mt-3 text-sm font-medium text-slate-900 dark:text-slate-100">
              {emptyState?.title ?? 'No records found'}
            </p>
            {emptyState?.description ? (
              <p className="mx-auto mt-1 max-w-md text-xs text-slate-500 dark:text-slate-400">
                {emptyState.description}
              </p>
            ) : null}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex h-8 items-center rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-white/12 dark:text-slate-200 dark:hover:bg-white/[0.06] cursor-pointer"
                >
                  Clear filters
                </button>
              ) : null}
              {emptyState?.action}
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className={`w-full ${minWidthClass} text-left text-sm`}>
              <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-400">
                <tr>
                  {columns.map((col) => {
                    const sortable = Boolean(col.sortValue);
                    const isSorted = sortKey === col.key;
                    const alignClass =
                      col.align === 'right'
                        ? 'text-right'
                        : col.align === 'center'
                          ? 'text-center'
                          : 'text-left';
                    const hideClass = col.hideBelow ? HIDE_BELOW_CLASSES[col.hideBelow] : '';

                    return (
                      <th
                        key={col.key}
                        scope="col"
                        className={`${cellPaddingX} py-3 whitespace-nowrap ${alignClass} ${hideClass} ${col.headerClassName ?? ''}`}
                      >
                        {sortable ? (
                          <button
                            type="button"
                            onClick={() => toggleSort(col.key)}
                            className={`inline-flex items-center gap-1 transition-colors hover:text-slate-950 dark:hover:text-white cursor-pointer ${
                              col.align === 'right' ? 'flex-row-reverse' : ''
                            } ${isSorted ? 'text-slate-950 dark:text-white' : ''}`}
                          >
                            <span>{col.header}</span>
                            {isSorted ? (
                              sortDir === 'asc' ? (
                                <ArrowUp className="h-3 w-3 text-[#2948D6] dark:text-[#67E8F9]" aria-hidden="true" />
                              ) : (
                                <ArrowDown className="h-3 w-3 text-[#2948D6] dark:text-[#67E8F9]" aria-hidden="true" />
                              )
                            ) : (
                              <ArrowUpDown className="h-3 w-3 opacity-40" aria-hidden="true" />
                            )}
                          </button>
                        ) : (
                          col.header
                        )}
                      </th>
                    );
                  })}

                  {actions ? (
                    <th
                      scope="col"
                      className={`${cellPaddingX} py-3 text-right whitespace-nowrap`}
                    >
                      {actionsHeader}
                    </th>
                  ) : null}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                {pagedRows.map((row) => {
                  const rowId = getRowId(row);
                  const rowActions = actions ? actions(row) : [];

                  return (
                    <tr
                      key={rowId}
                      onClick={onRowClick ? () => onRowClick(row) : undefined}
                      className={`transition-colors ${
                        onRowClick
                          ? 'cursor-pointer hover:bg-slate-50/90 dark:hover:bg-white/[0.03]'
                          : 'hover:bg-slate-50/70 dark:hover:bg-white/[0.025]'
                      }`}
                    >
                      {columns.map((col) => {
                        const alignClass =
                          col.align === 'right'
                            ? 'text-right'
                            : col.align === 'center'
                              ? 'text-center'
                              : 'text-left';
                        const hideClass = col.hideBelow ? HIDE_BELOW_CLASSES[col.hideBelow] : '';

                        return (
                          <td
                            key={col.key}
                            className={`${cellPaddingX} ${cellPaddingY} ${alignClass} ${hideClass} ${col.className ?? ''}`}
                          >
                            {col.render(row)}
                          </td>
                        );
                      })}

                      {actions ? (
                        <td
                          className={`${cellPaddingX} ${cellPaddingY} text-right whitespace-nowrap`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {inlineActionLimit > 0 ? (
                            <AdminInlineActionButtons
                              items={rowActions}
                              maxInline={inlineActionLimit}
                              menuAriaLabel={
                                actionsMenuAriaLabel ? actionsMenuAriaLabel(row) : 'Row actions'
                              }
                            />
                          ) : (
                            <AdminActionMenu
                              items={rowActions}
                              ariaLabel={
                                actionsMenuAriaLabel ? actionsMenuAriaLabel(row) : 'Row actions'
                              }
                            />
                          )}
                        </td>
                      ) : null}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {paginationEnabled && !loading && totalItems > 0 ? (
          <div className="flex flex-col gap-3 border-t border-slate-200 bg-slate-50/40 px-4 py-3 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:bg-white/[0.015]">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
              <span className="tabular-nums">
                Showing{' '}
                <strong className="font-medium text-slate-900 dark:text-slate-100">
                  {startIndex}–{endIndex}
                </strong>{' '}
                of{' '}
                <strong className="font-medium text-slate-900 dark:text-slate-100">
                  {totalItems}
                </strong>
              </span>

              <div className="w-28">
                <AdminSelect
                  ariaLabel="Rows per page"
                  value={String(pageSize)}
                  onChange={(val) => setPageSize(Number(val))}
                  options={pageSizeSelectOptions}
                  size="sm"
                  align="start"
                />
              </div>
            </div>

            {totalPages > 1 ? (
              <nav aria-label="Table pagination" className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setPage(1)}
                  disabled={safePage === 1}
                  aria-label="First page"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/12 dark:bg-[#080D1A] dark:text-slate-300 dark:hover:bg-white/[0.06] cursor-pointer"
                >
                  <ChevronsLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={safePage === 1}
                  aria-label="Previous page"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/12 dark:bg-[#080D1A] dark:text-slate-300 dark:hover:bg-white/[0.06] cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>

                {getPageNumbers(safePage, totalPages).map((entry, idx) =>
                  entry === 'ellipsis' ? (
                    <span
                      key={`ellipsis-${idx}`}
                      className="inline-flex h-8 w-6 items-center justify-center text-xs text-slate-400"
                    >
                      …
                    </span>
                  ) : (
                    <button
                      key={entry}
                      type="button"
                      onClick={() => setPage(entry)}
                      aria-current={entry === safePage ? 'page' : undefined}
                      className={`inline-flex h-8 min-w-[32px] items-center justify-center rounded-lg px-2 font-mono text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                        entry === safePage
                          ? 'bg-[#2948D6] text-white'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-white/12 dark:bg-[#080D1A] dark:text-slate-300 dark:hover:bg-white/[0.06]'
                      }`}
                    >
                      {entry}
                    </button>
                  )
                )}

                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={safePage === totalPages}
                  aria-label="Next page"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/12 dark:bg-[#080D1A] dark:text-slate-300 dark:hover:bg-white/[0.06] cursor-pointer"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setPage(totalPages)}
                  disabled={safePage === totalPages}
                  aria-label="Last page"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/12 dark:bg-[#080D1A] dark:text-slate-300 dark:hover:bg-white/[0.06] cursor-pointer"
                >
                  <ChevronsRight className="h-3.5 w-3.5" />
                </button>
              </nav>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
