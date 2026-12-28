import {
  ComponentType,
  isValidElement,
  KeyboardEvent,
  ReactNode,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, Search, X } from 'lucide-react';

export interface AdminSelectOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
  icon?: ComponentType<{ className?: string }> | ReactNode;
  colorClass?: string;
  count?: number;
  disabled?: boolean;
}

export interface AdminSelectProps<T extends string = string> {
  id?: string;
  name?: string;
  value: T;
  onChange: (value: T) => void;
  options: AdminSelectOption<T>[];
  placeholder?: string;
  ariaLabel?: string;
  disabled?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  clearable?: boolean;
  onClear?: () => void;
  size?: 'sm' | 'md';
  fullWidth?: boolean;
  error?: boolean;
  prefixIcon?: ComponentType<{ className?: string }> | ReactNode;
  className?: string;
  triggerClassName?: string;
  menuClassName?: string;
  menuMinWidth?: number;
  align?: 'start' | 'end';
}

function renderIconNode(
  icon: ComponentType<{ className?: string }> | ReactNode | undefined,
  className: string
): ReactNode {
  if (!icon) return null;
  if (isValidElement(icon)) return icon;
  if (
    typeof icon === 'function' ||
    (typeof icon === 'object' && '$$typeof' in icon)
  ) {
    const Icon = icon as ComponentType<{ className?: string }>;
    return <Icon className={className} aria-hidden="true" />;
  }
  return icon;
}

