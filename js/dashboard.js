document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(sessionStorage.getItem("sitta_user") || "{}");
  if (!user.email) return window.location.href = "Login.html";

  const greetingEl = document.getElementById("greeting");
  const welcomeTitle = document.getElementById("welcomeTitle");
  const hour = new Date().getHours();
  let greet = hour < 11 ? "Selamat Pagi" : hour < 15 ? "Selamat Siang" : "Selamat Sore";

  greetingEl.textContent = `${greet}, ${user.nama} (${user.role})`;
  if (welcomeTitle) welcomeTitle.textContent = `${greet}, ${user.nama} dari ${user.lokasi}!`;

  if (typeof dataBahanAjar !== "undefined") {
    document.getElementById("countItems").textContent = dataBahanAjar.length;
    document.getElementById("totalStock").textContent = dataBahanAjar.reduce((s, i) => s + (i.stok || 0), 0);

    // preview table
    const tbody = document.querySelector("#previewTable tbody");
    tbody.innerHTML = dataBahanAjar.slice(0,5).map(i =>
      `<tr>
        <td>${i.kodeBarang}</td>
        <td>${i.namaBarang}</td>
        <td>${i.edisi}</td>
        <td>${i.stok}</td>
      </tr>`
    ).join("");
  }

  document.getElementById("btnLogout").addEventListener("click", () => {
    sessionStorage.removeItem("sitta_user");
    window.location.href = "Login.html";
  });
});
