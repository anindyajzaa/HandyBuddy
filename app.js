// =========================================================
// HandyBuddy App — Prototype Logic
// Supports 2 roles: 'guru' (melihat 1 kelas / banyak siswa)
// dan 'ortu' (melihat 1 anak saja).
// =========================================================

// ---------------------------------------------------------
// 1. DATA DUMMY SISWA
// ---------------------------------------------------------
const studentsData = [
    {
        id: 'rizni',
        name: 'Rizni Febrianty',
        initials: 'RF',
        age: 7,
        status: 'Siswa Aktif',
        statusColor: 'teal',
        stats: { today: 4, week: 18, avgTime: 6, accuracy: 85 },
        weeklyChart: [
            { day: 'Sen', value: 4, height: 40, state: 'active' },
            { day: 'Sel', value: 6, height: 60, state: 'active' },
            { day: 'Rab', value: 5, height: 50, state: 'active' },
            { day: 'Kam', value: 8, height: 80, state: 'today' },
            { day: 'Jum', value: 3, height: 30, state: 'faded' },
            { day: 'Sab', value: 0, height: 0, state: 'empty' },
            { day: 'Min', value: 0, height: 0, state: 'empty' },
        ],
        lastActivities: [
            { icon: 'fa-spoon', color: 'rose', title: 'Menyusun Alat Makan', meta: 'Hari Ini &bull; Berhasil', cat: 'Life Skills', time: '4m 15s', errors: 0 },
            { icon: 'fa-palette', color: 'blue', title: 'Mengenal Warna Primer', meta: 'Kemarin &bull; 1 Kesalahan', cat: 'Kognitif Warna', time: '5m 45s', errors: 1 },
            { icon: 'fa-shirt', color: 'orange', title: 'Mengancingkan Baju', meta: '2 Hari Lalu &bull; Selesai Lama', cat: 'Motorik Halus', time: '8m 30s', errors: 2 },
        ],
        skills: [
            { name: 'Mengenal Warna', level: 'Sangat Baik', pct: 85, color: 'teal' },
            { name: 'Aktivitas Motorik Halus', level: 'Baik', pct: 70, color: 'teal' },
            { name: 'Menyusun Objek Spesifik', level: 'Perlu Latihan', pct: 45, color: 'orange' },
            { name: 'Koordinasi Tangan (Sensor Tekanan)', level: 'Berkembang', pct: 60, color: 'blue' },
        ],
        evaluasiGuru: 'Rizni menunjukkan perkembangan signifikan pada kemampuan kognitif pengenalan warna. Latihan motorik harus terus dilanjutkan, secara khusus difokuskan pada kegiatan menyusun objek secara struktural.'
    },
    {
        id: 'bagas',
        name: 'Bagas Wirawan',
        initials: 'BW',
        age: 8,
        status: 'Siswa Aktif',
        statusColor: 'teal',
        stats: { today: 3, week: 15, avgTime: 7, accuracy: 78 },
        weeklyChart: [
            { day: 'Sen', value: 3, height: 35, state: 'active' },
            { day: 'Sel', value: 5, height: 55, state: 'active' },
            { day: 'Rab', value: 4, height: 45, state: 'active' },
            { day: 'Kam', value: 5, height: 55, state: 'today' },
            { day: 'Jum', value: 2, height: 20, state: 'faded' },
            { day: 'Sab', value: 0, height: 0, state: 'empty' },
            { day: 'Min', value: 0, height: 0, state: 'empty' },
        ],
        lastActivities: [
            { icon: 'fa-carrot', color: 'emerald', title: 'Memotong Buah dan Sayur Mainan', meta: 'Hari Ini &bull; 1 Kesalahan', cat: 'Motorik Halus', time: '7m 05s', errors: 1 },
            { icon: 'fa-spoon', color: 'rose', title: 'Menyusun Alat Makan', meta: 'Kemarin &bull; Berhasil', cat: 'Life Skills', time: '5m 40s', errors: 0 },
            { icon: 'fa-cookie', color: 'amber', title: 'Membuat Makanan dari Playdough', meta: '2 Hari Lalu &bull; 3 Kesalahan', cat: 'Motorik Halus', time: '9m 10s', errors: 3 },
        ],
        skills: [
            { name: 'Mengenal Warna', level: 'Baik', pct: 72, color: 'teal' },
            { name: 'Aktivitas Motorik Halus', level: 'Perlu Latihan', pct: 50, color: 'orange' },
            { name: 'Menyusun Objek Spesifik', level: 'Berkembang', pct: 58, color: 'blue' },
            { name: 'Koordinasi Tangan (Sensor Tekanan)', level: 'Baik', pct: 68, color: 'teal' },
        ],
        evaluasiGuru: 'Bagas cukup antusias pada aktivitas motorik namun masih sering terburu-buru sehingga tingkat kesalahan lebih tinggi. Perlu pendampingan ekstra pada modul playdough.'
    },
    {
        id: 'citra',
        name: 'Citra Ayu Lestari',
        initials: 'CA',
        age: 9,
        status: 'Siswa Aktif',
        statusColor: 'teal',
        stats: { today: 5, week: 21, avgTime: 5, accuracy: 91 },
        weeklyChart: [
            { day: 'Sen', value: 5, height: 55, state: 'active' },
            { day: 'Sel', value: 6, height: 65, state: 'active' },
            { day: 'Rab', value: 6, height: 65, state: 'active' },
            { day: 'Kam', value: 9, height: 90, state: 'today' },
            { day: 'Jum', value: 4, height: 40, state: 'faded' },
            { day: 'Sab', value: 0, height: 0, state: 'empty' },
            { day: 'Min', value: 0, height: 0, state: 'empty' },
        ],
        lastActivities: [
            { icon: 'fa-palette', color: 'blue', title: 'Mengenal Warna (TCS3200)', meta: 'Hari Ini &bull; Berhasil', cat: 'Kognitif Warna', time: '3m 50s', errors: 0 },
            { icon: 'fa-shirt', color: 'orange', title: 'Mengancingkan Baju', meta: 'Hari Ini &bull; Berhasil', cat: 'Motorik Halus', time: '4m 20s', errors: 0 },
            { icon: 'fa-spoon', color: 'rose', title: 'Menyusun Alat Makan', meta: 'Kemarin &bull; 1 Kesalahan', cat: 'Life Skills', time: '5m 05s', errors: 1 },
        ],
        skills: [
            { name: 'Mengenal Warna', level: 'Sangat Baik', pct: 93, color: 'teal' },
            { name: 'Aktivitas Motorik Halus', level: 'Sangat Baik', pct: 88, color: 'teal' },
            { name: 'Menyusun Objek Spesifik', level: 'Baik', pct: 75, color: 'teal' },
            { name: 'Koordinasi Tangan (Sensor Tekanan)', level: 'Baik', pct: 80, color: 'blue' },
        ],
        evaluasiGuru: 'Citra konsisten menunjukkan hasil terbaik di kelas pada hampir semua modul. Bisa mulai diarahkan ke tingkat kesulitan yang lebih tinggi.'
    },
    {
        id: 'dimas',
        name: 'Dimas Prakoso',
        initials: 'DP',
        age: 8,
        status: 'Perlu Perhatian',
        statusColor: 'orange',
        stats: { today: 2, week: 9, avgTime: 9, accuracy: 62 },
        weeklyChart: [
            { day: 'Sen', value: 2, height: 20, state: 'active' },
            { day: 'Sel', value: 3, height: 30, state: 'active' },
            { day: 'Rab', value: 1, height: 10, state: 'active' },
            { day: 'Kam', value: 3, height: 30, state: 'today' },
            { day: 'Jum', value: 1, height: 10, state: 'faded' },
            { day: 'Sab', value: 0, height: 0, state: 'empty' },
            { day: 'Min', value: 0, height: 0, state: 'empty' },
        ],
        lastActivities: [
            { icon: 'fa-cookie', color: 'amber', title: 'Membuat Makanan dari Playdough', meta: 'Hari Ini &bull; 3 Kesalahan', cat: 'Motorik Halus', time: '10m 20s', errors: 3 },
            { icon: 'fa-palette', color: 'blue', title: 'Mengenal Warna Primer', meta: 'Kemarin &bull; 2 Kesalahan', cat: 'Kognitif Warna', time: '8m 15s', errors: 2 },
            { icon: 'fa-carrot', color: 'emerald', title: 'Memotong Buah dan Sayur Mainan', meta: '3 Hari Lalu &bull; Selesai Lama', cat: 'Motorik Halus', time: '11m 00s', errors: 4 },
        ],
        skills: [
            { name: 'Mengenal Warna', level: 'Perlu Latihan', pct: 48, color: 'orange' },
            { name: 'Aktivitas Motorik Halus', level: 'Perlu Latihan', pct: 40, color: 'orange' },
            { name: 'Menyusun Objek Spesifik', level: 'Perlu Latihan', pct: 35, color: 'orange' },
            { name: 'Koordinasi Tangan (Sensor Tekanan)', level: 'Berkembang', pct: 55, color: 'blue' },
        ],
        evaluasiGuru: 'Dimas butuh pendampingan lebih intensif, terutama pada modul kognitif warna dan motorik halus. Frekuensi latihan mingguan juga masih rendah, disarankan menambah sesi.'
    },
    {
        id: 'elena',
        name: 'Elena Putri Maharani',
        initials: 'EM',
        age: 7,
        status: 'Siswa Aktif',
        statusColor: 'teal',
        stats: { today: 4, week: 17, avgTime: 6, accuracy: 80 },
        weeklyChart: [
            { day: 'Sen', value: 4, height: 45, state: 'active' },
            { day: 'Sel', value: 4, height: 45, state: 'active' },
            { day: 'Rab', value: 5, height: 55, state: 'active' },
            { day: 'Kam', value: 6, height: 65, state: 'today' },
            { day: 'Jum', value: 2, height: 20, state: 'faded' },
            { day: 'Sab', value: 0, height: 0, state: 'empty' },
            { day: 'Min', value: 0, height: 0, state: 'empty' },
        ],
        lastActivities: [
            { icon: 'fa-shirt', color: 'orange', title: 'Mengancingkan Baju', meta: 'Hari Ini &bull; 1 Kesalahan', cat: 'Motorik Halus', time: '6m 30s', errors: 1 },
            { icon: 'fa-spoon', color: 'rose', title: 'Menyusun Alat Makan', meta: 'Kemarin &bull; Berhasil', cat: 'Life Skills', time: '4m 50s', errors: 0 },
            { icon: 'fa-palette', color: 'blue', title: 'Mengenal Warna (TCS3200)', meta: '2 Hari Lalu &bull; 1 Kesalahan', cat: 'Kognitif Warna', time: '5m 20s', errors: 1 },
        ],
        skills: [
            { name: 'Mengenal Warna', level: 'Baik', pct: 76, color: 'teal' },
            { name: 'Aktivitas Motorik Halus', level: 'Baik', pct: 74, color: 'teal' },
            { name: 'Menyusun Objek Spesifik', level: 'Berkembang', pct: 55, color: 'blue' },
            { name: 'Koordinasi Tangan (Sensor Tekanan)', level: 'Baik', pct: 70, color: 'teal' },
        ],
        evaluasiGuru: 'Elena menunjukkan perkembangan yang stabil di semua modul. Konsistensi latihan hariannya perlu dipertahankan.'
    },
];

