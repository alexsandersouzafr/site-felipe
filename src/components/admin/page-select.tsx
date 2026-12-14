"use client";

import { useRouter } from "next/navigation";
import { useOptimistic, useTransition } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { pageHref } from "@/lib/pagination";

/** Shows the current page and opens the list of pages to jump to any of them. */
export function AdminPageSelect({
  basePath,
  page,
  totalPages,
  extraParams,
}: {
  basePath: string;
  page: number;
  totalPages: number;
  extraParams: Record<string, string | undefined>;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  // The chosen page shows at once, while the list is still loading.
  const [shownPage, setShownPage] = useOptimistic(page);

  return (
    <Select
      aria-label="Ir para a página"
      value={shownPage}
      isDisabled={pending}
      onChange={(key) => {
        const next = Number(key);

        if (!Number.isInteger(next) || next === page) {
          return;
        }

        startTransition(() => {
          setShownPage(next);
          router.push(pageHref(basePath, next, extraParams));
        });
      }}
    >
      <SelectTrigger className="border-border bg-transparent tabular-nums hover:bg-muted">
        <SelectValue>
          {() => `Página ${shownPage} de ${totalPages}`}
        </SelectValue>
      </SelectTrigger>
      <SelectContent placement="bottom end">
        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
          (number) => (
            <SelectItem
              key={number}
              id={number}
              textValue={`Página ${number}`}
              className="tabular-nums"
            >
              Página {number}
            </SelectItem>
          ),
        )}
      </SelectContent>
    </Select>
  );
}
