import { useState, useOptimistic } from "react";
import RegistrationForm from "./components/RegistrationForm";
import ParticipantList from "./components/ParticipantList";

export default function App() {
  // Daftar peserta yang sudah dikonfirmasi server.
  const [participants, setParticipants] = useState([]);

  // useOptimistic: versi "bayangan" dari participants yang bisa
  // langsung berisi entri baru sebelum server benar-benar merespons.
  const [optimisticParticipants, addOptimisticParticipant] = useOptimistic(
    participants,
    (state, newParticipant) => [...state, newParticipant]
  );

  function handleOptimisticAdd(tempParticipant) {
    addOptimisticParticipant(tempParticipant);
  }

  function handleConfirmed(realParticipant) {
    // Ganti entri sementara dengan data asli dari server.
    setParticipants((prev) => [...prev, realParticipant]);
  }

  return (
    <div className="app">
      <header>
        <h1>📋 Formulir Pendaftaran Online</h1>
        <p className="subtitle">
          Custom Hooks: useTransition · useFormState · useFormStatus · useOptimistic
        </p>
      </header>

      <RegistrationForm onOptimisticAdd={handleOptimisticAdd} onConfirmed={handleConfirmed} />

      <section className="participants-section">
        <h2>Daftar Peserta ({optimisticParticipants.length})</h2>
        <ParticipantList participants={optimisticParticipants} />
      </section>
    </div>
  );
}
