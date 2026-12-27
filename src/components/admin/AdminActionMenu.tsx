import {
  ComponentType,
  isValidElement,
  MouseEvent as ReactMouseEvent,
  ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ChevronDown, MoreHorizontal } from 'lucide-react';

export type AdminActionColor =
  | 'default'
  | 'primary'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger';

export interface AdminActionItem {
  key: string;
  label: string;
  description?: string;
  icon?: ComponentType<{ className?: string }> | ReactNode;
  color?: AdminActionColor;
  onClick?: () => void | Promise<void>;
  to?: string;
  href?: string;
  external?: boolean;
  disabled?: boolean;
  hidden?: boolean;
  separatorBefore?: boolean;
  confirmLabel?: string;
}

export interface AdminActionMenuProps {
  items: AdminActionItem[];
  ariaLabel?: string;
  triggerLabel?: string;
  triggerIcon?: ComponentType<{ className?: string }> | ReactNode;
  triggerVariant?: 'icon' | 'button';
  triggerClassName?: string;
  align?: 'start' | 'end';
  minWidth?: number;
  disabled?: boolean;
}

export const ACTION_COLOR_STYLES: Record<
  AdminActionColor,
  { row: string; icon: string; inline: string }
> = {
  default: {
    row: 'text-slate-700 hover:bg-slate-100 hover:text-slate-950 focus-visible:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.07] dark:hover:text-white dark:focus-visible:bg-white/[0.07]',
    icon: 'text-slate-400 dark:text-slate-400',
    inline:
      'text-slate-500 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/[0.08] dark:hover:text-white',
  },
  primary: {
    row: 'text-[#3358E6] hover:bg-[#4169FF]/10 focus-visible:bg-[#4169FF]/10 dark:text-[#7FA0FF] dark:hover:bg-[#4169FF]/20 dark:focus-visible:bg-[#4169FF]/20',
    icon: 'text-[#4169FF] dark:text-[#7FA0FF]',
    inline:
      'text-[#4169FF] hover:bg-[#4169FF]/10 dark:text-[#7FA0FF] dark:hover:bg-[#4169FF]/20',
  },
  info: {
    row: 'text-cyan-700 hover:bg-cyan-50 focus-visible:bg-cyan-50 dark:text-[#22D3EE] dark:hover:bg-cyan-500/15 dark:focus-visible:bg-cyan-500/15',
    icon: 'text-cyan-600 dark:text-[#22D3EE]',
    inline:
      'text-cyan-600 hover:bg-cyan-50 dark:text-[#22D3EE] dark:hover:bg-cyan-500/15',
  },
  success: {
    row: 'text-emerald-700 hover:bg-emerald-50 focus-visible:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-500/15 dark:focus-visible:bg-emerald-500/15',
    icon: 'text-emerald-600 dark:text-emerald-400',
    inline:
      'text-emerald-600 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-500/15',
  },
  warning: {
    row: 'text-amber-700 hover:bg-amber-50 focus-visible:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-500/15 dark:focus-visible:bg-amber-500/15',
    icon: 'text-amber-600 dark:text-amber-400',
    inline:
      'text-amber-600 hover:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-500/15',
  },
  danger: {
    row: 'text-rose-600 hover:bg-rose-50 focus-visible:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/15 dark:focus-visible:bg-rose-500/15',
    icon: 'text-rose-600 dark:text-rose-400',
    inline:
      'text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/15',
  },
};

