export default function DoseChip({ label, variant = '' }) {
  return (
    <span className={`dose-chip ${variant}`}>
      <span className="tick" aria-hidden="true" />
      {label}
    </span>
  )
}
