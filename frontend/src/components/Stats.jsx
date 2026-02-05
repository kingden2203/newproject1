export default function Stats() {
  return (
    <section className="stats">
      <div className="stats-grid">
        <Stat value="99.2%" label="Detection Accuracy" />
        <Stat value="5K+" label="Images Analyzed" />
        <Stat value="<3s" label="Avg Analysis Time" />
        <Stat value="1.2K+" label="Active Students" />
      </div>
    </section>
  )
}

const Stat = ({ value, label }) => (
  <div className="stat-card">
    <div className="stat-number">{value}</div>
    <div className="stat-label">{label}</div>
  </div>
)
