function ProductSkeleton() {
  return (
    <article className="overflow-hidden rounded-3xl bg-white p-3 shadow-sm">
      <div className="h-36 animate-pulse rounded-2xl bg-slate-200" />
      <div className="space-y-2 p-2 pt-3">
        <div className="h-4 w-4/5 animate-pulse rounded bg-slate-200" />
        <div className="h-3 w-full animate-pulse rounded bg-slate-100" />
        <div className="h-3 w-2/3 animate-pulse rounded bg-slate-100" />
        <div className="mt-4 h-9 w-full animate-pulse rounded-xl bg-slate-200" />
      </div>
    </article>
  );
}

export default ProductSkeleton;
