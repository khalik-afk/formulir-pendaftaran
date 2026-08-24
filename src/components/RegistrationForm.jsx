import { useFormState } from "react-dom";
import { useTransition, useEffect, useRef } from "react";
import SubmitButton from "./SubmitButton";
import { registerAction, initialFormState } from "../registerAction";

/**
 * RegistrationForm
 * Menggabungkan 4 hook sesuai instruksi latihan:
 * - useFormState  -> validasi & hasil dari registerAction
 * - useFormStatus -> lewat komponen <SubmitButton />
 * - useTransition -> menandai proses submit sebagai non-blocking
 * - useOptimistic -> dikelola di App.jsx (lihat prop onOptimisticAdd),
 *                    supaya daftar peserta yang tampil ke user
 *                    langsung ter-update sebelum server merespons.
 */
export default function RegistrationForm({ onOptimisticAdd, onConfirmed }) {
  const [formState, formAction] = useFormState(registerAction, initialFormState);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(formData) {
    const nama = formData.get("nama");
    const email = formData.get("email");

    if (nama && email) {
      // Tampilkan peserta di list SEKETIKA, sebelum server merespons.
      onOptimisticAdd({
        id: `optimistic-${Date.now()}`,
        nama,
        email,
        isOptimistic: true,
      });
    }

    // useTransition membungkus pemanggilan formAction supaya update ini
    // dianggap prioritas rendah - input & UI lain tetap responsif.
    startTransition(async () => {
      await formAction(formData);
    });
  }

  // Setelah formState berubah jadi "success", konfirmasi data asli
  // masuk ke daftar peserta permanen. Ref mencegah konfirmasi dobel.
  const lastConfirmedId = useRef(null);
  useEffect(() => {
    if (
      formState.status === "success" &&
      formState.participant &&
      lastConfirmedId.current !== formState.participant.id
    ) {
      lastConfirmedId.current = formState.participant.id;
      onConfirmed(formState.participant);
    }
  }, [formState, onConfirmed]);

  return (
    <div className="form-card">
      <h2>Formulir Pendaftaran</h2>
      <form action={handleSubmit}>
        <label htmlFor="nama">Nama</label>
        <input id="nama" name="nama" type="text" placeholder="Nama lengkap" required />

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" placeholder="nama@email.com" required />

        <SubmitButton />

        {isPending && <p className="hint">🔄 Memproses pendaftaran...</p>}

        {formState.status === "error" && (
          <p className="msg msg-error">⚠️ {formState.message}</p>
        )}
        {formState.status === "success" && (
          <p className="msg msg-success">✅ {formState.message}</p>
        )}
      </form>
    </div>
  );
}
