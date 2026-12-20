export default function Loading({ label = "Loading stays" }) {
  return (
    <div className="hotel-loading" role="status">
      <span className="loading-spinner" />
      <span>{label}</span>
    </div>
  );
}
