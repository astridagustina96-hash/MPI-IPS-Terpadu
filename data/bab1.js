window.MPI_BAB_LIST.push({
    fileName: "bab1.js",
    babNumber: "BAB 1",
    domain: "GEOGRAFI",
    babTitle: "Ruang & Konektivitas Wilayah",
    color: "#0284c7",
    subBabs: [
        {
            code: "Sub-Bab 1.1",
            subTitle: "Letak Geografis & Iklim Muson",
            materiTitle: "Pengaruh Posisi Silang Indonesia terhadap Aktivitas Penduduk",
            litHeading: "Wacana: Di Persimpangan Dua Benua dan Dua Samudra",
            litBody: "Secara geografis, kepulauan Indonesia diapit oleh Benua Asia dan Benua Australia, serta Samudra Hindia dan Samudra Pasifik. Posisi strategis ini menjadikan Indonesia jalur lalu lintas perdagangan dunia.\n\nSelain itu, pergerakan Angin Muson Barat membawa uap air dari Samudra Hindia sehingga terjadi musim hujan, sedangkan Angin Muson Timur bersifat kering memicu musim kemarau.",
            youtubeUrl: "",
            defaultSvg: `<svg viewBox="0 0 360 190" style="width:100%; display:block; background:#0c4a6e;"><rect x="15" y="15" width="90" height="50" rx="10" fill="#10b981"/><text x="60" y="45" fill="white" font-size="11" font-weight="bold" text-anchor="middle">BENUA ASIA</text><rect x="245" y="125" width="100" height="50" rx="10" fill="#f59e0b"/><text x="295" y="155" fill="white" font-size="10" font-weight="bold" text-anchor="middle">BENUA AUSTRALIA</text><path d="M110,95 Q175,70 245,105 L235,120 Q175,90 115,110 Z" fill="#34d399"/><text x="178" y="102" fill="#064e3b" font-size="11" font-weight="bold" text-anchor="middle">INDONESIA</text></svg>`,
            mediaCaption: "Ilustrasi posisi silang Indonesia di antara dua benua dan dua samudra.",
            threadPairs: [
                { id: "t1", emoji: "🌧️", imgLabel: "Angin Muson Barat", text: "Bertiup Oktober–April dari Asia membawa curah hujan tinggi." },
                { id: "t2", emoji: "☀️", imgLabel: "Angin Muson Timur", text: "Bertiup April–Oktober dari Australia memicu musim kemarau." },
                { id: "t3", emoji: "🌋", imgLabel: "Cincin Api Pasifik", text: "Menjadikan tanah subur namun rawan erupsi dan gempa tektonik." }
            ],
            dragItems: [
                { id: "d1", emoji: "🚢", label: "Poros Maritim", targetDesc: "Posisi silang di antara dua samudra menjadikan perairan Nusantara jalur transit kapal niaga dunia." },
                { id: "d2", emoji: "🌾", label: "Pertanian Padi", targetDesc: "Sektor yang sangat bergantung pada ketepatan prediksi awal musim hujan dari angin muson." }
            ],
            reflectionQ: "Jika terjadi kemarau panjang (El Nino), langkah adaptasi apa yang harus dilakukan petani di daerahmu?"
        },
        {
            code: "Sub-Bab 1.2",
            subTitle: "Interaksi Antarruang",
            materiTitle: "Konektivitas Wilayah Desa dan Kota",
            litHeading: "Wacana: Mengapa Wilayah Saling Bergantung?",
            litBody: "Perbedaan potensi sumber daya antara pedesaan (penghasil pangan) dan perkotaan (pusat industri dan jasa) melahirkan arus pergerakan barang, manusia, dan informasi.",
            youtubeUrl: "",
            defaultSvg: `<svg viewBox="0 0 360 190" style="width:100%; display:block; background:#1e293b;"><circle cx="80" cy="95" r="42" fill="#059669"/><text x="80" y="99" fill="white" font-size="12" font-weight="bold" text-anchor="middle">DESA</text><circle cx="280" cy="95" r="42" fill="#0284c7"/><text x="280" y="99" fill="white" font-size="12" font-weight="bold" text-anchor="middle">KOTA</text><line x1="125" y1="85" x2="235" y2="85" stroke="#fbbf24" stroke-width="4"/><line x1="235" y1="105" x2="125" y2="105" stroke="#38bdf8" stroke-width="4"/></svg>`,
            mediaCaption: "Skema interaksi timbal balik antara wilayah pedesaan dan perkotaan.",
            threadPairs: [
                { id: "t1", emoji: "🥬", imgLabel: "Saling Melengkapi", text: "Desa mengirim sayuran ke kota, kota mengirim alat pertanian ke desa." },
                { id: "t2", emoji: "🛣️", imgLabel: "Kemudahan Transfer", text: "Pembangunan jalan tol memangkas biaya dan waktu distribusi barang." }
            ],
            dragItems: [
                { id: "d1", emoji: "🏙️", label: "Urbanisasi", targetDesc: "Perpindahan penduduk dari desa ke kota untuk mencari lapangan kerja di sektor industri." },
                { id: "d2", emoji: "📡", label: "Konektivitas Digital", targetDesc: "Memungkinkan petani desa memantau harga komoditas di pasar kota secara real-time." }
            ],
            reflectionQ: "Apa dampak negatif bagi desa jika terlalu banyak tenaga kerja usia produktif pindah ke kota?"
        }
    ]
});