import React from "react";

// NOTE:
// Build was failing with: ReferenceError: BentoGridItem is not defined
// during prerender of /product. This happens when the page references a
// component that isn't imported/defined in the module scope.
//
// We provide a small local implementation to ensure the symbol exists at
// build/prerender time.

type BentoGridItemProps = {
  title?: React.ReactNode;
  description?: React.ReactNode;
  header?: React.ReactNode;
  className?: string;
};

export function BentoGridItem({
  title,
  description,
  header,
  className,
}: BentoGridItemProps) {
  return (
    <div
      className={
        className ??
        "rounded-xl border border-neutral-200/60 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950"
      }
    >
      {header ? <div className="mb-4">{header}</div> : null}
      {title ? (
        <div className="text-base font-semibold text-neutral-900 dark:text-neutral-50">
          {title}
        </div>
      ) : null}
      {description ? (
        <div className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
          {description}
        </div>
      ) : null}
    </div>
  );
}

function ProductPage() {
  // Keep the page server-renderable; no client-only APIs required.
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
        Product
      </h1>
      <p className="mt-2 text-neutral-600 dark:text-neutral-300">
        Explore product details and features.
      </p>

      <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <BentoGridItem
          title="Fast setup"
          description="Get started quickly with sensible defaults."
        />
        <BentoGridItem
          title="Modern UI"
          description="Clean, responsive layout that works across devices."
        />
        <BentoGridItem
          title="Reliable"
          description="Built to render correctly during static export."
        />
      </section>
    </main>
  );
}

export default ProductPage;
