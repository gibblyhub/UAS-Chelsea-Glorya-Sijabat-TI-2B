const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const jadwalPlanetarium = [
    { hari: "Senin", jam: "10.00 WIB" },
    { hari: "Rabu", jam: "13.00 WIB" },
    { hari: "Jumat", jam: "14.00 WIB" },
    { hari: "Sabtu", jam: "15.00 WIB" },
    { hari: "Minggu", jam: "09.00 WIB & 15.00 WIB" } // Tambahan kecil dari backend
];

app.get('/api/jadwal', (req, res) => {
    res.json(jadwalPlanetarium);
});

app.post('/api/pesan-tiket', (req, res) => {
    const dataTiket = req.body;
    
    console.log("=== PESANAN TIKET BARU MASUK ===");
    console.log(`Nama Pemesan : ${dataTiket.nama}`);
    console.log(`Email        : ${dataTiket.email}`);
    console.log(`Hari         : ${dataTiket.hari}`);
    console.log(`Jumlah Tiket : ${dataTiket.jumlah}`);
    console.log("================================");

    res.json({ message: `Terima kasih ${dataTiket.nama}, ${dataTiket.jumlah} tiket untuk hari ${dataTiket.hari} berhasil dipesan!` });
});

app.listen(port, () => {
    console.log(`Server Planetarium berjalan di http://localhost:${port}`);
    console.log(`Tekan Ctrl + C untuk mematikan server.`);
});