// Enrich studentsData with fullHistory, mostPlayed, monthlyChart, and activityProgress
const allDummyActivities = [
    { icon: 'fa-spoon', color: 'rose', title: 'Menyusun Alat Makan', cat: 'Life Skills' },
    { icon: 'fa-palette', color: 'blue', title: 'Mengenal Warna Primer', cat: 'Kognitif Warna' },
    { icon: 'fa-shirt', color: 'orange', title: 'Mengancingkan Baju', cat: 'Motorik Halus' },
    { icon: 'fa-cookie', color: 'amber', title: 'Membuat Makanan dari Playdough', cat: 'Motorik Halus' },
    { icon: 'fa-carrot', color: 'emerald', title: 'Memotong Buah dan Sayur Mainan', cat: 'Motorik Halus' }
];

// ---------------------------------------------------------
// DATA: REKOMENDASI KARIER/VOKASIONAL PER PERMAINAN
// Memetakan setiap permainan ke jalur karier yang relevan
// ---------------------------------------------------------
const vocationalInsights = {
    'Menyusun Alat Makan': {
        icon: 'fa-spoon',
        iconBg: 'bg-rose-50',
        iconColor: 'text-rose-500',
        accentColor: '#f43f5e',
        category: 'Life Skills & Tata Graha',
        headline: 'Mengarah ke Bidang Tata Graha & Layanan',
        description: 'Kemampuan menyusun dan mengelola peralatan makan melatih kerapian, kedisiplinan, dan pemahaman prosedur kerja — fondasi kuat untuk bidang tata graha dan layanan.',
        skills: [
            { label: 'Koordinasi tangan-mata', icon: 'fa-hand' },
            { label: 'Ketelitian & urutan kerja', icon: 'fa-list-ol' },
            { label: 'Kebersihan & kerapian', icon: 'fa-broom' }
        ],
        careers: [
            { name: 'Tatagrahita (Housekeeping)', icon: 'fa-bed', color: 'bg-rose-100 text-rose-700', desc: 'Menata kamar, merapikan tempat tidur, menyusun peralatan' },
            { name: 'Pramusaji / Pelayan Meja', icon: 'fa-utensils', color: 'bg-orange-100 text-orange-700', desc: 'Menyusun meja makan, melayani tamu di restoran' },
            { name: 'Asisten Dapur', icon: 'fa-kitchen-set', color: 'bg-amber-100 text-amber-700', desc: 'Menyiapkan dan membereskan peralatan masak' }
        ]
    },
    'Mengenal Warna Primer': {
        icon: 'fa-palette',
        iconBg: 'bg-blue-50',
        iconColor: 'text-blue-500',
        accentColor: '#3b82f6',
        category: 'Kognitif Warna & Kreativitas',
        headline: 'Mengarah ke Bidang Seni, Kerajinan & Produksi',
        description: 'Kemampuan membedakan dan mengenali warna membuka peluang di bidang yang membutuhkan kepekaan visual — dari kerajinan tangan hingga industri kreatif sederhana.',
        skills: [
            { label: 'Diskriminasi visual warna', icon: 'fa-eye' },
            { label: 'Konsentrasi & fokus', icon: 'fa-brain' },
            { label: 'Kreativitas & estetika', icon: 'fa-star' }
        ],
        careers: [
            { name: 'Pengrajin / Kerajinan Tangan', icon: 'fa-scissors', color: 'bg-blue-100 text-blue-700', desc: 'Membuat produk kerajinan, memilih bahan berdasar warna' },
            { name: 'Sortir Produk di Pabrik', icon: 'fa-boxes-stacked', color: 'bg-indigo-100 text-indigo-700', desc: 'Memilah dan mengklasifikasi produk berdasar warna/kode' },
            { name: 'Asisten Percetakan / Sablon', icon: 'fa-print', color: 'bg-violet-100 text-violet-700', desc: 'Membantu proses pewarnaan dan kontrol kualitas visual' }
        ]
    },
    'Mengancingkan Baju': {
        icon: 'fa-shirt',
        iconBg: 'bg-orange-50',
        iconColor: 'text-orange-500',
        accentColor: '#f97316',
        category: 'Motorik Halus & Busana',
        headline: 'Mengarah ke Bidang Tata Busana & Laundry',
        description: 'Melatih kemampuan motorik halus jari tangan secara presisi. Keterampilan ini sangat relevan untuk pekerjaan di bidang busana, laundry, dan penanganan tekstil.',
        skills: [
            { label: 'Motorik halus jari', icon: 'fa-hand-sparkles' },
            { label: 'Kesabaran & persistensi', icon: 'fa-hourglass-half' },
            { label: 'Memahami urutan prosedur', icon: 'fa-arrow-down-1-9' }
        ],
        careers: [
            { name: 'Tata Busana (Menjahit)', icon: 'fa-shirt', color: 'bg-orange-100 text-orange-700', desc: 'Menjahit, memasang kancing, mengelim pakaian' },
            { name: 'Laundry & Setrika', icon: 'fa-jug-detergent', color: 'bg-yellow-100 text-yellow-700', desc: 'Mencuci, menyetrika, dan melipat pakaian' },
            { name: 'Asisten Toko Pakaian', icon: 'fa-tags', color: 'bg-amber-100 text-amber-700', desc: 'Melipat, menata, dan merapikan stok pakaian' }
        ]
    },
    'Membuat Makanan dari Playdough': {
        icon: 'fa-cookie',
        iconBg: 'bg-amber-50',
        iconColor: 'text-amber-600',
        accentColor: '#d97706',
        category: 'Motorik Halus & Kuliner',
        headline: 'Mengarah ke Bidang Tata Boga & Produksi Makanan',
        description: 'Simulasi membentuk dan menyajikan makanan melatih kreativitas, koordinasi tangan, dan pemahaman bentuk — keterampilan inti di bidang tata boga dan produksi makanan.',
        skills: [
            { label: 'Koordinasi tangan & kreasi bentuk', icon: 'fa-hands' },
            { label: 'Higienis & kehati-hatian', icon: 'fa-shield-halved' },
            { label: 'Imajinasi & kreativitas kuliner', icon: 'fa-lightbulb' }
        ],
        careers: [
            { name: 'Tata Boga (Asisten Koki)', icon: 'fa-chef-hat', color: 'bg-amber-100 text-amber-700', desc: 'Membantu menyiapkan bahan dan menyajikan makanan' },
            { name: 'Pembuatan Roti & Kue', icon: 'fa-cake-candles', color: 'bg-yellow-100 text-yellow-700', desc: 'Menguleni adonan, membentuk, dan mendekorasi kue' },
            { name: 'Katering & Penyajian Makanan', icon: 'fa-plate-wheat', color: 'bg-green-100 text-green-700', desc: 'Menyiapkan dan menyajikan hidangan untuk acara' }
        ]
    },
    'Memotong Buah dan Sayur Mainan': {
        icon: 'fa-carrot',
        iconBg: 'bg-emerald-50',
        iconColor: 'text-emerald-600',
        accentColor: '#059669',
        category: 'Motorik Halus & Pertanian/Kuliner',
        headline: 'Mengarah ke Bidang Tata Boga & Pertanian Sederhana',
        description: 'Melatih kemampuan memotong, memilah, dan memproses bahan makanan. Keterampilan ini relevan untuk pekerjaan di dapur, pasar, atau unit pertanian sederhana.',
        skills: [
            { label: 'Keamanan & kehati-hatian alat', icon: 'fa-shield' },
            { label: 'Klasifikasi & pemilahan bahan', icon: 'fa-layer-group' },
            { label: 'Koordinasi tangan bilateral', icon: 'fa-hands-holding' }
        ],
        careers: [
            { name: 'Tata Boga (Prep Cook)', icon: 'fa-knife-kitchen', color: 'bg-emerald-100 text-emerald-700', desc: 'Menyiapkan bahan makanan, memotong, dan menata dapur' },
            { name: 'Asisten Pasar / Toko Buah', icon: 'fa-store', color: 'bg-teal-100 text-teal-700', desc: 'Memilah, menimbang, dan menyajikan buah & sayur' },
            { name: 'Pertanian / Kebun Sayur', icon: 'fa-seedling', color: 'bg-lime-100 text-lime-700', desc: 'Merawat tanaman, memanen, dan memilah hasil panen' }
        ]
    }
};

