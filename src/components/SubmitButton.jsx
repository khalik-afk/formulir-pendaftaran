import { useFormStatus } from "react-dom";

/**
 * SubmitButton
 * Harus jadi child dari <form> yang sama supaya useFormStatus bisa
 * membaca status pending form terdekat.
 */
export default function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" className="btn-submit" disabled={pending}>
      {pending ? "Mendaftarkan..." : "Daftar Sekarang"}
    </button>
  );
}
