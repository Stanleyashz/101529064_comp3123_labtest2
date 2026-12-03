export default function DetailItem({ icon, label, value }) {
  return (
    <li className="detail">
      <span className="detail-icon" aria-hidden="true">{icon}</span>
      <span className="detail-label">{label}</span>
      <span className="detail-value">{value}</span>
    </li>
  );
}