studentsData.forEach(s => {
    // Generate extended history
    s.fullHistory = [];
    for (let i = 0; i < 15; i++) {
        let act = allDummyActivities[Math.floor(Math.random() * allDummyActivities.length)];
        let timeMin = 3 + Math.floor(Math.random() * 8);
        let timeSec = Math.floor(Math.random() * 60);
        let errs = Math.floor(Math.random() * 4);
        let dayOffset = Math.floor(i / 3);

        let dateStr = dayOffset === 0 ? 'Hari Ini' : (dayOffset === 1 ? 'Kemarin' : `${dayOffset} Hari Lalu`);
        let meta = `${dateStr} &bull; ${errs === 0 ? 'Berhasil' : errs + ' Kesalahan'}`;
        s.fullHistory.push({ ...act, time: `${timeMin}m ${timeSec < 10 ? '0' : ''}${timeSec}s`, errors: errs, meta, cat: act.cat, dayOffset });
    }

    // Most Played
    s.mostPlayed = allDummyActivities.map(a => ({
        name: a.title,
        count: 5 + Math.floor(Math.random() * 20),
        color: a.color === 'rose' ? 'teal' : (a.color === 'blue' ? 'blue-500' : (a.color === 'orange' ? 'orange-400' : (a.color === 'amber' ? 'green-500' : 'indigo-400')))
    })).sort((a, b) => b.count - a.count);

    // Monthly Chart
    s.monthlyChart = [
        { month: 'Jan', val: 50 + Math.floor(Math.random() * 15) },
        { month: 'Feb', val: 55 + Math.floor(Math.random() * 15) },
        { month: 'Mar', val: 60 + Math.floor(Math.random() * 15) },
        { month: 'Apr', val: 65 + Math.floor(Math.random() * 15) },
        { month: 'Mei', val: 70 + Math.floor(Math.random() * 15) }
    ];
    s.avgAccuracy = Math.floor(s.monthlyChart.reduce((a, b) => a + b.val, 0) / 5);
    s.improvement = s.monthlyChart[4].val - s.monthlyChart[3].val;

    // Activity Progress
    s.activityProgress = {};
    allDummyActivities.forEach(a => {
        // Randomly simulate decreasing time and decreasing errors
        let startT = 7 + Math.random() * 3;
        let startE = 3 + Math.floor(Math.random() * 2);
        s.activityProgress[a.title] = {
            icon: a.icon,
            color: a.color,
            times: Array.from({ length: 5 }, (_, i) => Math.max(2, startT - (i * 0.8) + (Math.random() * 0.5))).map(n => n.toFixed(1)),
            errors: Array.from({ length: 5 }, (_, i) => Math.max(0, startE - i + Math.floor(Math.random() * 2)))
        };
        // For Dimas, simulate slower progress (increasing time and errors)
        if (s.id === 'dimas') {
            s.activityProgress[a.title].times = Array.from({ length: 5 }, (_, i) => Math.max(2, startT + (i * 0.8) + (Math.random() * 0.5))).map(n => n.toFixed(1));
            s.activityProgress[a.title].errors = Array.from({ length: 5 }, (_, i) => Math.max(0, startE + i + Math.floor(Math.random() * 2)));
        }
    });
});

