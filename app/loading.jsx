export default function Loading() {
  return (
    <div className="wrap" role="status" aria-label="Loading">
      <div className="grid four">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="skeleton" />
        ))}
      </div>
    </div>
  );
}
