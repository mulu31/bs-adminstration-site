"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  LuChevronDown,
  LuChevronLeft,
  LuChevronRight,
  LuLayoutGrid,
  LuLayoutPanelLeft,
  LuSearch,
  LuSlidersHorizontal,
} from "react-icons/lu";
import type { GalleryImage } from "@/types/content";
import { Modal } from "@/components/ui/Modal";
import { useTranslations } from "@/components/shared/TranslationContext";

interface GalleryGridProps {
  images: GalleryImage[];
  labels: {
    search: string;
    empty: string;
  };
}

export function GalleryGrid({ images, labels }: GalleryGridProps) {
  const { t } = useTranslations();
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState(t.ui.all);
  const [filterOpen, setFilterOpen] = useState(false);
  const [layout, setLayout] = useState<"collage" | "grid">("collage");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const filterRef = useRef<HTMLDivElement>(null);
  const term = query.trim().toLowerCase();

  const categories = useMemo(
    () =>
      Array.from(
        new Set(images.map((img) => img.caption).filter(Boolean)),
      ) as string[],
    [images],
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

  const filtered = images.filter((image) => {
    const matchesFilter =
      activeFilter === t.ui.all || image.caption === activeFilter;
    const matchesQuery =
      !term ||
      [image.alt, image.caption]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(term));
    return matchesFilter && matchesQuery;
  });

  const selectedImage =
    selectedIndex !== null ? filtered[selectedIndex] ?? null : null;

  return (
    <>
      <div className="explorer__toolbar">
        <label className="explorer__search">
          <LuSearch aria-hidden="true" />
          <span className="sr-only">{labels.search}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelectedIndex(null);
            }}
            placeholder={labels.search}
          />
        </label>

        {categories.length > 1 && (
          <div className="explorer__filter-dropdown" ref={filterRef}>
            <button
              type="button"
              className="explorer__filter-trigger"
              aria-expanded={filterOpen}
              onClick={() => setFilterOpen(!filterOpen)}
            >
              <LuSlidersHorizontal aria-hidden="true" />
              <span>{activeFilter === t.ui.all ? t.ui.filter : activeFilter}</span>
              <LuChevronDown aria-hidden="true" />
            </button>
            {filterOpen && (
              <div className="explorer__filter-menu" role="menu" aria-label={t.ui.filter}>
                {[t.ui.all, ...categories].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="menuitemradio"
                    aria-checked={activeFilter === cat}
                    className={`explorer__filter-option ${
                      activeFilter === cat ? "is-active" : ""
                    }`}
                    onClick={() => {
                      setActiveFilter(cat);
                      setFilterOpen(false);
                      setSelectedIndex(null);
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="explorer__views" role="group" aria-label={t.ui.gridView}>
          <button
            type="button"
            className="explorer__view"
            aria-pressed={layout === "collage"}
            aria-label={t.sections.gallery}
            onClick={() => setLayout("collage")}
          >
            <LuLayoutPanelLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className="explorer__view"
            aria-pressed={layout === "grid"}
            aria-label={t.ui.gridView}
            onClick={() => setLayout("grid")}
          >
            <LuLayoutGrid aria-hidden="true" />
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="explorer__empty">{labels.empty}</p>
      ) : (
        <div
          className={`gallery-masonry ${
            layout === "grid" ? "gallery-masonry--uniform" : ""
          }`}
        >
          {filtered.map((image, idx) => (
            <figure key={image.id} className="gallery-tile">
              <button
                type="button"
                className="gallery-tile__trigger"
                onClick={() => setSelectedIndex(idx)}
                aria-label={image.caption || image.alt}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
                  className="object-cover"
                  loading="lazy"
                />
                {image.caption && <figcaption>{image.caption}</figcaption>}
              </button>
            </figure>
          ))}
        </div>
      )}

      <Modal
        open={selectedImage !== null}
        onClose={() => setSelectedIndex(null)}
        title={selectedImage?.caption || selectedImage?.alt || t.sections.gallery}
        closeLabel={t.ui.close}
        wide
      >
        {selectedImage && (
          <div>
            <div className="relative aspect-video w-full overflow-hidden border border-border rounded-sm bg-surface">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                sizes="(max-width: 1023px) 95vw, 880px"
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-4 mt-4">
              <p className="text-sm text-text-secondary m-0">
                {selectedImage.caption || selectedImage.alt}
              </p>
              {filtered.length > 1 && selectedIndex !== null && (
                <div className="carousel__buttons">
                  <button
                    type="button"
                    className="carousel__btn"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + filtered.length) % filtered.length,
                      )
                    }
                    aria-label={t.ui.previous}
                  >
                    <LuChevronLeft aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="carousel__btn"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % filtered.length)
                    }
                    aria-label={t.ui.next}
                  >
                    <LuChevronRight aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