// ---------------------------------------------------------
// 2. AKUN PER ROLE
// ---------------------------------------------------------
const roleAccounts = {
    ortu: { label: 'Bpk/Ibu Wali', initials: 'OT', studentIds: ['rizni'] }, // 1 orang tua = 1 anak
    guru: { label: 'Guru Sarah', initials: 'GS', studentIds: ['rizni', 'bagas', 'citra', 'dimas', 'elena'] },
};

let currentRole = 'ortu';       // 'ortu' | 'guru'
let currentStudentId = null;    // id siswa yang sedang dilihat

function findStudent(id) {
    return studentsData.find(s => s.id === id);
}

// ---------------------------------------------------------
// 3. SETUP SAAT DOM SIAP
// ---------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const loginScreen = document.getElementById('login-screen');
    const mainApp = document.getElementById('main-app');
    const screens = document.querySelectorAll('.screen-section');
    const loginEmail = document.getElementById('login-email');

    // ---------- ROLE SELECTOR (LOGIN) ----------
    window.selectRole = function (role) {
        currentRole = role;
        document.getElementById('role-tab-ortu').classList.toggle('active', role === 'ortu');
        document.getElementById('role-tab-guru').classList.toggle('active', role === 'guru');
        if (loginEmail) {
            loginEmail.value = role === 'guru' ? 'guru@sekolah.id' : 'orangtua@email.id';
        }
        updateRoleVisibility();
    };

    // ---------- NAVIGASI ANTAR SCREEN ----------
    window.navTo = function (screenId) {
        if (screenId === 'logout' || screenId === 'login') {
            mainApp.classList.add('hidden');
            mainApp.classList.remove('flex');
            loginScreen.classList.remove('-translate-y-full', 'opacity-0', 'pointer-events-none');
            currentStudentId = null;
            return;
        }

        if (currentRole === 'guru' && screenId === 'profile') {
            screenId = 'class';
        }

        // Screen "class" (Kelas Saya) hanya relevan untuk guru
        if (screenId === 'class') {
            renderClassOverview();
        } else {
            // Screen per-siswa: pastikan ada siswa terpilih
            if (!currentStudentId) {
                currentStudentId = roleAccounts[currentRole].studentIds[0];
            }
            const student = findStudent(currentStudentId);
            if (screenId === 'dashboard') renderDashboard(student);
            if (screenId === 'history') renderHistory(student);
            if (screenId === 'stats') renderStats(student);
            if (screenId === 'progress') renderProgress(student);
            if (screenId === 'profile') renderProfile(student);
            renderMobileAvatar(student);
        }

        screens.forEach(screen => screen.classList.remove('active'));
        const target = document.getElementById(`screen-${screenId}`);
        if (target) {
            target.classList.add('active');
            updateNavActiveState(screenId);
            document.getElementById('screens-container').scrollTo({ top: 0, behavior: 'smooth' });
        }

        renderSidebarContext();
        triggerBarAnimations();
    };

    // Klik logo -> guru balik ke Kelas Saya, ortu balik ke dashboard anaknya
    window.handleLogoClick = function () {
        navTo(currentRole === 'guru' ? 'class' : 'dashboard');
    };

    // Pilih siswa dari Kelas Saya -> buka dashboard siswa tsb
    window.selectStudent = function (id) {
        currentStudentId = id;
        navTo('dashboard');
    };

    function updateNavActiveState(screenId) {
        let iconMap = {
            'class': ['fa-users'],
            'dashboard': ['fa-house'],
            'history': ['fa-clock-rotate-left'],
            'stats': ['fa-chart-pie', 'fa-star'],
            'progress': ['fa-chart-line'],
            'profile': ['fa-user', 'fa-child-reaching']
        };
        const targetIcons = iconMap[screenId] || [];

        document.querySelectorAll('.bottom-nav-item').forEach(item => {
            item.classList.remove('active');
            const icon = item.querySelector('i');
            if (icon) {
                targetIcons.forEach(cls => {
                    if (icon.classList.contains(cls)) item.classList.add('active');
                });
            }
        });

        document.querySelectorAll('.sidebar-item').forEach(item => {
            item.classList.remove('active');
            const attr = item.getAttribute('onclick');
            if (attr && attr.includes(`navTo('${screenId}')`)) item.classList.add('active');
        });

        // Toggle tombol "back to class" di header mobile
        const backBtn = document.getElementById('mobile-back-class');
        if (backBtn) {
            const showBack = currentRole === 'guru' && screenId !== 'class';
            backBtn.classList.toggle('hidden', !showBack);
            backBtn.classList.toggle('flex', showBack);
        }
    }

    // ---------- LOGIN FORM ----------
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = document.getElementById('btn-login');
            const ogHtml = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin text-xl"></i>';
            btn.disabled = true;

            setTimeout(() => {
                loginScreen.classList.add('-translate-y-full', 'opacity-0', 'pointer-events-none');
                setTimeout(() => {
                    mainApp.classList.remove('hidden');
                    mainApp.classList.add('flex');
                    btn.innerHTML = ogHtml;
                    btn.disabled = false;

                    currentStudentId = null; // reset, biar default siswa pertama role ini
                    renderSidebarAccount();
                    updateRoleVisibility();

                    // Guru landing di Kelas Saya, Orang Tua langsung ke dashboard anaknya
                    navTo(currentRole === 'guru' ? 'class' : 'dashboard');
                }, 300);
            }, 800);
        });
    }

    // Re-init default role tab state
    selectRole('ortu');
});

window.mobileAvatarClick = function () {
    if (currentRole === 'guru') {
        navTo('class');
    } else {
        navTo('profile');
    }
};

function updateRoleVisibility() {
    const hideProfile = currentRole === 'guru';
    const sidebarUserSection = document.getElementById('sidebar-user-section');
    const bottomProfileBtn = document.getElementById('bottom-profile-btn');

    if (sidebarUserSection) sidebarUserSection.classList.toggle('hidden', hideProfile);
    if (bottomProfileBtn) bottomProfileBtn.classList.toggle('hidden', hideProfile);
}

// ---------------------------------------------------------
// 4. RENDER: SIDEBAR (account card + context guru)
// ---------------------------------------------------------
function renderSidebarAccount() {
    const el = document.getElementById('sidebar-account');
    if (!el) return;
    const acc = roleAccounts[currentRole];
    el.innerHTML = `
        <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-teal text-white flex items-center justify-center font-bold">${acc.initials}</div>
            <div>
                <p class="text-sm font-bold text-dark leading-tight">${acc.label}</p>
                <p class="text-xs text-gray-dark">Keluar Akun</p>
            </div>
        </div>
        <i class="fa-solid fa-right-from-bracket text-gray-dark"></i>
    `;
}

