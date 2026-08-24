export default function ParticipantList({ participants }) {
  if (participants.length === 0) {
    return <p className="empty-state">Belum ada peserta terdaftar.</p>;
  }

  return (
    <ul className="participant-list">
      {participants
        .slice()
        .reverse()
        .map((p) => (
          <li
            key={p.id}
            className={`participant-item ${p.isOptimistic ? "participant-optimistic" : ""}`}
          >
            <div className="participant-avatar">{p.nama.charAt(0).toUpperCase()}</div>
            <div className="participant-info">
              <span className="participant-name">{p.nama}</span>
              <span className="participant-email">{p.email}</span>
            </div>
            <span className="participant-status">
              {p.isOptimistic ? "Menyimpan..." : "✓ Terdaftar"}
            </span>
          </li>
        ))}
    </ul>
  );
}
