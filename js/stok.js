document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(sessionStorage.getItem("sitta_user") || "{}");
  if (!user.email) return window.location.href = "login.html";

  const tbody = document.querySelector("#stokTable tbody");
  const btnAdd = document.getElementById("btnAdd");

  // tampilkan tabel stok dengan gambar
  function renderTable() {
    tbody.innerHTML = dataBahanAjar.map(item => `
      <tr>
        <td><img src="${item.cover}" alt="${item.namaBarang}" class="cover-img"></td>
        <td>${item.kodeLokasi}</td>
        <td>${item.kodeBarang}</td>
        <td>${item.namaBarang}</td>
        <td>${item.jenisBarang}</td>
        <td>${item.edisi}</td>
        <td>${item.stok}</td>
      </tr>
    `).join("");
  }

  renderTable();

  // tombol tambah stok baru
  btnAdd.addEventListener("click", () => {
    const kode = document.getElementById("newKode").value.trim();
    const nama = document.getElementById("newNama").value.trim();
    const stok = parseInt(document.getElementById("newStok").value.trim()) || 0;

    if (!kode || !nama) return alert("Lengkapi data terlebih dahulu.");

    dataBahanAjar.push({
      kodeLokasi: "0TMPXX",
      kodeBarang: kode,
      namaBarang: nama,
      jenisBarang: "BMP",
      edisi: "-",
      stok: stok,
      cover: "img/default_cover.jpg"
    });

    renderTable();
    document.getElementById("newKode").value = "";
    document.getElementById("newNama").value = "";
    document.getElementById("newStok").value = "";
  });
});