function renderIcon(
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

export function AdminActionMenu({
  items,
  ariaLabel = 'Row actions',
  triggerLabel,
  triggerIcon,
  triggerVariant = triggerLabel ? 'button' : 'icon',
  triggerClassName = '',
  align = 'end',
  minWidth = 200,
  disabled = false,
}: AdminActionMenuProps) {
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const [open, setOpen] = useState(false);
  const [confirmKey, setConfirmKey] = useState<string | null>(null);
  const [coords, setCoords] = useState<{
    top: number;
    left: number;
    placement: 'bottom' | 'top';
  } | null>(null);

  const visibleItems = items.filter((item) => !item.hidden);

  const updatePosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const viewportH = window.innerHeight;
    const viewportW = window.innerWidth;
    const gap = 6;

    const estimatedMenuH = menuRef.current?.offsetHeight || Math.min(340, visibleItems.length * 40 + 16);
    const spaceBelow = viewportH - rect.bottom - gap - 12;
    const spaceAbove = rect.top - gap - 12;
    const placement: 'bottom' | 'top' =
      spaceBelow < estimatedMenuH && spaceAbove > spaceBelow ? 'top' : 'bottom';

    const width = Math.max(minWidth, menuRef.current?.offsetWidth || minWidth);
    let left = align === 'end' ? rect.right - width : rect.left;
    if (left + width > viewportW - 12) {
      left = Math.max(12, viewportW - width - 12);
    }
    if (left < 12) {
      left = 12;
    }

    const top = placement === 'bottom' ? rect.bottom + gap : rect.top - gap;
    setCoords({ top, left, placement });
  }, [align, minWidth, visibleItems.length]);

  const closeMenu = useCallback((returnFocus = false) => {
    setOpen(false);
    setConfirmKey(null);
    if (returnFocus) {
      triggerRef.current?.focus();
    }
  }, []);

  useLayoutEffect(() => {
    if (!open) {
      setCoords(null);
      return;
    }
    updatePosition();
    const frame = requestAnimationFrame(updatePosition);
    return () => cancelAnimationFrame(frame);
  }, [open, updatePosition, confirmKey]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) {
        return;
      }
      closeMenu(false);
    };

    const handleScrollOrResize = () => {
      closeMenu(false);
    };

    const handleKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        closeMenu(true);
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const focusables = Array.from(
          menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([disabled])') ?? []
        );
        if (focusables.length === 0) return;
        e.preventDefault();
        const currentIndex = focusables.indexOf(document.activeElement as HTMLElement);
        const delta = e.key === 'ArrowDown' ? 1 : -1;
        const nextIndex =
          currentIndex === -1
            ? delta === 1
              ? 0
              : focusables.length - 1
            : (currentIndex + delta + focusables.length) % focusables.length;
        focusables[nextIndex]?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    window.addEventListener('resize', handleScrollOrResize);
    window.addEventListener('scroll', handleScrollOrResize, true);
    document.addEventListener('keydown', handleKey, true);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('scroll', handleScrollOrResize, true);
      document.removeEventListener('keydown', handleKey, true);
    };
  }, [open, closeMenu]);

  if (visibleItems.length === 0) return null;

  const handleTriggerClick = (e: ReactMouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (disabled) return;
    if (open) {
      closeMenu(false);
    } else {
      setConfirmKey(null);
      setOpen(true);
    }
  };

  const handleItemClick = (item: AdminActionItem, e: ReactMouseEvent) => {
    e.stopPropagation();
    if (item.disabled) return;

    if (item.confirmLabel && confirmKey !== item.key) {
      setConfirmKey(item.key);
      return;
    }

    closeMenu(false);
    if (item.onClick) {
      void item.onClick();
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={handleTriggerClick}
        className={
          triggerVariant === 'button'
            ? `inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-50 dark:border-white/12 dark:bg-[#0B1020] dark:text-slate-200 dark:hover:bg-white/[0.06] cursor-pointer whitespace-nowrap ${
                open ? 'border-[#4169FF] ring-2 ring-[#4169FF]/20 dark:border-[#4169FF]' : ''
              } ${triggerClassName}`
            : `inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-slate-500 transition-colors hover:border-slate-200 hover:bg-slate-100 hover:text-slate-950 disabled:opacity-45 dark:text-slate-400 dark:hover:border-white/12 dark:hover:bg-white/[0.08] dark:hover:text-white cursor-pointer ${
                open ? 'border-slate-200 bg-slate-100 text-slate-950 dark:border-white/15 dark:bg-white/[0.1] dark:text-white' : ''
              } ${triggerClassName}`
        }
      >
        {triggerIcon ? renderIcon(triggerIcon, 'h-3.5 w-3.5 shrink-0') : triggerVariant === 'icon' ? <MoreHorizontal className="h-4 w-4" aria-hidden="true" /> : null}
        {triggerLabel ? <span>{triggerLabel}</span> : null}
        {triggerVariant === 'button' ? (
          <ChevronDown
            className={`h-3.5 w-3.5 opacity-60 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        ) : null}
      </button>

      {open && coords && typeof document !== 'undefined'
        ? createPortal(
            <div
              ref={menuRef}
              role="menu"
              aria-label={ariaLabel}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'fixed',
                top: coords.placement === 'bottom' ? coords.top : undefined,
                bottom: coords.placement === 'top' ? window.innerHeight - coords.top : undefined,
                left: coords.left,
                minWidth,
              }}
              className="z-[70] max-w-[280px] overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-950/12 dark:border-white/12 dark:bg-[#0B1020] dark:shadow-black/55"
            >
              {visibleItems.map((item, idx) => {
                const isConfirming = confirmKey === item.key && Boolean(item.confirmLabel);
                const tone = ACTION_COLOR_STYLES[item.color ?? 'default'];
                const itemClasses = `flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors focus:outline-none disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer ${
                  isConfirming
                    ? 'bg-rose-600 text-white hover:bg-rose-700 dark:bg-rose-600 dark:hover:bg-rose-500'
                    : tone.row
                }`;

                const iconClasses = `h-4 w-4 shrink-0 ${isConfirming ? 'text-white' : tone.icon}`;

                const content = (
                  <>
                    {item.icon ? renderIcon(item.icon, iconClasses) : null}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate">
                        {isConfirming ? item.confirmLabel : item.label}
                      </span>
                      {item.description && !isConfirming ? (
                        <span className="mt-0.5 block truncate text-[11px] font-normal text-slate-500 dark:text-slate-400">
                          {item.description}
                        </span>
                      ) : null}
                    </span>
                  </>
                );

                return (
                  <div key={item.key}>
                    {item.separatorBefore && idx > 0 ? (
                      <div className="my-1.5 h-px bg-slate-200 dark:bg-white/10" role="separator" />
                    ) : null}

                    {item.to && !item.disabled ? (
                      <Link
                        to={item.to}
                        role="menuitem"
                        onClick={(e) => {
                          e.stopPropagation();
                          closeMenu(false);
                          if (item.onClick) void item.onClick();
                        }}
                        className={itemClasses}
                      >
                        {content}
                      </Link>
                    ) : item.href && !item.disabled ? (
                      <a
                        href={item.href}
                        role="menuitem"
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        onClick={(e) => {
                          e.stopPropagation();
                          closeMenu(false);
                          if (item.onClick) void item.onClick();
                        }}
                        className={itemClasses}
                      >
                        {content}
                      </a>
                    ) : (
                      <button
                        type="button"
                        role="menuitem"
                        disabled={item.disabled}
                        onClick={(e) => handleItemClick(item, e)}
                        className={itemClasses}
                      >
                        {content}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>,
            document.body
          )
        : null}
    </>
  );
}

export interface AdminInlineActionButtonsProps {
  items: AdminActionItem[];
  maxInline?: number;
  menuAriaLabel?: string;
}

function InlineActionWithTooltip({ item }: { item: AdminActionItem }) {
  const ref = useRef<HTMLElement | null>(null);
  const [pos, setPos] = useState<{ top: number; left: number; placement: 'top' | 'bottom' } | null>(null);

  const showTooltip = () => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const placement: 'top' | 'bottom' = rect.top < 44 ? 'bottom' : 'top';
    setPos({
      top: placement === 'top' ? rect.top - 6 : rect.bottom + 6,
      left: Math.min(window.innerWidth - 16, Math.max(16, rect.left + rect.width / 2)),
      placement,
    });
  };

  const hideTooltip = () => setPos(null);

  const tone = ACTION_COLOR_STYLES[item.color ?? 'default'];
  const btnClass = `inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4169FF]/40 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer ${tone.inline}`;
  const iconNode = renderIcon(item.icon, 'h-4 w-4 shrink-0');

  const tooltipPortal =
    pos && typeof document !== 'undefined'
      ? createPortal(
          <span
            role="tooltip"
            style={{
              position: 'fixed',
              top: pos.placement === 'bottom' ? pos.top : undefined,
              bottom: pos.placement === 'top' ? window.innerHeight - pos.top : undefined,
              left: pos.left,
              transform: 'translateX(-50%)',
            }}
            className="pointer-events-none z-[80] whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[11px] font-medium text-white shadow-md dark:bg-slate-100 dark:text-slate-950"
          >
            {item.label}
          </span>,
          document.body
        )
      : null;

  if (item.to && !item.disabled) {
    return (
      <>
        <Link
          ref={(el) => {
            ref.current = el;
          }}
          to={item.to}
          aria-label={item.label}
          onMouseEnter={showTooltip}
          onMouseLeave={hideTooltip}
          onFocus={showTooltip}
          onBlur={hideTooltip}
          onClick={(e) => {
            e.stopPropagation();
            hideTooltip();
            if (item.onClick) void item.onClick();
          }}
          className={btnClass}
        >
          {iconNode}
        </Link>
        {tooltipPortal}
      </>
    );
  }

  if (item.href && !item.disabled) {
    return (
      <>
        <a
          ref={(el) => {
            ref.current = el;
          }}
          href={item.href}
          aria-label={item.label}
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noopener noreferrer' : undefined}
          onMouseEnter={showTooltip}
          onMouseLeave={hideTooltip}
          onFocus={showTooltip}
          onBlur={hideTooltip}
          onClick={(e) => {
            e.stopPropagation();
            hideTooltip();
            if (item.onClick) void item.onClick();
          }}
          className={btnClass}
        >
          {iconNode}
        </a>
        {tooltipPortal}
      </>
    );
  }

  return (
    <>
      <button
        ref={(el) => {
          ref.current = el;
        }}
        type="button"
        disabled={item.disabled}
        aria-label={item.label}
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
        onClick={(e) => {
          e.stopPropagation();
          hideTooltip();
          if (item.onClick) void item.onClick();
        }}
        className={btnClass}
      >
        {iconNode}
      </button>
      {tooltipPortal}
    </>
  );
}

export function AdminInlineActionButtons({
  items,
  maxInline = 2,
  menuAriaLabel = 'More row actions',
}: AdminInlineActionButtonsProps) {
  const visible = items.filter((item) => !item.hidden);
  if (visible.length === 0) return null;

  const inlineCandidates = visible.filter((item) => !item.confirmLabel && !item.separatorBefore);
  const inlineItems = inlineCandidates.slice(0, maxInline);
  const inlineKeys = new Set(inlineItems.map((item) => item.key));
  const overflowItems = visible.filter((item) => !inlineKeys.has(item.key));

  return (
    <div className="inline-flex items-center justify-end gap-0.5">
      {inlineItems.map((item) => (
        <InlineActionWithTooltip key={item.key} item={item} />
      ))}

      {overflowItems.length > 0 ? (
        <AdminActionMenu items={overflowItems} ariaLabel={menuAriaLabel} />
      ) : null}
    </div>
  );
}


