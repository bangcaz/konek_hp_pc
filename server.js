const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Static files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname)));

// Koneksi MySQL
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "a",
    database: "db_karyawan"
});

db.connect(err => {
    if (err) {
        console.log("Gagal konek ke MySQL:", err);
        return;
    }
    console.log("MySQL terkoneksi...");
});


// ======================================================================
// LOGIN USER  (tabel: tuser, field: login, password)
// ======================================================================

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;

    const sql = "SELECT * FROM tuser WHERE login = ? AND password = ?";
    db.query(sql, [username, password], (err, rows) => {
        if (err) {
            return res.send({ success: false, message: "Error database" });
        }

        if (rows.length > 0) {
            return res.send({ success: true });
        }

        res.send({ success: false, message: "User / Password salah" });
    });
});


// ======================================================================
// INSERT KARYAWAN (tabel: karyawan)
// ======================================================================

app.post('/api/karyawan', (req, res) => {
    const { nama, alamat, telepon } = req.body;

    if (!nama || !alamat || !telepon) {
        return res.status(400).send({
            status: "error",
            message: "Semua field harus diisi."
        });
    }

    const sql = "INSERT INTO karyawan (nama, alamat, telepon) VALUES (?, ?, ?)";

    db.query(sql, [nama, alamat, telepon], (err, result) => {
        if (err) {
            return res.status(500).send({
                status: "error",
                message: "Gagal menyimpan data",
                error: err
            });
        }

        res.send({
            status: "ok",
            message: "Data berhasil disimpan",
            id: result.insertId
        });
    });
});


// ======================================================================
// GET + SEARCH KARYAWAN (LIKE '%cari%')
// ======================================================================

app.get('/api/karyawan', (req, res) => {
    let q = req.query.q || "";
    q = "%" + q + "%";

    const sql = "SELECT * FROM karyawan WHERE nama LIKE ? ORDER BY id DESC";

    db.query(sql, [q], (err, rows) => {
        if (err) {
            return res.status(500).send({
                status: "error",
                message: "Gagal mengambil data",
                error: err
            });
        }

        res.send({
            status: "ok",
            data: rows
        });
    });
});


// ======================================================================
// JALANKAN SERVER
// ======================================================================

/* app.listen(3000, () => {
    console.log("Server berjalan di http://localhost:3000");
}); */

app.listen(3000, '0.0.0.0', () => {
    console.log("Server siap...");
});

