function jawab(pilihan) {
  const hasil = document.getElementById("linkContainer");
  if (pilihan === "mau") {
    hasil.textContent = "Oke, sah ya. Screenshot ini terus kirim ke aku.";
  } else {
    hasil.textContent = "Boleh banget, nggak buru-buru. Chat aku pas kamu senggang ya.";
  }
}