export function AdminSelect<T extends string = string>({
  id,
  name,
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  ariaLabel,
  disabled = false,
  searchable = false,
  searchPlaceholder = 'Filter options...',
  clearable = false,
  onClear,
  size = 'md',
  fullWidth = true,
  error = false,
  prefixIcon,
  className = '',
  triggerClassName = '',
  menuClassName = '',
  menuMinWidth,
  align = 'start',
}: AdminSelectProps<T>) {
  const reactId = useId();
  const triggerId = id ?? `admin-select-${reactId}`;
  const listboxId = `${triggerId}-listbox`;

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);
  const [coords, setCoords] = useState<{
    top: number;
    left: number;
    width: number;
    maxHeight: number;
    placement: 'bottom' | 'top';
  } | null>(null);

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value),
    [options, value]
  );

  const showSearch = searchable || options.length >= 9;

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        (opt.description && opt.description.toLowerCase().includes(q))
    );
  }, [options, query]);

  const updatePosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const viewportH = window.innerHeight;
    const viewportW = window.innerWidth;
    const gap = 6;
    const preferredMaxH = showSearch ? 300 : 260;

    const spaceBelow = viewportH - rect.bottom - gap - 12;
    const spaceAbove = rect.top - gap - 12;
    const placement: 'bottom' | 'top' =
      spaceBelow < 180 && spaceAbove > spaceBelow ? 'top' : 'bottom';
    const maxHeight = Math.max(120, Math.min(preferredMaxH, placement === 'bottom' ? spaceBelow : spaceAbove));

    const width = Math.max(rect.width, menuMinWidth ?? 0);
    let left = align === 'end' ? rect.right - width : rect.left;
    if (left + width > viewportW - 12) {
      left = Math.max(12, viewportW - width - 12);
    }
    if (left < 12) {
      left = 12;
    }

    const top = placement === 'bottom' ? rect.bottom + gap : rect.top - gap;
    setCoords({ top, left, width, maxHeight, placement });
  }, [align, menuMinWidth, showSearch]);

  const closeMenu = useCallback((returnFocus = false) => {
    setOpen(false);
    setQuery('');
    if (returnFocus) {
      triggerRef.current?.focus();
    }
  }, []);

  const openMenu = useCallback(() => {
    if (disabled) return;
    const currentIdx = options.findIndex((o) => o.value === value && !o.disabled);
    setActiveIndex(currentIdx >= 0 ? currentIdx : options.findIndex((o) => !o.disabled));
    setOpen(true);
  }, [disabled, options, value]);

  useLayoutEffect(() => {
    if (!open) {
      setCoords(null);
      return;
    }
    updatePosition();
  }, [open, updatePosition, filteredOptions.length]);

  useEffect(() => {
    if (!open) return;

    if (showSearch) {
      const frame = requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [open, showSearch]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) {
        return;
      }
      closeMenu(false);
    };

    const handleResizeOrScroll = (e: Event) => {
      if (menuRef.current && e.target instanceof Node && menuRef.current.contains(e.target)) {
        return;
      }
      updatePosition();
    };

    const handleGlobalKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        closeMenu(true);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    window.addEventListener('resize', handleResizeOrScroll);
    window.addEventListener('scroll', handleResizeOrScroll, true);
    document.addEventListener('keydown', handleGlobalKey, true);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('resize', handleResizeOrScroll);
      window.removeEventListener('scroll', handleResizeOrScroll, true);
      document.removeEventListener('keydown', handleGlobalKey, true);
    };
  }, [open, closeMenu, updatePosition]);

  const moveActive = (delta: number) => {
    if (filteredOptions.length === 0) return;
    let next = activeIndex;
    for (let i = 0; i < filteredOptions.length; i++) {
      next = (next + delta + filteredOptions.length) % filteredOptions.length;
      if (!filteredOptions[next]?.disabled) {
        setActiveIndex(next);
        const optEl = menuRef.current?.querySelector(`[data-option-index="${next}"]`);
        optEl?.scrollIntoView({ block: 'nearest' });
        break;
      }
    }
  };

  const commitOption = (opt: AdminSelectOption<T>) => {
    if (opt.disabled) return;
    onChange(opt.value);
    closeMenu(true);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (disabled) return;

    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openMenu();
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        moveActive(1);
        break;
      case 'ArrowUp':
        e.preventDefault();
        moveActive(-1);
        break;
      case 'Home':
        e.preventDefault();
        setActiveIndex(filteredOptions.findIndex((o) => !o.disabled));
        break;
      case 'End':
        e.preventDefault();
        for (let i = filteredOptions.length - 1; i >= 0; i--) {
          if (!filteredOptions[i].disabled) {
            setActiveIndex(i);
            break;
          }
        }
        break;
      case 'Enter':
        e.preventDefault();
        if (activeIndex >= 0 && filteredOptions[activeIndex]) {
          commitOption(filteredOptions[activeIndex]);
        }
        break;
      case 'Tab':
        closeMenu(false);
        break;
      case 'Escape':
        e.preventDefault();
        closeMenu(true);
        break;
      default:
        break;
    }
  };

  const sizeClasses =
    size === 'sm' ? 'h-9 px-2.5 text-xs gap-1.5 rounded-lg' : 'min-h-[42px] px-3 py-2 text-sm gap-2 rounded-lg';

  const borderClasses = error
    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20 dark:border-rose-500/60'
    : open
      ? 'border-[#4F79FF] ring-2 ring-[#4F79FF]/20 dark:border-[#4F79FF]'
      : 'border-slate-200 hover:border-slate-300 focus:border-[#4F79FF] focus:ring-2 focus:ring-[#4F79FF]/20 dark:border-white/12 dark:hover:border-white/25';

  return (
    <div className={`relative ${fullWidth ? 'w-full' : 'inline-flex'} ${className}`}>
      {name ? <input type="hidden" name={name} value={value} /> : null}
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        disabled={disabled}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={ariaLabel}
        onClick={() => (open ? closeMenu(false) : openMenu())}
        onKeyDown={handleKeyDown}
        className={`flex items-center justify-between border bg-white text-left transition-colors focus:outline-none disabled:cursor-not-allowed disabled:opacity-55 cursor-pointer dark:bg-[#080D1A] ${
          fullWidth ? 'w-full' : 'min-w-[110px]'
        } ${sizeClasses} ${borderClasses} ${triggerClassName}`}
      >
        <span className="flex min-w-0 items-center gap-2">
          {prefixIcon
            ? renderIconNode(prefixIcon, size === 'sm' ? 'h-3.5 w-3.5 shrink-0 text-slate-400' : 'h-4 w-4 shrink-0 text-slate-400')
            : selectedOption?.icon
              ? renderIconNode(
                  selectedOption.icon,
                  `shrink-0 ${size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} ${selectedOption.colorClass ?? 'text-slate-500 dark:text-slate-400'}`
                )
              : null}
          <span
            className={`truncate ${
              selectedOption
                ? `font-medium ${selectedOption.colorClass ?? 'text-slate-900 dark:text-slate-100'}`
                : 'text-slate-400'
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          {selectedOption && typeof selectedOption.count === 'number' ? (
            <span className="shrink-0 font-mono text-[11px] tabular-nums text-slate-400 dark:text-slate-500">
              {selectedOption.count}
            </span>
          ) : null}
        </span>

        <span className="flex shrink-0 items-center gap-1 pl-1">
          {clearable && onClear && value ? (
            <span
              role="button"
              tabIndex={-1}
              aria-label="Clear selection"
              onClick={(e) => {
                e.stopPropagation();
                onClear();
              }}
              className="rounded p-0.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-slate-200"
            >
              <X className="h-3 w-3" />
            </span>
          ) : null}
          <ChevronDown
            className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-150 ${
              open ? 'rotate-180 text-[#2948D6] dark:text-[#67E8F9]' : ''
            }`}
            aria-hidden="true"
          />
        </span>
      </button>

      {open && coords && typeof document !== 'undefined'
        ? createPortal(
            <div
              ref={menuRef}
              id={listboxId}
              role="listbox"
              aria-labelledby={triggerId}
              style={{
                position: 'fixed',
                top: coords.placement === 'bottom' ? coords.top : undefined,
                bottom: coords.placement === 'top' ? window.innerHeight - coords.top : undefined,
                left: coords.left,
                width: coords.width,
                maxHeight: coords.maxHeight,
              }}
              className={`z-[70] flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-950/10 dark:border-white/12 dark:bg-[#0B1020] dark:shadow-black/50 ${menuClassName}`}
            >
              {showSearch ? (
                <div className="border-b border-slate-200 p-2 dark:border-white/10">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setActiveIndex(0);
                      }}
                      onKeyDown={handleKeyDown}
                      placeholder={searchPlaceholder}
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#4F79FF] focus:bg-white focus:outline-none dark:border-white/10 dark:bg-[#080D1A] dark:text-slate-100"
                    />
                  </div>
                </div>
              ) : null}

              <div className="overflow-y-auto p-1.5">
                {filteredOptions.length === 0 ? (
                  <p className="px-3 py-4 text-center text-xs text-slate-500 dark:text-slate-400">
                    No matching options
                  </p>
                ) : (
                  filteredOptions.map((opt, idx) => {
                    const isSelected = opt.value === value;
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="option"
                        data-option-index={idx}
                        aria-selected={isSelected}
                        disabled={opt.disabled}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => commitOption(opt)}
                        className={`flex w-full items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 ${
                          isSelected
                            ? 'bg-[#4F79FF]/10 text-[#2948D6] dark:bg-[#4F79FF]/20 dark:text-[#7FA0FF]'
                            : isActive
                              ? 'bg-slate-100 text-slate-950 dark:bg-white/[0.06] dark:text-white'
                              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06]'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          {opt.icon
                            ? renderIconNode(
                                opt.icon,
                                `h-3.5 w-3.5 shrink-0 ${
                                  opt.colorClass ??
                                  (isSelected
                                    ? 'text-[#2948D6] dark:text-[#67E8F9]'
                                    : 'text-slate-400 dark:text-slate-400')
                                }`
                              )
                            : null}
                          <span className="min-w-0">
                            <span
                              className={`block truncate ${size === 'sm' ? 'text-xs' : 'text-sm'} font-medium ${
                                opt.colorClass && !isSelected ? opt.colorClass : ''
                              }`}
                            >
                              {opt.label}
                            </span>
                            {opt.description ? (
                              <span className="block truncate text-[11px] text-slate-500 dark:text-slate-400">
                                {opt.description}
                              </span>
                            ) : null}
                          </span>
                        </span>

                        <span className="flex shrink-0 items-center gap-1.5">
                          {typeof opt.count === 'number' ? (
                            <span className="font-mono text-[11px] tabular-nums text-slate-400 dark:text-slate-500">
                              {opt.count}
                            </span>
                          ) : null}
                          {isSelected ? (
                            <Check className="h-3.5 w-3.5 text-[#2948D6] dark:text-[#67E8F9]" aria-hidden="true" />
                          ) : null}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