function renderSidebarContext() {
    const el = document.getElementById('sidebar-context');
    if (!el) return;

    if (currentRole !== 'guru') {
        el.innerHTML = '';
        return;
    }

    const student = currentStudentId ? findStudent(currentStudentId) : null;
    el.innerHTML = `
        <button onclick="navTo('class')"
            class="w-full flex items-center gap-3 bg-teal-light text-teal-dark font-bold px-4 py-3 rounded-xl mb-3 hover:bg-teal/10 transition-colors">
            <i class="fa-solid fa-users"></i> Kelas Saya
        </button>
        ${student ? `
        <div class="bg-silver-light rounded-xl px-3 py-2.5 mb-2 border border-silver-dark">
            <p class="text-[10px] font-bold text-gray uppercase tracking-wider mb-0.5">Sedang Melihat</p>
            <p class="text-sm font-bold text-dark truncate">${student.name}</p>
        </div>` : ''}
    `;
}

// ---------------------------------------------------------
// 5. RENDER: KELAS SAYA (class overview, guru only)
// ---------------------------------------------------------
function renderClassOverview() {
    const grid = document.getElementById('class-grid');
    if (!grid) return;
    const ids = roleAccounts.guru.studentIds;

    grid.innerHTML = ids.map(id => {
        const s = findStudent(id);
        const badgeClass = s.statusColor === 'orange'
            ? 'bg-orange-100 text-orange-600'
            : 'bg-teal-light text-teal-dark';
        return `
        <div class="bg-white p-5 rounded-3xl shadow-card elevate-hover cursor-pointer" onclick="selectStudent('${s.id}')">
            <div class="flex items-center gap-3 mb-4">
                <div class="w-12 h-12 rounded-full bg-teal text-white flex items-center justify-center font-bold flex-shrink-0">${s.initials}</div>
                <div class="min-w-0">
                    <h3 class="font-bold text-dark truncate">${s.name}</h3>
                    <span class="inline-block text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full mt-1 ${badgeClass}">${s.status}</span>
                </div>
            </div>
            <div class="grid grid-cols-3 gap-2 text-center mb-4">
                <div>
                    <p class="text-lg font-black text-dark">${s.stats.accuracy}%</p>
                    <p class="text-[10px] text-gray-dark font-semibold uppercase">Akurasi</p>
                </div>
                <div>
                    <p class="text-lg font-black text-dark">${s.stats.week}</p>
                    <p class="text-[10px] text-gray-dark font-semibold uppercase">Minggu Ini</p>
                </div>
                <div>
                    <p class="text-lg font-black text-dark">${s.stats.avgTime}m</p>
                    <p class="text-[10px] text-gray-dark font-semibold uppercase">Rata Waktu</p>
                </div>
            </div>
            <div class="w-full bg-silver rounded-full h-2 overflow-hidden mb-4">
                <div class="h-full rounded-full ${s.statusColor === 'orange' ? 'bg-orange-400' : 'bg-teal'}" style="width:${s.stats.accuracy}%"></div>
            </div>
            <button class="w-full text-teal font-bold text-sm py-2 rounded-xl bg-teal-light hover:bg-teal/20 transition-colors">
                Lihat Detail <i class="fa-solid fa-arrow-right ml-1"></i>
            </button>
        </div>`;
    }).join('');
}

