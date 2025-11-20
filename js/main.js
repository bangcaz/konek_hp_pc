// ================================
// FOKUS AWAL
// ================================
window.onload = function () {
    const firstInput = document.querySelector("#formKaryawan input[type=text]");
    if (firstInput) firstInput.focus();
};

// ================================
// NAVIGASI INPUT OTOMATIS (ENTER)
// ================================
const form = document.getElementById("formKaryawan");
const inputElements = form.querySelectorAll('input[type="text"]');

inputElements.forEach((el, index) => {
    el.addEventListener("keydown", function(e) {

        if (e.key === "Enter") {
            e.preventDefault();
            const nextEl = inputElements[index + 1];

            if (nextEl) nextEl.focus();
            else document.getElementById("btnSimpan").focus();
        }

        if (e.key === "Escape") {
            alert("Aplikasi ditutup (simulasi ESC)");
        }
    });
});

// ================================
// TOMBOL SIMPAN
// ================================
document.getElementById("btnSimpan").addEventListener("click", () => {
    const nama = document.getElementById("nama").value.trim();
    const alamat = document.getElementById("alamat").value.trim();
    const telepon = document.getElementById("telepon").value.trim();

    if (!nama || !alamat || !telepon) {
        alert("Semua field harus diisi!");
        return;
    }
/* 
    fetch("http://localhost:3000/api/karyawan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nama, alamat, telepon })
    }) */

    fetch("http://192.168.100.85:3000/api/karyawan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nama, alamat, telepon })
    })
    .then(res => res.json())
    .then(result => {
        if (result.status === "ok") {
            alert("Data berhasil disimpan !");
            form.reset();
            inputElements[0].focus();
        } else {
            alert("Gagal menyimpan data!");
        }
    })
    .catch(err => {
        alert("Terjadi error: " + err);
    });
});

// ================================
// TOMBOL BATAL
// ================================
document.getElementById("btnBatal").addEventListener("click", () => {
    form.reset();
    inputElements[0].focus();
});
