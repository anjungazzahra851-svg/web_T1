document.addEventListener("DOMContentLoaded", () => {
  const btnCari = document.getElementById("btnCari");
  const inputDO = document.getElementById("inputDO");
  const result = document.getElementById("result");

  btnCari.addEventListener("click", searchDO);
  inputDO.addEventListener("keydown", (e) => { if (e.key === "Enter") searchDO(); });

  function searchDO() {
    const kode = inputDO.value.trim();
    if (!kode) return alert("Masukkan nomor DO terlebih dahulu.");

    const found = (typeof dataTracking !== "undefined") ? dataTracking[kode] : null;
    if (!found) {
      alert("Nomor DO tidak ditemukan.");
      result.innerHTML = "";
      return;
    }

    result.innerHTML = `
      <div class="result-card">
        <h3>Detail Pengiriman</h3>
        <dl>
          <dt>Nomor DO</dt><dd>${found.nomorDO}</dd>
          <dt>Nama</dt><dd>${found.nama}</dd>
          <dt>Status</dt><dd>${found.status}</dd>
          <dt>Ekspedisi</dt><dd>${found.ekspedisi}</dd>
          <dt>Tanggal Kirim</dt><dd>${found.tanggalKirim}</dd>
          <dt>Total</dt><dd>${found.total}</dd>
        </dl>

        <h4>Riwayat Perjalanan</h4>
        <ul>
          ${found.perjalanan.map(p => `<li><strong>${p.waktu}</strong><br>${p.keterangan}</li>`).join("")}
        </ul>
      </div>
    `;
  }
});
