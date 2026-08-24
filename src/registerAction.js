// registerAction.js
//
// Fungsi ini dipanggil oleh useFormState setiap kali form di-submit.
// Menerima (prevState, formData) dan mengembalikan state baru
// yang berisi pesan error atau data peserta yang berhasil didaftarkan.

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function registerAction(prevState, formData) {
  const nama = (formData.get("nama") || "").trim();
  const email = (formData.get("email") || "").trim();

  // Simulasi latency server.
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (!nama || nama.length < 3) {
    return {
      status: "error",
      message: "Nama minimal 3 karakter.",
      participant: null,
    };
  }

  if (!isValidEmail(email)) {
    return {
      status: "error",
      message: "Format email tidak valid.",
      participant: null,
    };
  }

  const participant = {
    id: crypto.randomUUID(),
    nama,
    email,
    registeredAt: Date.now(),
  };

  return {
    status: "success",
    message: `Pendaftaran berhasil! Selamat datang, ${nama}.`,
    participant,
  };
}

export const initialFormState = {
  status: "idle",
  message: null,
  participant: null,
};
