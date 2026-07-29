// 1. Ambil elemen dari HTML
const formulir = document.getElementById("formData1") || document.getElementById("formDataI") || document.querySelector("form");
const nama = document.getElementById("namainput");
const nominal = document.getElementById("nominal");
const hasil = document.getElementById("hasilData");
const totalPengeluaran = document.getElementById("totalPengeluaran");

// 2. Ambil data dari LocalStorage (jika ada) atau buat array kosong
let daftarPengeluaran = JSON.parse(localStorage.getItem("dataPengeluaran")) || [];

// 3. Buat elemen alert error
const alertError = document.createElement("div");
alertError.className = "alert alert-danger mb-3";
alertError.innerHTML = "<strong>Gagal!</strong> Harap isi Nama Dan Nominal Pengeluaran!!!";
alertError.style.display = "none";

// Taruh alert di paling atas di dalam form
if (formulir && formulir.children.length > 0) {
  formulir.children[0].before(alertError);
}

// Array status alert
const statusAlert = [];

// 4. Fungsi untuk merender seluruh data ke layar menggunakan looping FOR konvensional
function renderData() {
  hasil.innerHTML = "";
  let totalNominal = 0;

  // Looping FOR konvensional berdasarkan index
  for (let i = 0; i < daftarPengeluaran.length; i++) {
    const item = daftarPengeluaran[i];
    
    totalNominal += item.nominal;

    // Tambahkan tombol Hapus (onclick="hapusSatuData(${i})") pada tiap card
    const dataBaru = `
      <div class="card mb-3 border-0 shadow-sm bg-light">
        <div class="card-body d-flex justify-content-between align-items-center">
          <div>
            <h6 class="card-subtitle text-muted mb-1" style="font-size: 0.8rem;">Nama Pengeluaran</h6>
            <h5 class="card-title mb-0 fw-bold text-capitalize">${item.nama}</h5>
          </div>
          <div class="text-end d-flex align-items-center gap-2">
            <span class="badge bg-danger fs-6">
              Rp ${item.nominal.toLocaleString("id-ID")}
            </span>
            <!-- Tombol Hapus per Item -->
            <button onclick="hapusSatuData(${i})" class="btn btn-sm btn-outline-danger ms-2" title="Hapus Data">
              &times;
            </button>
          </div>
        </div>
      </div>
    `;

    hasil.innerHTML += dataBaru;
  }

  // Update Total Pengeluaran
  if (totalPengeluaran) {
    totalPengeluaran.innerText = `Rp ${totalNominal.toLocaleString("id-ID")}`;
  }
}

// 5. Fungsi untuk Menghapus Satu Data berdasarkan Index
function hapusSatuData(index) {
  // Hapus 1 elemen dari array berdasarkan index
  daftarPengeluaran.splice(index, 1);

  // Simpan array terbaru ke LocalStorage
  localStorage.setItem("dataPengeluaran", JSON.stringify(daftarPengeluaran));

  // Render ulang tampilan
  renderData();
}

// 6. Fungsi untuk Menghapus SEMUA Data sekaligus (Opsional jika butuh tombol Reset)
function hapusSemuaData() {
  if (confirm("Apakah Anda yakin ingin menghapus semua data pengeluaran?")) {
    daftarPengeluaran = []; // Kosongkan array
    localStorage.removeItem("dataPengeluaran"); // Hapus dari LocalStorage
    renderData(); // Render ulang tampilan
  }
}

// 7. Event Listener Submit Form
if (formulir) {
  formulir.addEventListener("submit", function (event) {
    event.preventDefault();

    // Pengkondisian IF ... ELSE
    if (nama.value.trim() === "" || nominal.value.trim() === "") {
      // JIKA KOSONG: gunakan unshift
      statusAlert.unshift("block");
      alertError.style.display = statusAlert[0];
    } else {
      // JIKA TERISI: gunakan unshift
      statusAlert.unshift("none");
      alertError.style.display = statusAlert[0];

      const nominalAngka = Number(nominal.value);

      // Buat object data baru
      const pengeluaranBaru = {
        nama: nama.value.trim(),
        nominal: nominalAngka
      };

      // Tambahkan ke array menggunakan unshift
      daftarPengeluaran.unshift(pengeluaranBaru);

      // Simpan ke LocalStorage
      localStorage.setItem("dataPengeluaran", JSON.stringify(daftarPengeluaran));

      // Render ulang tampilan & reset form
      renderData();
      formulir.reset();
    }
  });
}

// 8. Jalankan renderData saat halaman dimuat/refresh
renderData();