import {
  CaretDoubleLeftIcon,
  CaretDoubleRightIcon,
  CaretLeftIcon,
  CaretRightIcon,
} from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import type { ReactNode } from "react";

import { AdminPageSelect } from "@/components/admin/page-select";
import { pageHref } from "@/lib/pagination";
import { cn } from "@/lib/utils";

function ArrowLink({
  href,
  label,
  enabled,
  children,
}: {
  href: string;
  label: string;
  enabled: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      title={label}
      aria-disabled={!enabled}
      tabIndex={enabled ? undefined : -1}
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-2xl border border-border hover:bg-muted",
        !enabled && "pointer-events-none opacity-40",
      )}
    >
      {children}
    </Link>
  );
}

/**
 * Compact page control, meant for the header of an `AdminListPanel`: first,
 * previous, a list to pick any page, next and last.
 */
export function AdminPaginationNav({
  basePath,
  page,
  totalPages,
  extraParams = {},
}: {
  basePath: string;
  page: number;
  totalPages: number;
  extraParams?: Record<string, string | undefined>;
}) {
  if (totalPages <= 1) {
    return null;
  }

  const hasPrev = page > 1;
  const hasNext = page < totalPages;
  const hrefFor = (target: number) => pageHref(basePath, target, extraParams);

  return (
    <nav className="flex items-center gap-1.5" aria-label="Paginação">
      <ArrowLink href={hrefFor(1)} label="Primeira página" enabled={hasPrev}>
        <CaretDoubleLeftIcon className="size-4" />
      </ArrowLink>
      <ArrowLink
        href={hrefFor(page - 1)}
        label="Página anterior"
        enabled={hasPrev}
      >
        <CaretLeftIcon className="size-4" />
      </ArrowLink>
      <AdminPageSelect
        basePath={basePath}
        page={page}
        totalPages={totalPages}
        extraParams={extraParams}
      />
      <ArrowLink
        href={hrefFor(page + 1)}
        label="Próxima página"
        enabled={hasNext}
      >
        <CaretRightIcon className="size-4" />
      </ArrowLink>
      <ArrowLink
        href={hrefFor(totalPages)}
        label="Última página"
        enabled={hasNext}
      >
        <CaretDoubleRightIcon className="size-4" />
      </ArrowLink>
    </nav>
  );
}
