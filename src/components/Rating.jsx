function Rating({ rate = 0, count = 0 }) {
  return (
    <span className="flex items-center gap-1 text-sm text-muted">
      <span className="text-gold">★</span>
      {Number(rate || 0).toFixed(1)}
      <span>({count || 0})</span>
    </span>
  );
}

export default Rating;