// ---------------------------------------------------------
// 6. RENDER: DASHBOARD (Ringkasan)
// ---------------------------------------------------------
function renderDashboard(student) {
    setText('db-subtitle-name', firstName(student.name));
    setText('db-student-name', student.name);
    setText('db-student-status', student.status);
    setText('db-stat-today', student.stats.today);
    setText('db-stat-week', student.stats.week);
    setText('db-stat-avgtime', student.stats.avgTime);
    setText('db-stat-accuracy', student.stats.accuracy);

    // Weekly chart
    const chart = document.getElementById('db-chart');
    if (chart) {
        chart.innerHTML = student.weeklyChart.map(d => {
            if (d.state === 'empty') {
                return `
                <div class="flex flex-col items-center gap-2 w-full h-full justify-end opacity-20">
                    <div class="w-full max-w-[30px] rounded-t bg-silver" style="height:0%"></div>
                    <span class="text-[10px] font-bold text-gray-dark uppercase">${d.day}</span>
                </div>`;
            }
            if (d.state === 'faded') {
                return `
                <div class="flex flex-col items-center gap-2 w-full h-full justify-end group opacity-50">
                    <div class="w-full max-w-[30px] rounded-t bg-silver transition-transform group-hover:scale-y-105 origin-bottom relative" style="height:${d.height}%"></div>
                    <span class="text-[10px] font-bold text-gray-dark uppercase">${d.day}</span>
                </div>`;
            }
            const labelClass = d.state === 'today'
                ? 'text-[10px] font-bold text-teal border-b-2 border-teal pb-1 uppercase'
                : 'text-[10px] font-bold text-gray-dark uppercase';
            return `
            <div class="flex flex-col items-center gap-2 w-full h-full justify-end group">
                <div class="w-full max-w-[30px] rounded-t bg-teal transition-transform group-hover:scale-y-105 origin-bottom relative" style="height:${d.height}%">
                    <div class="absolute -top-7 left-1/2 transform -translate-x-1/2 bg-dark text-white text-[10px] font-bold py-1 px-1.5 rounded opacity-0 group-hover:opacity-100">${d.value}</div>
                </div>
                <span class="${labelClass}">${d.day}</span>
            </div>`;
        }).join('');
    }

    // Last activities
    const list = document.getElementById('db-activities-list');
    if (list) {
        list.innerHTML = student.lastActivities.map(a => `
            <div class="flex items-center justify-between p-3 rounded-2xl bg-silver-light hover:bg-silver transition-colors">
                <div class="flex items-center gap-4">
                    <div class="bg-${a.color}-100 text-${a.color}-500 w-10 h-10 rounded-xl flex justify-center items-center font-bold text-sm shadow-sm">
                        <i class="fa-solid ${a.icon}"></i>
                    </div>
                    <div>
                        <h4 class="font-bold text-dark text-sm">${a.title}</h4>
                        <p class="text-[11px] text-gray-dark font-medium mt-0.5">${a.meta}</p>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// ---------------------------------------------------------
// 7. RENDER: RIWAYAT LATIHAN (History)
// ---------------------------------------------------------
function renderHistory(student, categoryFilter = 'all', showAll = false) {
    setText('hist-student-name', firstName(student.name));
    const container = document.getElementById('history-list');
    if (!container) return;

    let items = student.fullHistory;
    if (categoryFilter !== 'all') {
        items = items.filter(i => i.cat === categoryFilter);
    }

    // pagination
    const initialCount = 4;
    const isLoadMore = items.length > initialCount && !showAll;
    const displayItems = isLoadMore ? items.slice(0, initialCount) : items;

    // grouping
    const groups = [];
    displayItems.forEach(item => {
        let label = item.dayOffset === 0 ? 'Hari Ini' : (item.dayOffset === 1 ? 'Kemarin' : `${item.dayOffset} Hari Lalu`);
        let group = groups.find(g => g.label === label);
        if (!group) {
            group = { label, items: [] };
            groups.push(group);
        }
        group.items.push(item);
    });

    const itemHtml = (a) => {
        const ok = a.errors === 0;
        const borderColor = ok ? 'border-l-green-400' : 'border-l-orange-400';
        const badge = ok
            ? `<div class="bg-green-100 text-green-700 font-bold px-4 py-2 rounded-xl text-xs"><i class="fa-solid fa-check mr-1"></i>0 Kesalahan</div>`
            : `<div class="bg-orange-100 text-orange-700 font-bold px-4 py-2 rounded-xl text-xs"><i class="fa-solid fa-exclamation-triangle mr-1"></i>${a.errors} Kesalahan</div>`;
        return `
        <div class="p-4 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-silver-light transition-colors relative border-l-4 ${borderColor}">
            <div class="flex items-center gap-4 pl-2">
                <div class="w-12 h-12 bg-${a.color}-50 text-${a.color}-500 rounded-xl flex-center flex-shrink-0 font-bold">
                    <i class="fa-solid ${a.icon} text-xl"></i>
                </div>
                <div>
                    <h4 class="font-bold text-dark text-lg md:text-md">${a.title}</h4>
                    <p class="text-sm font-semibold text-gray-dark mt-1">Kategori: ${a.cat}</p>
                </div>
            </div>
            <div class="flex items-center justify-between gap-6 w-full md:w-auto border-t border-silver md:border-0 pt-4 md:pt-0">
                <div class="text-left md:text-right">
                    <p class="text-sm font-black text-dark"><i class="fa-regular fa-clock text-gray mr-1"></i> ${a.time}</p>
                </div>
                ${badge}
            </div>
        </div>`;
    };

    container.innerHTML = groups.map(g => `
        <div class="bg-silver-light px-6 py-3 border-b border-t border-silver shadow-inner">
            <h3 class="text-xs font-black text-gray uppercase tracking-widest">${g.label}</h3>
        </div>
        <div class="divide-y divide-silver">
            ${g.items.map(itemHtml).join('')}
        </div>
    `).join('');

    if (isLoadMore) {
        container.innerHTML += `
            <div class="p-4 text-center border-t border-silver bg-white" id="history-load-more-container">
                <button onclick="loadMoreHistory()" class="text-teal font-bold hover:underline py-2" id="history-load-more-btn">Muat Lebih Banyak...</button>
            </div>
        `;
    }
}

window.filterHistory = function () {
    const filter = document.getElementById('history-filter').value;
    const student = findStudent(currentStudentId);
    if (student) renderHistory(student, filter, false);
};

window.loadMoreHistory = function () {
    const btn = document.getElementById('history-load-more-btn');
    if (btn) {
        btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Memuat...';
        setTimeout(() => {
            const filter = document.getElementById('history-filter').value;
            const student = findStudent(currentStudentId);
            if (student) renderHistory(student, filter, true);
        }, 600);
    }
};

// ---------------------------------------------------------
// 8. RENDER: STATS & PROGRESS
// ---------------------------------------------------------
function renderStats(student) {
    setText('stats-student-name', firstName(student.name));

    // Render Most Played (clickable bars with vocational insight)
    const mostPlayedContainer = document.getElementById('stats-most-played');
    if (mostPlayedContainer) {
        mostPlayedContainer.innerHTML = student.mostPlayed.map((mp, idx) => {
            const widthPct = Math.min(100, (mp.count / student.mostPlayed[0].count) * 100);
            const voc = vocationalInsights[mp.name];
            const rank = idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : `#${idx + 1}`));
            return `
            <div class="relative w-full group cursor-pointer rounded-2xl p-3 -mx-3 hover:bg-silver-light transition-all duration-200 hover:shadow-soft"
                onclick="showVocationalModal('${mp.name.replace(/'/g, "\\'")}')"
                title="Klik untuk melihat rekomendasi karier">
                <div class="flex justify-between items-center text-sm font-bold text-dark mb-2">
                    <span class="flex items-center gap-2">
                        <span class="text-base leading-none">${rank}</span>
                        <span class="truncate max-w-[180px]">${mp.name}</span>
                        ${voc ? `<i class="fa-solid fa-briefcase text-[10px] text-gray opacity-60 group-hover:opacity-100 group-hover:text-teal transition-all"></i>` : ''}
                    </span>
                    <span class="flex items-center gap-1.5 flex-shrink-0">
                        <span>${mp.count}x</span>
                        <i class="fa-solid fa-chevron-right text-[10px] text-gray opacity-40 group-hover:opacity-100 group-hover:text-teal group-hover:translate-x-0.5 transition-all"></i>
                    </span>
                </div>
                <div class="w-full bg-silver rounded-full h-3.5 overflow-hidden">
                    <div class="bg-${mp.color} h-full rounded-full transition-all duration-300 group-hover:brightness-90" style="width: ${widthPct}%"></div>
                </div>
                ${voc ? `<p class="text-[10px] text-gray font-medium mt-1.5 group-hover:text-teal-dark transition-colors">${voc.headline}</p>` : ''}
            </div>
        `;
        }).join('');
    }

    // Render Monthly Chart
    const monthlyContainer = document.getElementById('stats-monthly-chart-container');
    if (monthlyContainer) {
        const maxVal = Math.max(...student.monthlyChart.map(m => m.val));
        const pointsHtml = student.monthlyChart.map((m, i) => {
            const isLast = i === student.monthlyChart.length - 1;
            const height = (m.val / maxVal) * 90;
            return `
            <div class="flex flex-col items-center relative" style="height: 100%; justify-content: flex-end;">
                <div class="w-3 h-3 bg-white ${isLast ? 'border-4 border-teal scale-125' : ''} rounded-full relative z-10 shadow-lg transform" style="margin-bottom: ${height}px"></div>
                <span class="absolute top-full mt-3 text-xs font-bold uppercase tracking-wider ${isLast ? 'text-teal-light border-b border-white pb-1' : ''}">${m.month}</span>
            </div>`;
        }).join('');

        // Generate SVG Path dynamically
        const w = 370, h = 90; // rough dimensions for viewBox logic
        const xStep = w / 4;
        const pathData = student.monthlyChart.map((m, i) => {
            const px = 10 + i * xStep;
            const py = 100 - ((m.val / maxVal) * 90);
            return (i === 0 ? 'M ' : ' L ') + px + ' ' + py;
        }).join('');

        monthlyContainer.innerHTML = `
            ${pointsHtml}
            <svg class="absolute inset-0 h-full w-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 380 120">
                <path d="${pathData}" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="3" />
            </svg>
        `;
        // Make chart clickable
        monthlyContainer.style.cursor = 'pointer';
        monthlyContainer.title = 'Klik untuk melihat analisis';
        monthlyContainer.onclick = () => {
            const isUp = student.improvement >= 0;
            const minVal = Math.min(...student.monthlyChart.map(m => m.val));
            const maxMonthVal = Math.max(...student.monthlyChart.map(m => m.val));
            const insightText = `Dalam 5 bulan terakhir (Jan–Mei), akurasi ${firstName(student.name)} berkisar antara ${minVal}% hingga ${maxMonthVal}%. Rata-rata bulanannya adalah ${student.avgAccuracy}%. ${isUp ? 'Tren terus meningkat, menunjukkan bahwa anak semakin memahami materi dengan baik. Pertahankan rutinitas latihan yang sudah ada!' : 'Terjadi sedikit penurunan di bulan terakhir. Disarankan untuk mengintensifkan latihan dan memberikan lebih banyak dorongan.'}  `;
            showInsightModal({
                title: 'Progress Bulanan',
                subtitle: `Rata-rata akurasi: ${student.avgAccuracy}%`,
                text: insightText,
                icon: 'fa-chart-line',
                iconBg: 'bg-teal-light',
                iconColor: 'text-teal',
                badge: isUp ? `<i class="fa-solid fa-arrow-trend-up"></i> +${student.improvement}% bulan ini` : `<i class="fa-solid fa-arrow-trend-down"></i> ${student.improvement}% bulan ini`,
                badgeClass: isUp ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            });
        };
    }

    setText('stats-avg-accuracy', student.avgAccuracy + '%');

    const impEl = document.getElementById('stats-improvement');
    const impLabel = document.getElementById('stats-improvement-label');
    if (impEl && impLabel) {
        if (student.improvement >= 0) {
            impEl.textContent = '+' + student.improvement + '%';
            impEl.className = 'text-2xl font-black text-green-300';
            impLabel.innerHTML = 'Peningkatan (Terbaru)';
        } else {
            impEl.textContent = student.improvement + '%';
            impEl.className = 'text-2xl font-black text-orange-300';
            impLabel.innerHTML = 'Penurunan (Terbaru)';
        }
    }
}

