"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  LuArrowRight,
  LuChevronDown,
  LuInbox,
  LuLayoutGrid,
  LuList,
  LuSearch,
  LuSlidersHorizontal,
} from "react-icons/lu";
import { Modal } from "@/components/ui/Modal";
import { useTranslations } from "@/components/shared/TranslationContext";

export interface ExplorerItem {
  id: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  badge?: string;
  date?: string;
  meta?: string;
}

export interface ExplorerLabels {
  search: string;
  filter: string;
  all: string;
  empty: string;
  grid: string;
  list: string;
}

interface ContentExplorerProps {
  items: ExplorerItem[];
  labels: ExplorerLabels;
}

export function ContentExplorer({ items, labels }: ContentExplorerProps) {
  const { t } = useTranslations();
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState(labels.all);
  const [filterOpen, setFilterOpen] = useState(false);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selectedItem, setSelectedItem] = useState<ExplorerItem | null>(null);
  const filterRef = useRef<HTMLDivElement>(null);

  const filters = useMemo(
    () => Array.from(new Set(items.map((item) => item.badge).filter(Boolean))) as string[],
    [items]
  );

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (
        filterOpen &&
        event.target instanceof Node &&
        !filterRef.current?.contains(event.target)
      ) {
        setFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [filterOpen]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesFilter =
        activeFilter === labels.all || item.badge === activeFilter;
      const matchesQuery =
        !term ||
        [item.title, item.description, item.meta, item.badge, item.date]
          .filter(Boolean)
          .some((value) => value!.toLowerCase().includes(term));
      return matchesFilter && matchesQuery;
    });
  }, [items, query, activeFilter, labels.all]);

  return (
    <div className="explorer">
      <div className="explorer__toolbar">
        <label className="explorer__search">
          <LuSearch aria-hidden="true" />
          <span className="sr-only">{labels.search}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={labels.search}
          />
        </label>

        {filters.length > 1 && (
          <div className="explorer__filter-dropdown" ref={filterRef}>
            <button
              type="button"
              className="explorer__filter-trigger"
              aria-expanded={filterOpen}
              onClick={() => setFilterOpen(!filterOpen)}
            >
              <LuSlidersHorizontal aria-hidden="true" />
              <span>{activeFilter === labels.all ? labels.filter : activeFilter}</span>
              <LuChevronDown aria-hidden="true" />
            </button>
            {filterOpen && (
              <div className="explorer__filter-menu" role="menu" aria-label={labels.filter}>
                {[labels.all, ...filters].map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    role="menuitemradio"
                    aria-checked={activeFilter === filter}
                    className={`explorer__filter-option ${
                      activeFilter === filter ? "is-active" : ""
                    }`}
                    onClick={() => {
                      setActiveFilter(filter);
                      setFilterOpen(false);
                    }}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="explorer__views" role="group" aria-label={labels.grid}>
          <button
            type="button"
            className="explorer__view"
            aria-pressed={view === "grid"}
            aria-label={labels.grid}
            onClick={() => setView("grid")}
          >
            <LuLayoutGrid aria-hidden="true" />
          </button>
          <button
            type="button"
            className="explorer__view"
            aria-pressed={view === "list"}
            aria-label={labels.list}
            onClick={() => setView("list")}
          >
            <LuList aria-hidden="true" />
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="explorer__empty">
          <LuInbox aria-hidden="true" />
          {labels.empty}
        </p>
      ) : (
        <div className={`explorer__items explorer__items--${view}`}>
          {filtered.map((item) => (
            <article key={item.id} className="explorer-card explorer-card--editorial">
              {item.image && (
                <div className="explorer-card__media">
                  <Image
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
              )}
              <div className="explorer-card__body">
                {(item.date || item.badge) && (
                  <div className="explorer-card__eyebrow-row">
                    {item.date && <span>{item.date}</span>}
                    {item.date && item.badge && <span aria-hidden="true">·</span>}
                    {item.badge && (
                      <span className="explorer-card__pill">{item.badge}</span>
                    )}
                  </div>
                )}
                <h3 className="explorer-card__title">{item.title}</h3>
                <p className="explorer-card__description">{item.description}</p>
                <div className="explorer-card__footer">
                  {item.meta && (
                    <p className="explorer-card__venue">{item.meta}</p>
                  )}
                  <button
                    type="button"
                    className="explorer-card__details-link"
                    onClick={() => setSelectedItem(item)}
                  >
                    <span>{t.ui.viewDetails}</span>
                    <LuArrowRight aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal
        open={selectedItem !== null}
        onClose={() => setSelectedItem(null)}
        title={selectedItem?.title ?? ""}
        closeLabel={t.ui.close}
      >
        {selectedItem && (
          <div className="space-y-4">
            {selectedItem.image && (
              <div className="relative aspect-video w-full overflow-hidden border border-border rounded-sm">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.imageAlt || selectedItem.title}
                  fill
                  sizes="(max-width: 767px) 95vw, 640px"
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {selectedItem.badge && (
                <span className="px-2.5 py-1 bg-surface border border-border font-semibold text-primary rounded-sm">
                  {selectedItem.badge}
                </span>
              )}
              {selectedItem.date && (
                <span className="px-2.5 py-1 bg-background-alt border border-border text-text-secondary rounded-sm">
                  {selectedItem.date}
                </span>
              )}
            </div>
            {selectedItem.meta && (
              <p className="text-sm font-medium text-secondary m-0">
                {selectedItem.meta}
              </p>
            )}
            <p className="text-text-secondary leading-relaxed m-0">
              {selectedItem.description}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
