// Gray placeholder card shown while products load
function ProductSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-line bg-card">
      <div className="h-56 bg-line/50" />
      <div className="space-y-3 p-4">
        <div className="h-3 w-1/3 rounded bg-line" />
        <div className="h-4 w-full rounded bg-line" />
        <div className="h-4 w-2/3 rounded bg-line" />
      </div>
    </div>
  );
}

export default ProductSkeleton;