function renderProgress(student) {
    setText('progress-student-name', firstName(student.name));

    // Populate Dropdown
    const filterDropdown = document.getElementById('progress-filter');
    if (filterDropdown) {
        const activities = Object.keys(student.activityProgress);
        filterDropdown.innerHTML = activities.map(a => `<option value="${a}">${a}</option>`).join('');
        // trigger render detail
        renderProgressDetail();
    }
}

window.renderProgressDetail = function () {
    const student = findStudent(currentStudentId);
    if (!student) return;

    const filter = document.getElementById('progress-filter').value;
    const progressData = student.activityProgress[filter];
    if (!progressData) return;

    const container = document.getElementById('progress-detail-container');
    if (!container) return;

    const times = progressData.times.map(Number);
    const errors = progressData.errors.map(Number);

    const isTimeImproving = times[times.length - 1] <= times[0];
    const isErrorImproving = errors[errors.length - 1] <= errors[0];

    // Build bars for time
    const maxTime = Math.max(...times) * 1.2;
    const timeBars = times.map(t => {
        const pct = (t / maxTime) * 100;
        return `
            <div class="w-full bg-blue-300 rounded-t relative" style="height: ${pct}%">
                <span class="absolute -top-5 left-1/2 transform -translate-x-1/2 text-[10px] font-bold text-gray-dark">${t}m</span>
            </div>
        `;
    }).join('');

    // Build bars for errors
    const maxErr = Math.max(...errors, 1) * 1.2;
    const errBars = errors.map(e => {
        const pct = (e / maxErr) * 100;
        const color = e > 1 ? 'bg-orange-300' : 'bg-green-400';
        return `
            <div class="w-full ${color} rounded-t relative" style="height: ${pct}%">
                <span class="absolute -top-5 left-1/2 transform -translate-x-1/2 text-[10px] font-bold text-gray-dark">${e}x</span>
            </div>
        `;
    }).join('');

    container.innerHTML = `
        <div class="flex items-center gap-4 mb-8">
            <div class="w-14 h-14 bg-${progressData.color}-100 text-${progressData.color}-500 rounded-2xl flex items-center justify-center text-2xl">
                <i class="fa-solid ${progressData.icon}"></i>
            </div>
            <div>
                <h3 class="text-xl font-bold text-dark">Data Aktivitas: ${filter}</h3>
                <p class="text-sm font-medium text-gray-dark">Berdasarkan 5x sesi percobaan terakhir.</p>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <!-- Waktu Penyelesaian -->
            <div>
                <h4 class="font-bold text-sm text-dark mb-4 flex items-center gap-2">
                    <i class="fa-regular fa-clock text-teal"></i> Waktu Penyelesaian (Menit)
                </h4>
                <div class="h-40 flex items-end justify-between px-2 gap-2 relative border-b border-silver pb-2 cursor-pointer rounded-t-xl hover:bg-silver-light transition-colors group"
                    title="Klik untuk melihat analisis"
                    onclick="showInsightModal({ title: 'Analisis Waktu Penyelesaian', subtitle: 'Aktivitas: ${filter}', text: 'Berdasarkan 5 sesi latihan terakhir, waktu pengerjaan ${filter} oleh ${firstName(student.name)} dimulai dari ${times[0]} menit dan terakhir tercatat ${times[times.length-1]} menit. ${isTimeImproving ? 'Anak berhasil mempercepat waktu pengerjaannya — ini adalah tanda perkembangan kemampuan motorik dan kognitif yang baik!' : 'Waktu pengerjaan cenderung melambat. Mungkin tingkat kesulitan perlu disesuaikan, atau anak membutuhkan istirahat lebih.'}', icon: 'fa-stopwatch', iconBg: 'bg-blue-50', iconColor: 'text-blue-500', badge: '${isTimeImproving ? '\u2191 Semakin Cepat' : '\u2193 Melambat'}', badgeClass: '${isTimeImproving ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}' })">
                    <div class="absolute inset-x-0 bottom-1/2 border-b border-dashed border-silver -z-10"></div>
                    ${timeBars}
                </div>
                <div class="flex justify-between px-2 mt-2">
                    <span class="text-[10px] font-bold text-gray uppercase">Awal</span>
                    <span class="text-[10px] font-bold text-gray uppercase">Terbaru</span>
                </div>
                <p class="text-xs font-semibold ${isTimeImproving ? 'text-green-600 bg-green-50 border-green-100' : 'text-red-600 bg-red-50 border-red-100'} mt-4 p-2 rounded-lg text-center border">
                    <i class="fa-solid ${isTimeImproving ? 'fa-arrow-trend-up' : 'fa-arrow-trend-down'} mr-1"></i> Waktu penyelesaian semakin ${isTimeImproving ? 'cepat' : 'lambat'}.
                </p>
            </div>

            <!-- Jumlah Kesalahan -->
            <div>
                <h4 class="font-bold text-sm text-dark mb-4 flex items-center gap-2">
                    <i class="fa-solid fa-triangle-exclamation text-orange-500"></i> Jumlah Kesalahan (Frekuensi)
                </h4>
                <div class="h-40 flex items-end justify-between px-2 gap-2 relative border-b border-silver pb-2 cursor-pointer rounded-t-xl hover:bg-silver-light transition-colors group"
                    title="Klik untuk melihat analisis"
                    onclick="showInsightModal({ title: 'Analisis Jumlah Kesalahan', subtitle: 'Aktivitas: ${filter}', text: 'Selama 5 sesi latihan terakhir pada ${filter}, ${firstName(student.name)} mencatat kesalahan sebanyak ${errors[0]}x di awal dan ${errors[errors.length-1]}x pada sesi terbaru. ${isErrorImproving ? 'Frekuensi kesalahan berkurang — anak semakin teliti dan memahami prosedur kegiatan dengan lebih baik.' : 'Jumlah kesalahan meningkat. Pertimbangkan untuk mengulang instruksi dasar atau memberikan panduan tambahan sebelum sesi latihan.'}', icon: 'fa-triangle-exclamation', iconBg: 'bg-orange-50', iconColor: 'text-orange-500', badge: '${isErrorImproving ? '\u2191 Semakin Teliti' : '\u2193 Lebih Banyak Salah'}', badgeClass: '${isErrorImproving ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}' })">
                    <div class="absolute inset-x-0 bottom-1/2 border-b border-dashed border-silver -z-10"></div>
                    ${errBars}
                </div>
                <div class="flex justify-between px-2 mt-2">
                    <span class="text-[10px] font-bold text-gray uppercase">Awal</span>
                    <span class="text-[10px] font-bold text-gray uppercase">Terbaru</span>
                </div>
                <p class="text-xs font-semibold ${isErrorImproving ? 'text-green-600 bg-green-50 border-green-100' : 'text-red-600 bg-red-50 border-red-100'} mt-4 p-2 rounded-lg text-center border">
                    <i class="fa-solid ${isErrorImproving ? 'fa-arrow-trend-up' : 'fa-arrow-trend-down'} mr-1"></i> Tingkat ketelitian anak ${isErrorImproving ? 'meningkat' : 'menurun'}.
                </p>
            </div>
        </div>
    `;

    // trigger animation specifically for the newly rendered bars
    setTimeout(() => triggerBarAnimations(), 10);
}

