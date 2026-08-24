# Formulir Pendaftaran Online

Latihan React 18/19 Hooks Project dari materi React Hooks bagian 3.

## Fitur

- Form pendaftaran dengan input Nama dan Email
- `useTransition` — menandai proses submit sebagai non-blocking, UI tetap responsif
- `useFormState` — memvalidasi input di `registerAction.js` dan mengembalikan pesan error/sukses
- `useFormStatus` — menampilkan status "Mendaftarkan..." di tombol submit (lewat `SubmitButton.jsx`)
- `useOptimistic` — peserta baru langsung muncul di daftar (dengan status "Menyimpan...") sebelum server benar-benar mengonfirmasi

## Struktur

```
src/
  registerAction.js         # "server action" simulasi: validasi + delay
  components/
    RegistrationForm.jsx     # form + useFormState + useTransition
    SubmitButton.jsx          # tombol submit, pakai useFormStatus
    ParticipantList.jsx        # render daftar peserta
  App.jsx                       # state peserta asli + useOptimistic
  index.css
  main.jsx
```

## Cara menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

## Cara test

1. Isi nama < 3 karakter atau email tidak valid → submit → muncul pesan error merah.
2. Isi nama & email valid → submit → peserta langsung muncul di daftar dengan
   badge "Menyimpan..." (opacity redup, border putus-putus) — ini bukti `useOptimistic`.
3. Setelah ~1 detik (simulasi delay server), badge berubah jadi "✓ Terdaftar"
   dan tampilan solid kembali.
4. Selama proses submit, tombol berubah jadi "Mendaftarkan..." dan disabled — bukti `useFormStatus`.
5. Coba submit lagi sambil yang sebelumnya masih pending — UI tetap responsif, tidak nge-freeze (bukti `useTransition`).
