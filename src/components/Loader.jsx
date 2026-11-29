function Loader({ label = "Loading..." }) {
  return (
    <div role="status" className="flex flex-col items-center gap-4 py-24">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-line border-t-gold" />
      <span className="text-sm text-muted">{label}</span>
    </div>
  );
}

export default Loader;