// ---------------------------------------------------------
// 9. RENDER: PROFIL
// ---------------------------------------------------------
function renderProfile(student) {
    setText('profile-avatar', student.initials);
    setText('profile-name', student.name);
    setText('profile-status', student.status);
    setText('profile-age', `Usia ${student.age} Tahun`);
    setText('profile-evaluasi', student.evaluasiGuru);

    const badge = document.getElementById('profile-status');
    if (badge) {
        badge.className = student.statusColor === 'orange'
            ? 'inline-block bg-orange-100 text-orange-600 font-bold px-3 py-1 rounded-full text-xs mt-2 border border-orange-200'
            : 'inline-block bg-teal-light text-teal-dark font-bold px-3 py-1 rounded-full text-xs mt-2 border border-teal-200';
    }

    const skillsEl = document.getElementById('profile-skills');
    if (skillsEl) {
        skillsEl.innerHTML = student.skills.map(sk => {
            const barColor = sk.color === 'orange' ? 'bg-orange-400' : (sk.color === 'blue' ? 'bg-blue-400' : 'bg-teal');
            const tagColor = sk.color === 'orange'
                ? 'text-orange-500 bg-orange-100'
                : (sk.color === 'blue' ? 'text-blue-500 bg-blue-100' : 'text-teal bg-teal-light');
            return `
            <div>
                <div class="flex justify-between items-end mb-1">
                    <span class="font-bold text-sm text-dark">${sk.name}</span>
                    <span class="text-xs font-black ${tagColor} px-2 py-0.5 rounded">${sk.level}</span>
                </div>
                <div class="w-full bg-silver rounded-full h-3 overflow-hidden border border-silver-dark">
                    <div class="${barColor} h-full rounded-full" style="width:${sk.pct}%"></div>
                </div>
            </div>`;
        }).join('');
    }
}

// ---------------------------------------------------------
// 10. HELPERS
// ---------------------------------------------------------
function renderMobileAvatar(student) {
    const el = document.getElementById('mobile-avatar');
    if (el) el.textContent = student.initials;
}

function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = value;
}

function firstName(fullName) {
    return fullName.split(' ')[0];
}

function triggerBarAnimations() {
    const activeScreen = document.querySelector('.screen-section.active');
    if (!activeScreen) return;
    const bars = activeScreen.querySelectorAll('.bg-teal, .bg-blue-500, .bg-orange-400, .bg-green-500, .bg-indigo-400, .bg-blue-400');
    bars.forEach(bar => {
        const isHorizontal = bar.parentElement.classList.contains('overflow-hidden') && bar.parentElement.classList.contains('w-full');
        if (isHorizontal) {
            const targetWidth = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.transition = 'width 1s cubic-bezier(0.4, 0, 0.2, 1)';
                bar.style.width = targetWidth;
            }, 50);
        } else {
            const targetHeight = bar.style.height;
            if (targetHeight && targetHeight !== '100%') {
                bar.style.height = '0%';
                setTimeout(() => {
                    bar.style.transition = 'height 1s cubic-bezier(0.4, 0, 0.2, 1)';
                    bar.style.height = targetHeight;
                }, 50);
            }
        }
    });
}

// ---------------------------------------------------------
// 11. INSIGHT MODAL
// ---------------------------------------------------------
window.showInsightModal = function({ title, subtitle, text, icon, iconBg, iconColor, badge, badgeClass }) {
    const modal = document.getElementById('insight-modal');
    const content = document.getElementById('insight-modal-content');
    const iconEl = document.getElementById('insight-modal-icon');
    const iconContainer = document.getElementById('insight-modal-icon-container');
    const badgeEl = document.getElementById('insight-modal-badge');

    document.getElementById('insight-modal-title').textContent = title;
    document.getElementById('insight-modal-subtitle').textContent = subtitle || '';
    document.getElementById('insight-modal-text').textContent = text;

    iconEl.className = 'fa-solid ' + icon + ' ' + iconColor;
    iconContainer.className = 'w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4 ' + iconBg;

    if (badge) {
        badgeEl.innerHTML = badge;
        badgeEl.className = 'mt-4 inline-flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full ' + badgeClass;
    } else {
        badgeEl.innerHTML = '';
        badgeEl.className = '';
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    setTimeout(() => {
        content.classList.remove('scale-95', 'opacity-0');
        content.classList.add('scale-100', 'opacity-100');
    }, 10);
};

window.closeInsightModal = function() {
    const modal = document.getElementById('insight-modal');
    const content = document.getElementById('insight-modal-content');

    content.classList.remove('scale-100', 'opacity-100');
    content.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
        modal.classList.remove('flex');
        modal.classList.add('hidden');
    }, 300);
};

// ---------------------------------------------------------
// 12. VOCATIONAL MODAL (Rekomendasi Karier per Permainan)
// ---------------------------------------------------------
window.showVocationalModal = function(gameName) {
    const voc = vocationalInsights[gameName];
    if (!voc) return;

    const modal = document.getElementById('vocational-modal');
    const content = document.getElementById('vocational-modal-content');

    // Header
    document.getElementById('voc-modal-icon').className = 'fa-solid ' + voc.icon + ' text-2xl ' + voc.iconColor;
    document.getElementById('voc-modal-icon-container').className = 'w-14 h-14 rounded-2xl flex items-center justify-center mb-4 flex-shrink-0 ' + voc.iconBg;
    document.getElementById('voc-modal-category').textContent = voc.category;
    document.getElementById('voc-modal-game-name').textContent = gameName;
    document.getElementById('voc-modal-headline').textContent = voc.headline;
    document.getElementById('voc-modal-description').textContent = voc.description;

    // Skills
    const skillsEl = document.getElementById('voc-modal-skills');
    skillsEl.innerHTML = voc.skills.map(sk => `
        <div class="flex items-center gap-2 text-xs font-semibold text-gray-dark bg-silver-light px-3 py-1.5 rounded-full border border-silver-dark">
            <i class="fa-solid ${sk.icon} text-teal text-[11px]"></i>
            <span>${sk.label}</span>
        </div>
    `).join('');

    // Careers
    const careersEl = document.getElementById('voc-modal-careers');
    careersEl.innerHTML = voc.careers.map((c, i) => `
        <div class="flex items-start gap-3 p-3 rounded-2xl border border-silver hover:bg-silver-light transition-colors">
            <div class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${c.color.split(' ')[0]}">
                <i class="fa-solid ${c.icon} text-sm ${c.color.split(' ')[1]}"></i>
            </div>
            <div class="min-w-0">
                <p class="font-bold text-dark text-sm leading-tight">${c.name}</p>
                <p class="text-xs text-gray-dark font-medium mt-0.5 leading-snug">${c.desc}</p>
            </div>
        </div>
    `).join('');

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    setTimeout(() => {
        content.classList.remove('scale-95', 'opacity-0');
        content.classList.add('scale-100', 'opacity-100');
    }, 10);
};

window.closeVocationalModal = function() {
    const modal = document.getElementById('vocational-modal');
    const content = document.getElementById('vocational-modal-content');

    content.classList.remove('scale-100', 'opacity-100');
    content.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
        modal.classList.remove('flex');
        modal.classList.add('hidden');
    }, 300);
};
