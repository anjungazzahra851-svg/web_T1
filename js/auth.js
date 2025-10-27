document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const modalForgot = document.getElementById("modalForgot");
  const modalRegister = document.getElementById("modalRegister");

  // safety: jika elemen modal tidak ditemukan, buat fallback ringan
  const btnForgot = document.getElementById("btnForgot");
  const btnRegister = document.getElementById("btnRegister");
  const sendForgot = document.getElementById("sendForgot");
  const btnDoRegister = document.getElementById("btnDoRegister");

  function openModal(m) { if (!m) return; m.style.display = "flex"; m.setAttribute("aria-hidden", "false"); }
  function closeModal(m) { if (!m) return; m.style.display = "none"; m.setAttribute("aria-hidden", "true"); }

  if (btnForgot) btnForgot.addEventListener("click", () => openModal(modalForgot));
  if (btnRegister) btnRegister.addEventListener("click", () => openModal(modalRegister));
  document.querySelectorAll("[data-close]").forEach(btn => btn.addEventListener("click", (e) => closeModal(e.target.closest(".modal"))));

  if (sendForgot) {
    sendForgot.addEventListener("click", () => {
      const email = document.getElementById("forgotEmail").value.trim();
      if (!email) return alert("Masukkan email terlebih dahulu.");
      alert(`Instruksi reset password dikirim ke ${email} (simulasi).`);
      closeModal(modalForgot);
    });
  }

  if (btnDoRegister) {
    btnDoRegister.addEventListener("click", () => {
      const e = document.getElementById("regEmail").value.trim();
      const p = document.getElementById("regPass").value.trim();
      if (!e || !p) return alert("Email dan password harus diisi.");
      alert("Pendaftaran akun baru disimulasikan di sistem ini.");
      closeModal(modalRegister);
    });
  }

  if (!loginForm) return;
  loginForm.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const em = document.getElementById("email").value.trim();
    const pw = document.getElementById("password").value.trim();

    const found = (typeof dataPengguna !== "undefined") ? dataPengguna.find(u => u.email.toLowerCase() === em.toLowerCase() && u.password === pw) : null;
    if (!found) return alert("Email atau password yang Anda masukkan salah.");

    sessionStorage.setItem("sitta_user", JSON.stringify(found));
    window.location.href = "dashboard.html";
  });
});
