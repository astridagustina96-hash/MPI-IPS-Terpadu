document.addEventListener("DOMContentLoaded", async function() {
    const ADMIN_PIN = "1234";
    const STORAGE_KEY = "mpi_ips_modular_v3";

    // =========================================================
    // KONFIGURASI SUPABASE (ISI DENGAN KUNCI PROJECT ANDA)
    // =========================================================
    const SUPABASE_URL = "TEMPEL_PROJECT_URL_SUPABASE_ANDA_DI_SINI";
    const SUPABASE_ANON_KEY = "TEMPEL_ANON_PUBLIC_KEY_SUPABASE_ANDA_DI_SINI";

    const supabaseClient = (SUPABASE_URL.startsWith("http") && window.supabase)
        ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
        : null;

    const defaultFruitThemes = [
        { babIcon: "🍍", bgSoft: "#e0f2fe", subIcons: ["🥭", "🥥", "🍌", "🌴"] },
        { babIcon: "🍊", bgSoft: "#fef3c7", subIcons: ["🍋", "🍎", "🍒", "🌰"] },
        { babIcon: "🍉", bgSoft: "#d1fae5", subIcons: ["🥑", "🥝", "🍈", "🍐"] },
        { babIcon: "🍇", bgSoft: "#ede9fe", subIcons: ["🍓", "🫐", "🍑", "🌸"] }
    ];

    const fallbackData = [
        {
            babNumber: "BAB 1",
            domain: "Geografi & Konektivitas",
            babTitle: "Kondisi Geografis dan Pelestarian Sumber Daya Alam",
            color: "#0284c7",
            icon: "🍍",
            subBabs: [
                {
                    code: "Sub-Bab 1.1",
                    subTitle: "Letak Geografis & Iklim Muson",
                    materiTitle: "Pengaruh Posisi Silang Indonesia terhadap Iklim dan Pelayaran",
                    litHeading: "Keuntungan Posisi Silang & Angin Muson",
                    litBody: "Indonesia terletak di antara Benua Asia dan Australia serta Samudra Hindia dan Pasifik. Posisi silang ini menjadikan Indonesia jalur perdagangan dunia sekaligus memengaruhi pola angin muson barat (musim hujan) dan angin muson timur (musim kemarau).",
                    youtubeUrl: "",
                    defaultSvg: `<svg viewBox="0 0 360 190" style="width:100%; display:block; background:#0f172a;"><circle cx="180" cy="95" r="55" fill="#0284c7" opacity="0.3"/><text x="180" y="92" fill="#38bdf8" font-size="15" font-weight="bold" text-anchor="middle">POSISI SILANG INDONESIA</text><text x="180" y="114" fill="#e2e8f0" font-size="11" text-anchor="middle">Asia – Australia | Hindia – Pasifik</text></svg>`,
                    mediaCaption: "Ilustrasi posisi silang wilayah kepulauan Indonesia.",
                    threadPairs: [
                        { id: "t1", emoji: "🌧️", imgUrl: "", imgLabel: "Angin Muson Barat", text: "Bertiup Oktober–April dari Asia membawa uap air (musim hujan)." },
                        { id: "t2", emoji: "☀️", imgUrl: "", imgLabel: "Angin Muson Timur", text: "Bertiup April–Oktober dari Australia yang kering (musim kemarau)." },
                        { id: "t3", emoji: "🚢", imgUrl: "", imgLabel: "Posisi Silang", text: "Menjadikan perairan Indonesia jalur transit pelayaran internasional." }
                    ],
                    dragItems: [
                        { id: "d1", emoji: "🌾", imgUrl: "", label: "Pertanian Padi", targetDesc: "Cocok ditanam pada awal musim hujan saat pasokan air melimpah." },
                        { id: "d2", emoji: "⚓", imgUrl: "", label: "Pelabuhan Hub", targetDesc: "Dikembangkan di Selat Malaka untuk melayani kapal dagang dunia." },
                        { id: "d3", emoji: "☀️", imgUrl: "", label: "Tambak Garam", targetDesc: "Optimal diproduksi nelayan pesisir saat puncak musim kemarau." }
                    ],
                    reflectionQ: "Bagaimana perubahan pola musim hujan dan kemarau berdampak pada petani di daerah tempat tinggalmu?"
                }
            ]
        },
        {
            babNumber: "BAB 2",
            domain: "Sejarah & Kemajemukan",
            babTitle: "Kemajemukan Masyarakat Indonesia & Jalur Rempah",
            color: "#d97706",
            icon: "🍊",
            subBabs: [
                {
                    code: "Sub-Bab 2.1",
                    subTitle: "Jalur Rempah Nusantara",
                    materiTitle: "Nusantara sebagai Poros Perdagangan Rempah Dunia",
                    litHeading: "Emas Hijau yang Menghubungkan Dunia",
                    litBody: "Cengkih, pala, dan lada dari kepulauan Nusantara menarik pedagang dari Tiongkok, India, Arab, hingga Eropa. Interaksi di pelabuhan dagang melahirkan akulturasi budaya dan bahasa yang memperkaya identitas bangsa.",
                    youtubeUrl: "",
                    defaultSvg: `<svg viewBox="0 0 360 190" style="width:100%; display:block; background:#451a03;"><text x="180" y="92" fill="#fbbf24" font-size="15" font-weight="bold" text-anchor="middle">JALUR REMPAH NUSANTARA</text><text x="180" y="114" fill="#fde68a" font-size="11" text-anchor="middle">Maluku • Sumatra • Jawa • Dunia</text></svg>`,
                    mediaCaption: "Jaringan pelayaran rempah kepulauan Nusantara.",
                    threadPairs: [
                        { id: "t1", emoji: "🌿", imgUrl: "", imgLabel: "Cengkih & Pala", text: "Komoditas rempah endemik dari Kepulauan Maluku." },
                        { id: "t2", emoji: "🕌", imgUrl: "", imgLabel: "Akulturasi Budaya", text: "Perpaduan budaya lokal dan pendatang di kota pelabuhan." },
                        { id: "t3", emoji: "⛵", imgUrl: "", imgLabel: "Perahu Pinisi", text: "Teknologi maritim kebanggaan pelaut Nusantara." }
                    ],
                    dragItems: [
                        { id: "d1", emoji: "🤝", imgUrl: "", label: "Toleransi", targetDesc: "Sikap saling menghormati keragaman suku dan agama hasil interaksi sejarah." },
                        { id: "d2", emoji: "🏛️", imgUrl: "", label: "Cagar Budaya", targetDesc: "Pelestarian bangunan pelabuhan kuno sebagai wisata edukasi sejarah." }
                    ],
                    reflectionQ: "Mengapa perdagangan rempah di masa lalu mampu menciptakan masyarakat Indonesia yang majemuk?"
                }
            ]
        },
        {
            babNumber: "BAB 3",
            domain: "Ekonomi & Kesejahteraan",
            babTitle: "Pemanfaatan Sumber Daya & Ekonomi Digital",
            color: "#059669",
            icon: "🍉",
            subBabs: [
                {
                    code: "Sub-Bab 3.1",
                    subTitle: "Hilirisasi & UMKM Digital",
                    materiTitle: "Meningkatkan Nilai Tambah Komoditas Lokal",
                    litHeading: "Dari Bahan Mentah Menjadi Produk Unggulan",
                    litBody: "Pengolahan bahan mentah menjadi barang jadi (hilirisasi) dan pemasaran melalui lokapasar digital membantu pelaku UMKM menjangkau konsumen nasional maupun global dengan nilai jual lebih tinggi.",
                    youtubeUrl: "",
                    defaultSvg: `<svg viewBox="0 0 360 190" style="width:100%; display:block; background:#064e3b;"><text x="180" y="92" fill="#34d399" font-size="15" font-weight="bold" text-anchor="middle">EKONOMI KREATIF &amp; DIGITAL</text><text x="180" y="114" fill="#a7f3d0" font-size="11" text-anchor="middle">Nilai Tambah • Inovasi • Akses Pasar</text></svg>`,
                    mediaCaption: "Transformasi ekonomi lokal menuju pasar digital.",
                    threadPairs: [
                        { id: "t1", emoji: "🏭", imgUrl: "", imgLabel: "Hilirisasi", text: "Mengolah bahan mentah menjadi produk bernilai jual tinggi." },
                        { id: "t2", emoji: "📱", imgUrl: "", imgLabel: "Lokapasar Digital", text: "Memperluas jangkauan pemasaran UMKM tanpa batas wilayah." }
                    ],
                    dragItems: [
                        { id: "d1", emoji: "📦", imgUrl: "", label: "Kemasan Modern", targetDesc: "Meningkatkan daya tarik produk pangan lokal di pasar modern." },
                        { id: "d2", emoji: "💳", imgUrl: "", label: "Pembayaran QRIS", targetDesc: "Memudahkan transaksi non-tunai bagi pedagang kecil." }
                    ],
                    reflectionQ: "Produk lokal apa di daerahmu yang berpotensi dikembangkan melalui pemasaran digital?"
                }
            ]
        },
        {
            babNumber: "BAB 4",
            domain: "Sosiologi & Perubahan Sosial",
            babTitle: "Dinamika Perubahan Sosial & Kearifan Lokal",
            color: "#7c3aed",
            icon: "🍇",
            subBabs: [
                {
                    code: "Sub-Bab 4.1",
                    subTitle: "Kearifan Lokal di Era Global",
                    materiTitle: "Menjaga Nilai Gotong Royong di Tengah Modernisasi",
                    litHeading: "Filter Budaya di Era Arus Informasi Global",
                    litBody: "Globalisasi mempercepat pertukaran budaya dan teknologi. Nilai kearifan lokal seperti musyawarah, gotong royong, dan pelestarian alam berfungsi sebagai penyaring agar modernisasi tetap selaras dengan jati diri bangsa.",
                    youtubeUrl: "",
                    defaultSvg: `<svg viewBox="0 0 360 190" style="width:100%; display:block; background:#2e1065;"><text x="180" y="92" fill="#c4b5fd" font-size="15" font-weight="bold" text-anchor="middle">KEARIFAN LOKAL &amp; GLOBALISASI</text><text x="180" y="114" fill="#ddd6fe" font-size="11" text-anchor="middle">Adaptif Teknologi • Berakar pada Budaya</text></svg>`,
                    mediaCaption: "Harmoni nilai lokal dan kemajuan teknologi.",
                    threadPairs: [
                        { id: "t1", emoji: "🤲", imgUrl: "", imgLabel: "Gotong Royong", text: "Modal sosial masyarakat dalam menyelesaikan masalah bersama." },
                        { id: "t2", emoji: "🌐", imgUrl: "", imgLabel: "Globalisasi", text: "Keterhubungan masyarakat dunia melalui teknologi komunikasi." }
                    ],
                    dragItems: [
                        { id: "d1", emoji: "🌱", imgUrl: "", label: "Subak / Adat Alam", targetDesc: "Sistem pembagian air tradisional yang menjaga kelestarian lingkungan." },
                        { id: "d2", emoji: "🛡️", imgUrl: "", label: "Literasi Digital", targetDesc: "Kemampuan menyaring informasi hoaks di media sosial." }
                    ],
                    reflectionQ: "Sebutkan satu tradisi gotong royong di lingkunganmu yang masih bertahan hingga sekarang!"
                }
            ]
        }
    ];

    const baseData = (window.MPI_BAB_LIST && window.MPI_BAB_LIST.length > 0)
        ? window.MPI_BAB_LIST
        : fallbackData;

    let savedLocal = null;
    try {
        savedLocal = JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch (e) {}

    let curriculumData = (Array.isArray(savedLocal) && savedLocal.length > 0)
        ? savedLocal
        : JSON.parse(JSON.stringify(baseData));

    let currentBabIdx = 0;
    let currentSubIdx = 0;
    let score = 0;
    let isAdminLoggedIn = false;

    let selectedLeftThread = null;
    let matchedThreadIds = new Set();
    let currentThreadPairs = [];
    let selectedDragId = null;
    let matchedDragIds = new Set();
    let currentDragItems = [];
    let savedNotes = {};
    let scoredNotesSet = new Set();
    let completedQuizzesSet = new Set();

    // =========================================================
    // KOMPRESI OTOMATIS GAMBAR UPLOAD (RINGAN & SIAP SIMPAN CLOUD)
    // =========================================================
    function compressImageToDataURL(file, maxSize = 240) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = function(event) {
                const img = new Image();
                img.onload = function() {
                    const canvas = document.createElement('canvas');
                    let w = img.width;
                    let h = img.height;
                    if (w > h) {
                        if (w > maxSize) { h = Math.round((h * maxSize) / w); w = maxSize; }
                    } else {
                        if (h > maxSize) { w = Math.round((w * maxSize) / h); h = maxSize; }
                    }
                    canvas.width = w;
                    canvas.height = h;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, w, h);
                    resolve(canvas.toDataURL('image/webp', 0.82));
                };
                img.onerror = reject;
                img.src = event.target.result;
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    async function loadFromSupabase() {
        if (!supabaseClient) return;
        try {
            const { data, error } = await supabaseClient
                .from('mpi_curriculum')
                .select('data')
                .eq('id', 'main_ips_data')
                .single();

            if (!error && data && Array.isArray(data.data) && data.data.length > 0) {
                curriculumData = data.data;
                localStorage.setItem(STORAGE_KEY, JSON.stringify(curriculumData));
                renderLandingRoadmap();
            } else if (curriculumData.length > 0) {
                await saveToSupabase(curriculumData);
            }
        } catch (err) {
            console.warn("Mode lokal aktif:", err);
        }
    }

    async function saveToSupabase(dataToSave) {
        if (!supabaseClient) return false;
        const { error } = await supabaseClient
            .from('mpi_curriculum')
            .upsert({ id: 'main_ips_data', data: dataToSave, updated_at: new Date().toISOString() });
        return !error;
    }

    function getBabIcon(bab, idx) {
        return bab.icon || (defaultFruitThemes[idx] ? defaultFruitThemes[idx].babIcon : "🍏");
    }

    function getSubIcon(babIdx, sub, subIdx) {
        if (sub.icon) return sub.icon;
        const theme = defaultFruitThemes[babIdx];
        return theme ? theme.subIcons[subIdx % theme.subIcons.length] : "🍒";
    }

    function formatYouTubeEmbed(url) {
        if (!url) return "";
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : url;
    }

    function formatGoogleFormEmbed(url) {
        if (!url) return "";
        if (url.includes("embedded=true")) return url;
        return url.includes("?") ? `${url}&embedded=true` : `${url}?embedded=true`;
    }

    function addScore(pts) {
        score += pts;
        document.getElementById('score-val').innerText = score;
    }

    // =========================================================
    // MESIN SUARA EFEK & POP-UP REAKSI
    // =========================================================
    let reactionTimer = null;

    function playReactionSound(isCorrect) {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            const ctx = new AudioCtx();
            const now = ctx.currentTime;

            if (isCorrect) {
                const notes = [523.25, 659.25, 783.99, 1046.50];
                notes.forEach((freq, idx) => {
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.type = 'triangle';
                    osc.frequency.setValueAtTime(freq, now + idx * 0.09);
                    gain.gain.setValueAtTime(0.18, now + idx * 0.09);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.25);
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(now + idx * 0.09);
                    osc.stop(now + idx * 0.09 + 0.25);
                });
            } else {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(320, now);
                osc.frequency.linearRampToValueAtTime(190, now + 0.35);
                gain.gain.setValueAtTime(0.2, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now);
                osc.stop(now + 0.38);
            }
        } catch (e) {}
    }

    function showReactionPopup(isCorrect, customDesc, customBadge) {
        const overlay = document.getElementById('reaction-popup');
        if (!overlay) return;

        const card = document.getElementById('reaction-card');
        const emojiEl = document.getElementById('reaction-emoji');
        const titleEl = document.getElementById('reaction-title');
        const descEl = document.getElementById('reaction-desc');
        const badgeEl = document.getElementById('reaction-badge');

        const winEmojis = ["🎉", "🥳", "🌟", "🏆", "🍍"];
        const retryEmojis = ["🤔", "🧐", "💡", "🍊"];

        card.className = 'reaction-box ' + (isCorrect ? 'is-correct' : 'is-wrong');

        if (isCorrect) {
            emojiEl.innerText = winEmojis[Math.floor(Math.random() * winEmojis.length)];
            titleEl.innerText = "Hebat! Jawaban Benar";
            descEl.innerText = customDesc || "Koneksi konsep IPS yang kamu pilih sangat tepat!";
            badgeEl.innerText = customBadge || "+10 Poin ⭐";
        } else {
            emojiEl.innerText = retryEmojis[Math.floor(Math.random() * retryEmojis.length)];
            titleEl.innerText = "Ups, Belum Tepat!";
            descEl.innerText = customDesc || "Coba periksa kembali jawabanmu dan coba lagi.";
            badgeEl.innerText = "Ayo Coba Lagi 💪";
        }

        playReactionSound(isCorrect);
        overlay.classList.remove('show');
        void overlay.offsetWidth;
        overlay.classList.add('show');

        clearTimeout(reactionTimer);
        reactionTimer = setTimeout(() => {
            overlay.classList.remove('show');
        }, 1700);
    }

    // =========================================================
    // SAKELAR UTAMA (MATERI VS AKTIVITAS) & 4 SUB-TAB LATIHAN
    // =========================================================
    function switchStageMode(mode) {
        const isMateri = (mode === 'materi');
        document.getElementById('tab-only-materi').classList.toggle('active-mode', isMateri);
        document.getElementById('tab-only-aktivitas').classList.toggle('active-mode', !isMateri);
        document.getElementById('pane-materi').classList.toggle('active-pane', isMateri);
        document.getElementById('pane-aktivitas').classList.toggle('active-pane', !isMateri);

        if (!isMateri) {
            switchActivitySubTab('pemahaman');
        }
    }

    function switchActivitySubTab(actType) {
        document.querySelectorAll('.act-subtab').forEach(btn => {
            btn.classList.toggle('active-act', btn.dataset.act === actType);
        });
        document.querySelectorAll('.act-pane').forEach(pane => {
            pane.classList.remove('active-act-pane');
        });
        const targetPane = document.getElementById(`act-pane-${actType}`);
        if (targetPane) targetPane.classList.add('active-act-pane');

        const bab = curriculumData[currentBabIdx];
        const sub = bab.subBabs[currentSubIdx];

        if (actType === 'pemahaman') {
            initThreadGame(sub.threadPairs);
        } else if (actType === 'kontekstual') {
            initDragGame(sub.dragItems);
        } else if (actType === 'subbab') {
            renderEvaluationQuiz('subbab-quiz-container', sub.subQuiz || getDefaultSubQuiz(sub), sub.subGformUrl, `${sub.code}: ${sub.subTitle}`, `sub-${currentBabIdx}-${currentSubIdx}`);
        } else if (actType === 'bab') {
            renderEvaluationQuiz('bab-quiz-container', bab.babQuiz || getDefaultBabQuiz(bab), bab.babGformUrl, `Evaluasi Akhir ${bab.babNumber}: ${bab.babTitle}`, `bab-${currentBabIdx}`);
        }
    }

    document.querySelectorAll('.act-subtab').forEach(btn => {
        btn.addEventListener('click', () => switchActivitySubTab(btn.dataset.act));
    });

    document.getElementById('tab-only-materi').addEventListener('click', () => switchStageMode('materi'));
    document.getElementById('tab-only-aktivitas').addEventListener('click', () => switchStageMode('aktivitas'));
    document.getElementById('btn-jump-activity').addEventListener('click', () => {
        switchStageMode('aktivitas');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.getElementById('btn-jump-materi').addEventListener('click', () => {
        switchStageMode('materi');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.getElementById('btn-sidebar-bab-exam').addEventListener('click', () => {
        switchStageMode('aktivitas');
        switchActivitySubTab('bab');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // =========================================================
    // GENERATOR SOAL BAWAAN (PG, PG KOMPLEKS, BENAR/SALAH, ESAI)
    // =========================================================
    function getDefaultSubQuiz(sub) {
        return [
            {
                type: "pg",
                question: `Berdasarkan materi "${sub.subTitle}", pernyataan manakah yang paling tepat menggambarkan inti pokok bahasan tersebut?`,
                options: [
                    "Keterkaitan antarunsur ruang, waktu, dan aktivitas manusia dalam memenuhi kebutuhan",
                    "Peristiwa alam yang terjadi secara terpisah tanpa memengaruhi kehidupan sosial",
                    "Kegiatan ekonomi yang hanya bergantung pada satu wilayah tanpa interaksi",
                    "Perubahan budaya yang sepenuhnya menghilangkan identitas lokal"
                ],
                answer: 0,
                explanation: "Konsep utama IPS menekankan keterhubungan antara kondisi lingkungan/ruang dengan dinamika sosial ekonomi manusia."
            },
            {
                type: "pg_kompleks",
                question: "Pilih DUA (2) pernyataan yang merupakan dampak positif dari penerapan konsep pada sub-bab ini! (Centang lebih dari satu)",
                options: [
                    "Meningkatnya efisiensi distribusi dan konektivitas antarwilayah",
                    "Tumbuhnya kesadaran pelestarian lingkungan dan kearifan lokal",
                    "Menurunnya kualitas sumber daya manusia di daerah pedesaan",
                    "Terhambatnya pertukaran informasi dan teknologi tepat guna"
                ],
                answers: [0, 1],
                explanation: "Konektivitas yang baik dan pengelolaan berkelanjutan mendorong efisiensi sekaligus menjaga kelestarian lingkungan."
            },
            {
                type: "bs",
                question: "Benar atau Salah: Faktor geografis, sejarah, ekonomi, dan sosial saling memengaruhi dalam membentuk karakteristik suatu wilayah di Indonesia.",
                answer: true,
                explanation: "Benar! Keempat aspek tersebut saling terintegrasi membentuk dinamika kehidupan masyarakat."
            },
            {
                type: "esai",
                question: "Esai Singkat: Tuliskan satu kata kunci utama yang menjadi solusi atau inti dari materi pada sub-bab ini!",
                keywords: ["konektivitas", "interaksi", "rempah", "hilirisasi", "berkelanjutan", "kearifan", "lokal", "muson", "adaptasi", "kolaborasi"],
                explanation: "Jawaban mencakup kata kunci konsep utama pada wacana literasi."
            }
        ];
    }

    function getDefaultBabQuiz(bab) {
        return [
            {
                type: "pg",
                question: `[Evaluasi ${bab.babNumber} — ${bab.domain}] Mengapa pemahaman menyeluruh tentang "${bab.babTitle}" sangat penting bagi generasi muda Indonesia?`,
                options: [
                    "Sebagai bekal mengambil keputusan bijak dalam mengelola potensi wilayah dan menghadapi perubahan zaman",
                    "Agar masyarakat hanya berfokus pada keuntungan jangka pendek tanpa memperhatikan dampak lingkungan",
                    "Untuk membatasi hubungan kerja sama ekonomi maupun budaya dengan negara lain",
                    "Supaya seluruh penduduk berpindah ke kota-kota besar secara serentak"
                ],
                answer: 0,
                explanation: "Pemahaman IPS bertujuan membentuk warga negara yang kritis, adaptif, dan bertanggung jawab terhadap ruang hidupnya."
            },
            {
                type: "pg_kompleks",
                question: `[PG Kompleks ${bab.babNumber}] Manakah strategi yang tepat untuk mengoptimalkan potensi pada bidang ${bab.domain}? (Pilih 2 jawaban benar)`,
                options: [
                    "Memanfaatkan teknologi digital untuk memperluas akses informasi dan pasar",
                    "Mengembangkan inovasi yang tetap menghormati kelestarian alam dan budaya lokal",
                    "Mengeksploitasi sumber daya secara besar-besaran tanpa rehabilitasi",
                    "Mengabaikan peran kerja sama antardaerah"
                ],
                answers: [0, 1],
                explanation: "Sinergi teknologi modern dengan kelestarian alam dan budaya adalah kunci pembangunan berkelanjutan."
            },
            {
                type: "bs",
                question: `[Benar / Salah ${bab.babNumber}] Pembangunan yang berkelanjutan menuntut keseimbangan antara pertumbuhan ekonomi, pemerataan sosial, dan kelestarian lingkungan.`,
                answer: true,
                explanation: "Benar! Ketiga pilar tersebut (ekonomi, sosial, ekologi) merupakan syarat utama pembangunan berkelanjutan."
            },
            {
                type: "esai",
                question: `[Esai Singkat ${bab.babNumber}] Sebutkan satu contoh nyata penerapan materi ${bab.babTitle} di lingkungan tempat tinggalmu!`,
                keywords: ["pasar", "desa", "kota", "petani", "nelayan", "budaya", "tradisi", "gotong", "royong", "teknologi", "lingkungan", "sekolah", "jalan", "perdagangan", "wisata"],
                explanation: "Jawaban menunjukkan keterkaitan konsep materi dengan fenomena nyata di lingkungan sekitar."
            }
        ];
    }

    function renderEvaluationQuiz(containerId, questions, gformUrl, title, quizKey) {
        const container = document.getElementById(containerId);
        container.innerHTML = '';

        if (gformUrl && gformUrl.trim() !== "") {
            const embedLink = formatGoogleFormEmbed(gformUrl.trim());
            container.innerHTML = `
                <div class="quiz-wrapper">
                    <div class="quiz-header-box">
                        <div>
                            <span class="section-label" style="background:#7c3aed; color:white;">📋 GOOGLE FORM EVALUASI</span>
                            <h3>${title}</h3>
                        </div>
                        <a href="${gformUrl.trim()}" target="_blank" class="btn-action" style="text-decoration:none; background:#0284c7; margin:0;">Buka di Tab Baru ↗</a>
                    </div>
                    <div class="gform-embed-box">
                        <iframe src="${embedLink}" width="100%" height="680" frameborder="0" marginheight="0" marginwidth="0">Memuat Google Form...</iframe>
                    </div>
                </div>
            `;
            return;
        }

        let html = `
            <div class="quiz-wrapper">
                <div class="quiz-header-box">
                    <div>
                        <span class="section-label" style="background:#059669; color:white;">📝 EVALUASI INTERAKTIF OTOMATIS</span>
                        <h3>${title}</h3>
                        <p style="font-size:0.86rem; color:#475569; margin-top:4px;">Mencakup Pilihan Ganda, Pilihan Ganda Kompleks, Benar/Salah, dan Esai Singkat.</p>
                    </div>
                </div>
                <div id="list-${quizKey}">
        `;

        questions.forEach((q, idx) => {
            html += `<div class="quiz-question-card" id="qcard-${quizKey}-${idx}">`;

            if (q.type === "pg") {
                html += `<span class="q-type-badge">1. Pilihan Ganda</span><div class="q-text">${idx + 1}. ${q.question}</div><div class="q-options-list">`;
                q.options.forEach((opt, oIdx) => {
                    html += `<label class="q-option-label"><input type="radio" name="q-${quizKey}-${idx}" value="${oIdx}"> <span>${opt}</span></label>`;
                });
                html += `</div>`;
            } else if (q.type === "pg_kompleks") {
                html += `<span class="q-type-badge kompleks">2. Pilihan Ganda Kompleks (Pilih Lebih dari Satu)</span><div class="q-text">${idx + 1}. ${q.question}</div><div class="q-options-list">`;
                q.options.forEach((opt, oIdx) => {
                    html += `<label class="q-option-label"><input type="checkbox" name="q-${quizKey}-${idx}" value="${oIdx}"> <span>${opt}</span></label>`;
                });
                html += `</div>`;
            } else if (q.type === "bs") {
                html += `<span class="q-type-badge bs">3. Benar / Salah</span><div class="q-text">${idx + 1}. ${q.question}</div>
                    <div class="q-bs-grid">
                        <label class="q-option-label"><input type="radio" name="q-${quizKey}-${idx}" value="true"> ✅ BENAR</label>
                        <label class="q-option-label"><input type="radio" name="q-${quizKey}-${idx}" value="false"> ❌ SALAH</label>
                    </div>`;
            } else if (q.type === "esai") {
                html += `<span class="q-type-badge esai">4. Esai Singkat</span><div class="q-text">${idx + 1}. ${q.question}</div>
                    <input type="text" class="q-essay-input" id="input-${quizKey}-${idx}" placeholder="Ketik jawaban singkatmu di sini...">`;
            }

            html += `<div class="q-feedback" id="fb-${quizKey}-${idx}"></div></div>`;
        });

        html += `
                </div>
                <button type="button" class="btn-save-admin" id="submit-${quizKey}">✅ Periksa Semua Jawaban</button>
                <div id="result-${quizKey}" style="margin-top:14px; font-weight:800; font-size:1rem;"></div>
            </div>
        `;

        container.innerHTML = html;

        document.getElementById(`submit-${quizKey}`).addEventListener('click', () => {
            let correctCount = 0;

            questions.forEach((q, idx) => {
                const fb = document.getElementById(`fb-${quizKey}-${idx}`);
                let isRight = false;

                if (q.type === "pg") {
                    const checked = document.querySelector(`input[name="q-${quizKey}-${idx}"]:checked`);
                    if (checked && parseInt(checked.value, 10) === q.answer) isRight = true;
                } else if (q.type === "pg_kompleks") {
                    const checkedList = Array.from(document.querySelectorAll(`input[name="q-${quizKey}-${idx}"]:checked`)).map(el => parseInt(el.value, 10)).sort();
                    const expected = [...q.answers].sort();
                    if (checkedList.length === expected.length && checkedList.every((v, i) => v === expected[i])) isRight = true;
                } else if (q.type === "bs") {
                    const checked = document.querySelector(`input[name="q-${quizKey}-${idx}"]:checked`);
                    if (checked && (checked.value === String(q.answer))) isRight = true;
                } else if (q.type === "esai") {
                    const val = (document.getElementById(`input-${quizKey}-${idx}`).value || "").toLowerCase().trim();
                    if (val.length >= 3) {
                        const hasKeyword = (q.keywords || []).some(kw => val.includes(kw.toLowerCase()));
                        isRight = hasKeyword || val.length >= 12;
                    }
                }

                if (isRight) {
                    correctCount++;
                    fb.className = "q-feedback ok";
                    fb.innerHTML = `✔ Tepat! ${q.explanation}`;
                } else {
                    fb.className = "q-feedback err";
                    fb.innerHTML = `✖ Belum tepat. ${q.explanation}`;
                }
            });

            const total = questions.length;
            const scorePercent = Math.round((correctCount / total) * 100);
            const resultDiv = document.getElementById(`result-${quizKey}`);

            if (correctCount === total) {
                resultDiv.style.color = "#059669";
                resultDiv.innerText = `🏆 Sempurna! Kamu menjawab benar ${correctCount} dari ${total} soal (Nilai: ${scorePercent}).`;
                if (!completedQuizzesSet.has(quizKey)) {
                    completedQuizzesSet.add(quizKey);
                    addScore(25);
                }
                showReactionPopup(true, `Luar biasa! Nilai evaluasi kamu ${scorePercent}/100!`, "+25 Poin 🏆");
            } else {
                resultDiv.style.color = "#b45309";
                resultDiv.innerText = `📊 Hasil: Benar ${correctCount} dari ${total} soal (Nilai: ${scorePercent}). Periksa pembahasan di tiap nomor lalu coba perbaiki!`;
                showReactionPopup(false, `Kamu benar ${correctCount} dari ${total} soal. Ayo perbaiki yang belum tepat!`);
            }
        });
    }

    // =========================================================
    // RENDER HALAMAN DEPAN & RUANG BELAJAR
    // =========================================================
    function renderLandingRoadmap() {
        const container = document.getElementById('landing-roadmap');
        if (!container) return;
        container.innerHTML = '';
        curriculumData.forEach((bab, idx) => {
            const heroIcon = getBabIcon(bab, idx);
            const softBg = defaultFruitThemes[idx] ? defaultFruitThemes[idx].bgSoft : "#f1f5f9";
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'bab-node';
            btn.style.borderBottomColor = bab.color;
            btn.innerHTML = `
                <div class="bab-hero-emoji" style="background:${softBg};">${heroIcon}</div>
                <span class="bab-tag" style="background:${softBg}; color:${bab.color};">${bab.babNumber} • ${bab.domain}</span>
                <h3>${bab.babTitle}</h3>
                <div style="font-size:0.82rem; color:#64748b; margin-bottom:14px;">📚 ${bab.subBabs.length} Sub-Bab + Evaluasi</div>
                <span class="bab-cta" style="background:${bab.color};">Mulai Belajar ➔</span>
            `;
            btn.addEventListener('click', () => openBabView(idx));
            container.appendChild(btn);
        });
    }

    function openBabView(babIndex) {
        currentBabIdx = babIndex;
        currentSubIdx = 0;
        document.getElementById('landing-view').style.display = 'none';
        document.getElementById('admin-panel-view').style.display = 'none';
        document.getElementById('learning-view').style.display = 'block';
        switchStageMode('materi');
        updateLearningUI();
        window.scrollTo(0, 0);
    }

    function backToHome() {
        document.getElementById('learning-view').style.display = 'none';
        document.getElementById('admin-panel-view').style.display = 'none';
        document.getElementById('landing-view').style.display = 'flex';
        renderLandingRoadmap();
        window.scrollTo(0, 0);
    }

    document.getElementById('btn-back-home').addEventListener('click', backToHome);

    function updateLearningUI() {
        const miniContainer = document.getElementById('mini-bab-tabs');
        miniContainer.innerHTML = '';
        curriculumData.forEach((bab, idx) => {
            const icon = getBabIcon(bab, idx);
            const t = document.createElement('button');
            t.type = 'button';
            t.className = 'mini-tab' + (idx === currentBabIdx ? ' active' : '');
            t.innerText = `${icon} ${bab.babNumber}`;
            t.addEventListener('click', () => {
                currentBabIdx = idx;
                currentSubIdx = 0;
                switchStageMode('materi');
                updateLearningUI();
            });
            miniContainer.appendChild(t);
        });
        renderSidebar();
        renderStage();
    }

    function renderSidebar() {
        const bab = curriculumData[currentBabIdx];
        const babIcon = getBabIcon(bab, currentBabIdx);
        document.getElementById('sidebar-bab-label').innerText = `${babIcon} ${bab.babNumber}`;
        document.getElementById('sidebar-bab-label').style.color = bab.color;
        document.getElementById('sidebar-bab-title').innerText = bab.babTitle;

        const listContainer = document.getElementById('subbab-container');
        listContainer.innerHTML = '';
        bab.subBabs.forEach((sub, idx) => {
            const sIcon = getSubIcon(currentBabIdx, sub, idx);
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'subbab-btn' + (idx === currentSubIdx ? ' active' : '');
            if (idx === currentSubIdx) btn.style.borderColor = bab.color;
            btn.innerHTML = `
                <div class="subbab-emoji-badge">${sIcon}</div>
                <div>
                    <span class="subbab-code">${sub.code}</span>
                    <strong>${sub.subTitle}</strong>
                </div>
            `;
            btn.addEventListener('click', () => {
                currentSubIdx = idx;
                switchStageMode('materi');
                updateLearningUI();
            });
            listContainer.appendChild(btn);
        });
    }

    function renderStage() {
        const bab = curriculumData[currentBabIdx];
        const sub = bab.subBabs[currentSubIdx];
        const sIcon = getSubIcon(currentBabIdx, sub, currentSubIdx);
        const key = `${currentBabIdx}-${currentSubIdx}`;

        const banner = document.getElementById('stage-banner');
        banner.style.background = bab.color;
        banner.innerHTML = `
            <div class="banner-big-emoji">${sIcon}</div>
            <div>
                <span style="font-size: 0.85rem; opacity: 0.92; font-weight: bold;">${bab.babNumber} • ${sub.code} — ${sub.subTitle}</span>
                <h2 style="font-size: 1.42rem; margin-top: 4px;">${sub.materiTitle}</h2>
            </div>
        `;

        document.getElementById('lit-heading').innerText = sub.litHeading;
        document.getElementById('lit-body').innerText = sub.litBody;

        const mediaBox = document.getElementById('media-container');
        if (sub.youtubeUrl && sub.youtubeUrl.trim() !== "") {
            const embedUrl = formatYouTubeEmbed(sub.youtubeUrl.trim());
            mediaBox.innerHTML = `<div style="position:relative; padding-bottom:56.25%; height:0; overflow:hidden;"><iframe src="${embedUrl}" style="position:absolute; top:0; left:0; width:100%; height:100%; border:0;" allowfullscreen></iframe></div>`;
        } else {
            mediaBox.innerHTML = sub.defaultSvg || '';
        }
        document.getElementById('media-caption').innerText = sub.mediaCaption;

        initThreadGame(sub.threadPairs);
        initDragGame(sub.dragItems);

        document.getElementById('reflection-prompt').innerText = sub.reflectionQ;
        document.getElementById('student-note').value = savedNotes[key] || '';
        document.getElementById('save-status').innerText = savedNotes[key] ? '✔ Tersimpan' : '';

        document.getElementById('prev-btn').disabled = (currentBabIdx === 0 && currentSubIdx === 0);
        const isLast = (currentBabIdx === curriculumData.length - 1) && (currentSubIdx === bab.subBabs.length - 1);
        document.getElementById('next-btn').disabled = isLast;
    }

    // =========================================================
    // LATIHAN PEMAHAMAN: BENANG (MENDUKUNG GAMBAR UPLOAD / EMOJI)
    // =========================================================
    function initThreadGame(pairs) {
        currentThreadPairs = pairs;
        selectedLeftThread = null;
        matchedThreadIds = new Set();
        document.getElementById('thread-status').innerText = '';
        document.getElementById('thread-svg').innerHTML = '';

        const leftCol = document.getElementById('thread-left');
        const rightCol = document.getElementById('thread-right');
        leftCol.innerHTML = '';
        rightCol.innerHTML = '';

        pairs.forEach(item => {
            const el = document.createElement('div');
            el.className = 'match-item';
            el.id = `t-left-${item.id}`;
            const visualHtml = (item.imgUrl && item.imgUrl.trim() !== "")
                ? `<img src="${item.imgUrl}" alt="${item.imgLabel}" class="item-uploaded-img">`
                : item.emoji;

            el.innerHTML = `<div class="item-emoji-box">${visualHtml}</div><strong>${item.imgLabel}</strong><span class="pin-dot pin-right"></span>`;
            el.addEventListener('click', () => {
                if (matchedThreadIds.has(item.id)) return;
                document.querySelectorAll('#thread-left .match-item').forEach(i => i.classList.remove('selected'));
                selectedLeftThread = item.id;
                el.classList.add('selected');
            });
            leftCol.appendChild(el);
        });

        const shuffled = [...pairs].sort(() => Math.random() - 0.5);
        shuffled.forEach(item => {
            const el = document.createElement('div');
            el.className = 'match-item';
            el.id = `t-right-${item.id}`;
            el.innerHTML = `<span class="pin-dot pin-left"></span><span style="font-size:0.9rem;">${item.text}</span>`;
            el.addEventListener('click', () => {
                if (!selectedLeftThread || matchedThreadIds.has(item.id)) return;
                const leftEl = document.getElementById(`t-left-${selectedLeftThread}`);
                const statusEl = document.getElementById('thread-status');

                if (selectedLeftThread === item.id) {
                    matchedThreadIds.add(item.id);
                    leftEl.classList.remove('selected');
                    leftEl.classList.add('matched');
                    el.classList.add('matched');
                    drawThreadLine(leftEl, el, '#059669');
                    addScore(10);
                    statusEl.style.color = '#059669';
                    statusEl.innerText = `🎉 Benang terhubung tepat! (+10 Poin)`;
                    showReactionPopup(true, "Benang konsep berhasil terhubung dengan tepat!", "+10 Poin ⭐");
                    selectedLeftThread = null;
                } else {
                    statusEl.style.color = '#dc2626';
                    statusEl.innerText = '❌ Pasangan belum tepat, coba lagi!';
                    showReactionPopup(false, "Pasangan gambar dan penjelasan belum cocok.");
                    leftEl.classList.remove('selected');
                    selectedLeftThread = null;
                }
            });
            rightCol.appendChild(el);
        });
    }

    function drawThreadLine(leftEl, rightEl, color) {
        const arena = document.getElementById('thread-arena').getBoundingClientRect();
        const r1 = leftEl.getBoundingClientRect();
        const r2 = rightEl.getBoundingClientRect();
        const x1 = r1.right - arena.left;
        const y1 = (r1.top + r1.height / 2) - arena.top;
        const x2 = r2.left - arena.left;
        const y2 = (r2.top + r2.height / 2) - arena.top;
        const midX = (x1 + x2) / 2;

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', `M ${x1} ${y1} C ${midX} ${y1 + 15}, ${midX} ${y2 + 15}, ${x2} ${y2}`);
        path.setAttribute('stroke', color);
        path.setAttribute('stroke-width', '3.5');
        path.setAttribute('fill', 'none');
        document.getElementById('thread-svg').appendChild(path);
    }

    // =========================================================
    // LATIHAN KONTEKSTUAL: DRAG & DROP (MENDUKUNG GAMBAR UPLOAD / EMOJI)
    // =========================================================
    function initDragGame(items) {
        currentDragItems = items;
        selectedDragId = null;
        matchedDragIds = new Set();
        document.getElementById('drag-status').innerText = '';

        const pool = document.getElementById('drag-pool');
        const zones = document.getElementById('drop-zones');
        pool.innerHTML = '';
        zones.innerHTML = '';

        items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'draggable-card';
            card.id = `drag-card-${item.id}`;
            card.draggable = true;

            const visualHtml = (item.imgUrl && item.imgUrl.trim() !== "")
                ? `<img src="${item.imgUrl}" alt="${item.label}" class="drag-uploaded-img">`
                : `<span style="font-size:1.5rem;">${item.emoji}</span>`;

            card.innerHTML = `${visualHtml} <span>${item.label}</span>`;

            card.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', item.id);
                selectedDragId = item.id;
            });
            card.addEventListener('click', () => {
                document.querySelectorAll('.draggable-card').forEach(c => c.classList.remove('selected-mobile'));
                selectedDragId = item.id;
                card.classList.add('selected-mobile');
            });
            pool.appendChild(card);
        });

        const shuffledZones = [...items].sort(() => Math.random() - 0.5);
        shuffledZones.forEach(item => {
            const zone = document.createElement('div');
            zone.className = 'drop-zone';
            zone.innerHTML = `<div class="drop-desc">${item.targetDesc}</div><div class="drop-slot-placeholder" id="slot-${item.id}">🎯 Letakkan kartu di sini</div>`;

            zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('drag-over'); });
            zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
            zone.addEventListener('drop', (e) => {
                e.preventDefault();
                zone.classList.remove('drag-over');
                const draggedId = e.dataTransfer.getData('text/plain') || selectedDragId;
                processDrop(draggedId, item.id, zone);
            });
            zone.addEventListener('click', () => {
                if (selectedDragId) processDrop(selectedDragId, item.id, zone);
            });
            zones.appendChild(zone);
        });
    }

    function processDrop(draggedId, targetId, zoneEl) {
        if (!draggedId || matchedDragIds.has(targetId)) return;
        const statusEl = document.getElementById('drag-status');

        if (draggedId === targetId) {
            matchedDragIds.add(targetId);
            const cardEl = document.getElementById(`drag-card-${draggedId}`);
            const slotEl = document.getElementById(`slot-${targetId}`);

            zoneEl.classList.add('filled-correct');
            slotEl.innerHTML = '';
            slotEl.style.background = 'transparent';
            cardEl.draggable = false;
            cardEl.classList.remove('selected-mobile');
            slotEl.appendChild(cardEl);

            addScore(10);
            statusEl.style.color = '#059669';
            statusEl.innerText = `🎉 Penempatan tepat! (+10 Poin)`;
            showReactionPopup(true, "Kartu diletakkan pada studi kasus yang benar!", "+10 Poin ⭐");
            selectedDragId = null;
        } else {
            statusEl.style.color = '#dc2626';
            statusEl.innerText = '❌ Kartu belum cocok dengan kotak ini.';
            showReactionPopup(false, "Kotak studi kasus ini belum sesuai dengan kartu tersebut.");
        }
    }

    document.getElementById('btn-reset-thread').addEventListener('click', () => initThreadGame(currentThreadPairs));
    document.getElementById('btn-reset-drag').addEventListener('click', () => initDragGame(currentDragItems));

    document.getElementById('btn-save-note').addEventListener('click', () => {
        const key = `${currentBabIdx}-${currentSubIdx}`;
        const val = document.getElementById('student-note').value.trim();
        const statusEl = document.getElementById('save-status');
        if (val.length < 5) {
            statusEl.style.color = '#dc2626';
            statusEl.innerText = '⚠ Ketik minimal 1 kalimat analisis.';
            showReactionPopup(false, "Tuliskan minimal 1 kalimat analisis kontekstual ya!");
            return;
        }
        savedNotes[key] = val;
        statusEl.style.color = '#059669';
        statusEl.innerText = '✔ Jawaban tersimpan!';
        if (!scoredNotesSet.has(key)) {
            scoredNotesSet.add(key);
            addScore(15);
            showReactionPopup(true, "Analisis kontekstualmu berhasil direkam!", "+15 Poin ⭐");
        } else {
            showReactionPopup(true, "Perubahan jawaban analisismu telah diperbarui!", "Tersimpan ✔");
        }
    });

    document.getElementById('prev-btn').addEventListener('click', () => navigateStep(-1));
    document.getElementById('next-btn').addEventListener('click', () => navigateStep(1));

    function navigateStep(direction) {
        const bab = curriculumData[currentBabIdx];
        if (direction === 1) {
            if (currentSubIdx < bab.subBabs.length - 1) currentSubIdx++;
            else if (currentBabIdx < curriculumData.length - 1) { currentBabIdx++; currentSubIdx = 0; }
        } else {
            if (currentSubIdx > 0) currentSubIdx--;
            else if (currentBabIdx > 0) { currentBabIdx--; currentSubIdx = curriculumData[currentBabIdx].subBabs.length - 1; }
        }
        switchStageMode('materi');
        updateLearningUI();
        window.scrollTo(0, 0);
    }

    // =========================================================
    // ADMIN GURU DENGAN UPLOAD GAMBAR & EMOJI UNTUK LATIHAN
    // =========================================================
    const btnToggleAdmin = document.getElementById('btn-toggle-admin');
    const loginModal = document.getElementById('login-modal');
    const adminPanel = document.getElementById('admin-panel-view');

    btnToggleAdmin.addEventListener('click', () => {
        if (isAdminLoggedIn) openAdminEditor();
        else {
            document.getElementById('admin-pin-input').value = '';
            document.getElementById('login-error').style.display = 'none';
            loginModal.style.display = 'flex';
        }
    });

    document.getElementById('btn-cancel-login').addEventListener('click', () => loginModal.style.display = 'none');
    document.getElementById('btn-submit-login').addEventListener('click', () => {
        if (document.getElementById('admin-pin-input').value === ADMIN_PIN) {
            isAdminLoggedIn = true;
            loginModal.style.display = 'none';
            btnToggleAdmin.innerText = "🛠️ Editor Admin";
            btnToggleAdmin.classList.add('admin-active');
            openAdminEditor();
        } else {
            document.getElementById('login-error').style.display = 'block';
        }
    });

    document.getElementById('btn-exit-admin').addEventListener('click', backToHome);

    function openAdminEditor() {
        document.getElementById('landing-view').style.display = 'none';
        document.getElementById('learning-view').style.display = 'none';
        adminPanel.style.display = 'block';
        populateAdminSelectors();
        loadSubBabToForm();
    }

    function populateAdminSelectors() {
        const babSel = document.getElementById('admin-select-bab');
        babSel.innerHTML = '';
        curriculumData.forEach((b, idx) => {
            const opt = document.createElement('option');
            opt.value = idx;
            opt.innerText = `${getBabIcon(b, idx)} ${b.babNumber}: ${b.babTitle}`;
            babSel.appendChild(opt);
        });
        babSel.value = currentBabIdx;
        populateSubSelector();
    }

    function populateSubSelector() {
        const babIdx = parseInt(document.getElementById('admin-select-bab').value, 10);
        const subSel = document.getElementById('admin-select-sub');
        subSel.innerHTML = '';
        curriculumData[babIdx].subBabs.forEach((s, idx) => {
            const opt = document.createElement('option');
            opt.value = idx;
            opt.innerText = `${getSubIcon(babIdx, s, idx)} ${s.code} — ${s.subTitle}`;
            subSel.appendChild(opt);
        });
        subSel.value = currentSubIdx < curriculumData[babIdx].subBabs.length ? currentSubIdx : 0;
    }

    document.getElementById('admin-select-bab').addEventListener('change', () => {
        currentBabIdx = parseInt(document.getElementById('admin-select-bab').value, 10);
        currentSubIdx = 0;
        populateSubSelector();
        loadSubBabToForm();
    });

    document.getElementById('admin-select-sub').addEventListener('change', () => {
        currentSubIdx = parseInt(document.getElementById('admin-select-sub').value, 10);
        loadSubBabToForm();
    });

    function loadSubBabToForm() {
        const bab = curriculumData[currentBabIdx];
        const sub = bab.subBabs[currentSubIdx];

        document.getElementById('edit-bab-title').value = bab.babTitle;
        document.getElementById('edit-sub-code').value = sub.code;
        document.getElementById('edit-sub-title').value = sub.subTitle;
        document.getElementById('edit-materi-title').value = sub.materiTitle;
        document.getElementById('edit-lit-heading').value = sub.litHeading;
        document.getElementById('edit-lit-body').value = sub.litBody;
        document.getElementById('edit-youtube-url').value = sub.youtubeUrl || '';
        document.getElementById('edit-media-caption').value = sub.mediaCaption;
        document.getElementById('edit-reflection-q').value = sub.reflectionQ;
        document.getElementById('edit-sub-gform').value = sub.subGformUrl || '';
        document.getElementById('edit-bab-gform').value = bab.babGformUrl || '';

        // 1. Daftar Latihan Pemahaman (Benang) + Upload Gambar
        const threadDiv = document.getElementById('edit-thread-list');
        threadDiv.innerHTML = '';
        sub.threadPairs.forEach((p, idx) => {
            const hasImg = p.imgUrl && p.imgUrl.trim() !== "";
            const previewStyle = hasImg ? "" : "display:none;";
            threadDiv.innerHTML += `
                <div class="admin-pair-card">
                    <div class="admin-pair-top">
                        <input type="text" class="t-emoji" value="${p.emoji || '📌'}" title="Ikon Emoji">
                        <input type="text" class="t-label" value="${p.imgLabel}" placeholder="Judul Konsep">
                        <input type="text" class="t-text" value="${p.text}" placeholder="Penjelasan Pasangan">
                    </div>
                    <div class="admin-upload-bar">
                        <img src="${p.imgUrl || ''}" class="admin-img-preview t-preview" style="${previewStyle}">
                        <input type="hidden" class="t-imgurl" value="${p.imgUrl || ''}">
                        <label class="btn-upload-mini">
                            🖼️ Upload Gambar
                            <input type="file" accept="image/*" class="t-file-input" data-idx="${idx}" style="display:none;">
                        </label>
                        <button type="button" class="btn-clear-img t-clear-btn" style="${previewStyle}">Hapus Gambar (Pakai Emoji)</button>
                        <small style="color:#64748b;">Jika gambar di-upload, gambar akan menggantikan emoji pada kartu.</small>
                    </div>
                </div>
            `;
        });

        // Event listener upload gambar untuk Latihan Pemahaman
        threadDiv.querySelectorAll('.t-file-input').forEach((inputEl) => {
            inputEl.addEventListener('change', async (e) => {
                const file = e.target.files[0];
                if (!file) return;
                const card = e.target.closest('.admin-pair-card');
                const dataUrl = await compressImageToDataURL(file, 220);
                card.querySelector('.t-imgurl').value = dataUrl;
                const prev = card.querySelector('.t-preview');
                prev.src = dataUrl;
                prev.style.display = 'block';
                card.querySelector('.t-clear-btn').style.display = 'inline-block';
            });
        });

        threadDiv.querySelectorAll('.t-clear-btn').forEach((btnEl) => {
            btnEl.addEventListener('click', (e) => {
                const card = e.target.closest('.admin-pair-card');
                card.querySelector('.t-imgurl').value = '';
                card.querySelector('.t-preview').style.display = 'none';
                btnEl.style.display = 'none';
            });
        });

        // 2. Daftar Latihan Kontekstual (Drag & Drop) + Upload Gambar
        const dragDiv = document.getElementById('edit-drag-list');
        dragDiv.innerHTML = '';
        sub.dragItems.forEach((d, idx) => {
            const hasImg = d.imgUrl && d.imgUrl.trim() !== "";
            const previewStyle = hasImg ? "" : "display:none;";
            dragDiv.innerHTML += `
                <div class="admin-pair-card">
                    <div class="admin-pair-top">
                        <input type="text" class="d-emoji" value="${d.emoji || '🎯'}" title="Ikon Emoji">
                        <input type="text" class="d-label" value="${d.label}" placeholder="Nama Kartu">
                        <input type="text" class="d-desc" value="${d.targetDesc}" placeholder="Deskripsi Kotak Studi Kasus">
                    </div>
                    <div class="admin-upload-bar">
                        <img src="${d.imgUrl || ''}" class="admin-img-preview d-preview" style="${previewStyle}">
                        <input type="hidden" class="d-imgurl" value="${d.imgUrl || ''}">
                        <label class="btn-upload-mini">
                            🖼️ Upload Gambar Kartu
                            <input type="file" accept="image/*" class="d-file-input" data-idx="${idx}" style="display:none;">
                        </label>
                        <button type="button" class="btn-clear-img d-clear-btn" style="${previewStyle}">Hapus Gambar (Pakai Emoji)</button>
                        <small style="color:#64748b;">Gambar otomatis dikompresi agar cepat dimuat siswa.</small>
                    </div>
                </div>
            `;
        });

        // Event listener upload gambar untuk Latihan Kontekstual
        dragDiv.querySelectorAll('.d-file-input').forEach((inputEl) => {
            inputEl.addEventListener('change', async (e) => {
                const file = e.target.files[0];
                if (!file) return;
                const card = e.target.closest('.admin-pair-card');
                const dataUrl = await compressImageToDataURL(file, 200);
                card.querySelector('.d-imgurl').value = dataUrl;
                const prev = card.querySelector('.d-preview');
                prev.src = dataUrl;
                prev.style.display = 'block';
                card.querySelector('.d-clear-btn').style.display = 'inline-block';
            });
        });

        dragDiv.querySelectorAll('.d-clear-btn').forEach((btnEl) => {
            btnEl.addEventListener('click', (e) => {
                const card = e.target.closest('.admin-pair-card');
                card.querySelector('.d-imgurl').value = '';
                card.querySelector('.d-preview').style.display = 'none';
                btnEl.style.display = 'none';
            });
        });
    }

    document.getElementById('btn-add-subbab').addEventListener('click', () => {
        const bab = curriculumData[currentBabIdx];
        const nextNum = bab.subBabs.length + 1;
        bab.subBabs.push({
            code: `Sub-Bab ${currentBabIdx + 1}.${nextNum}`,
            subTitle: "Sub-Bab Baru",
            materiTitle: "Judul Materi Baru",
            litHeading: "Wacana Literasi Baru",
            litBody: "Tuliskan teks wacana literasi di sini...",
            youtubeUrl: "",
            defaultSvg: `<svg viewBox="0 0 360 190" style="width:100%; display:block; background:#1e293b;"><text x="180" y="100" fill="white" font-size="14" text-anchor="middle">MEDIA PEMBELAJARAN IPS</text></svg>`,
            mediaCaption: "Keterangan media pembelajaran.",
            threadPairs: [
                { id: "t1", emoji: "🍎", imgUrl: "", imgLabel: "Konsep A", text: "Penjelasan konsep A yang sesuai." },
                { id: "t2", emoji: "🍊", imgUrl: "", imgLabel: "Konsep B", text: "Penjelasan konsep B yang sesuai." }
            ],
            dragItems: [
                { id: "d1", emoji: "🍉", imgUrl: "", label: "Kartu 1", targetDesc: "Deskripsi kotak tujuan untuk Kartu 1." },
                { id: "d2", emoji: "🍇", imgUrl: "", label: "Kartu 2", targetDesc: "Deskripsi kotak tujuan untuk Kartu 2." }
            ],
            reflectionQ: "Tuliskan pertanyaan analisis kritis untuk siswa di sini.",
            subGformUrl: ""
        });
        currentSubIdx = bab.subBabs.length - 1;
        populateSubSelector();
        loadSubBabToForm();
        showAdminToast("✅ Sub-Bab baru ditambahkan!");
    });

    document.getElementById('btn-save-changes').addEventListener('click', async () => {
        const bab = curriculumData[currentBabIdx];
        const sub = bab.subBabs[currentSubIdx];

        bab.babTitle = document.getElementById('edit-bab-title').value;
        sub.code = document.getElementById('edit-sub-code').value;
        sub.subTitle = document.getElementById('edit-sub-title').value;
        sub.materiTitle = document.getElementById('edit-materi-title').value;
        sub.litHeading = document.getElementById('edit-lit-heading').value;
        sub.litBody = document.getElementById('edit-lit-body').value;
        sub.youtubeUrl = document.getElementById('edit-youtube-url').value;
        sub.mediaCaption = document.getElementById('edit-media-caption').value;
        sub.reflectionQ = document.getElementById('edit-reflection-q').value;
        sub.subGformUrl = document.getElementById('edit-sub-gform').value;
        bab.babGformUrl = document.getElementById('edit-bab-gform').value;

        document.querySelectorAll('.t-emoji').forEach((el, i) => {
            sub.threadPairs[i].emoji = el.value;
            sub.threadPairs[i].imgLabel = document.querySelectorAll('.t-label')[i].value;
            sub.threadPairs[i].text = document.querySelectorAll('.t-text')[i].value;
            sub.threadPairs[i].imgUrl = document.querySelectorAll('.t-imgurl')[i].value;
        });

        document.querySelectorAll('.d-emoji').forEach((el, i) => {
            sub.dragItems[i].emoji = el.value;
            sub.dragItems[i].label = document.querySelectorAll('.d-label')[i].value;
            sub.dragItems[i].targetDesc = document.querySelectorAll('.d-desc')[i].value;
            sub.dragItems[i].imgUrl = document.querySelectorAll('.d-imgurl')[i].value;
        });

        localStorage.setItem(STORAGE_KEY, JSON.stringify(curriculumData));
        populateAdminSelectors();
        showAdminToast("⏳ Menyimpan perubahan & gambar ke Supabase Cloud...");

        const cloudSuccess = await saveToSupabase(curriculumData);
        if (cloudSuccess) {
            showAdminToast("☁️ Berhasil tersimpan online di Supabase! Semua siswa langsung melihat gambar & soal terbaru.");
        } else {
            showAdminToast("💾 Tersimpan di browser (pastikan URL & Key Supabase terisi agar tersimpan online).");
        }
    });

    document.getElementById('btn-download-bab-js').addEventListener('click', () => {
        document.getElementById('btn-save-changes').click();
        const bab = curriculumData[currentBabIdx];
        const fileName = bab.fileName || `bab${currentBabIdx + 1}.js`;
        const fileContent = `window.MPI_BAB_LIST.push(${JSON.stringify(bab, null, 4)});\n`;

        const blob = new Blob([fileContent], { type: "application/javascript" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = fileName;
        a.click();
        showAdminToast(`📥 File '${fileName}' terunduh!`);
    });

    document.getElementById('btn-reset-all-data').addEventListener('click', async () => {
        if (confirm("Kembalikan seluruh materi ke pengaturan awal?")) {
            localStorage.removeItem(STORAGE_KEY);
            curriculumData = JSON.parse(JSON.stringify(baseData));
            await saveToSupabase(curriculumData);
            currentBabIdx = 0;
            currentSubIdx = 0;
            populateAdminSelectors();
            loadSubBabToForm();
            showAdminToast("↺ Direset ke awal.");
        }
    });

    function showAdminToast(msg) {
        const el = document.getElementById('admin-toast');
        el.innerText = msg;
        setTimeout(() => { el.innerText = ''; }, 6000);
    }

    renderLandingRoadmap();
    await loadFromSupabase();
});
