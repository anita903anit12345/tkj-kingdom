// ===================================
// 1. PENGATURAN SUPABASE
// ===================================

const SUPABASE_URL = "https://phdksjjgvifjhfvwrrrh.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_Yhh11Sqhk8QdUX2467iuHg_0-w2OKfK";

let supabaseClient = null;

if (
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("MASUKKAN") &&
  !SUPABASE_ANON_KEY.includes("MASUKKAN")
) {
  supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
  );
}

// ===================================
// 2. MATERI CADANGAN
// Tetap tampil meskipun Supabase
// belum dihubungkan.
// ===================================

const materiCadangan = {
  1: `
    <h2>Pengertian Perangkat Jaringan</h2>
    <p>
      Perangkat jaringan adalah alat yang digunakan untuk
      menghubungkan komputer dengan perangkat lain agar dapat
      saling bertukar data dan berkomunikasi.
    </p>

    <h2>Macam-Macam Perangkat Jaringan</h2>
    <ul>
      <li><b>Router:</b> Menghubungkan dua atau lebih jaringan
      dan menentukan jalur pengiriman data.</li>

      <li><b>Switch:</b> Menghubungkan beberapa perangkat
      dalam satu jaringan lokal (LAN).</li>

      <li><b>Hub:</b> Menghubungkan beberapa perangkat dan
      meneruskan data ke seluruh port yang terhubung.</li>

      <li><b>Access Point:</b> Menyediakan koneksi jaringan
      nirkabel atau Wi-Fi.</li>

      <li><b>Modem:</b> Mengubah sinyal agar perangkat dapat
      terhubung dengan layanan internet.</li>

      <li><b>NIC (Network Interface Card):</b> Komponen yang
      memungkinkan komputer terhubung ke jaringan.</li>

      <li><b>Kabel UTP:</b> Media kabel yang digunakan untuk
      mengirimkan data dalam jaringan.</li>
    </ul>

    <h2>Fungsi Perangkat Jaringan</h2>
    <p>
      Perangkat jaringan berfungsi menghubungkan perangkat,
      mengatur lalu lintas data, memperluas jangkauan jaringan,
      dan membantu komunikasi antarperangkat.
    </p>

    <div class="note">
      <b>Kesimpulan:</b> Setiap perangkat jaringan memiliki
      fungsi berbeda, tetapi saling mendukung agar jaringan
      komputer dapat bekerja dengan baik.
    </div>
  `,

  2: `
    <h2>Pengertian OSI Layer</h2>
    <p>
      OSI (Open Systems Interconnection) merupakan model
      referensi yang menjelaskan proses komunikasi data
      melalui jaringan komputer. Model OSI memiliki tujuh
      lapisan atau layer.
    </p>

    <h2>7 Lapisan OSI</h2>
    <ol>
      <li><b>Physical Layer:</b> Mengirimkan bit melalui media
      fisik seperti kabel dan gelombang radio.</li>

      <li><b>Data Link Layer:</b> Mengatur pengiriman frame
      dan komunikasi pada satu jaringan lokal.</li>

      <li><b>Network Layer:</b> Mengatur alamat logis dan
      menentukan jalur pengiriman paket data.</li>

      <li><b>Transport Layer:</b> Mengatur pengiriman data
      dari satu perangkat ke perangkat lainnya.</li>

      <li><b>Session Layer:</b> Membuat, mengatur, dan
      mengakhiri sesi komunikasi.</li>

      <li><b>Presentation Layer:</b> Mengatur format data,
      penerjemahan, kompresi, dan enkripsi.</li>

      <li><b>Application Layer:</b> Menyediakan layanan
      jaringan yang digunakan aplikasi pengguna.</li>
    </ol>

    <h2>Urutan OSI Layer</h2>
    <p>
      Dari lapisan paling bawah ke atas:
      Physical, Data Link, Network, Transport, Session,
      Presentation, dan Application.
    </p>

    <div class="note">
      <b>Kesimpulan:</b> Model OSI membantu kita memahami
      bagaimana data dikirim dan diterima melalui jaringan
      komputer secara bertahap.
    </div>
  `,

  3: `
    <h2>Pengertian IP Address</h2>
    <p>
      IP Address adalah alamat numerik yang digunakan untuk
      mengidentifikasi perangkat dalam suatu jaringan komputer.
      Alamat ini membantu perangkat saling berkomunikasi.
    </p>

    <h2>Jenis IP Address</h2>
    <ul>
      <li><b>IPv4:</b> Menggunakan alamat sepanjang 32 bit,
      biasanya ditulis dalam empat kelompok angka desimal.</li>

      <li><b>IPv6:</b> Menggunakan alamat sepanjang 128 bit
      dan ditulis dalam bentuk heksadesimal.</li>

      <li><b>IP Private:</b> Digunakan dalam jaringan lokal.</li>

      <li><b>IP Public:</b> Digunakan untuk komunikasi melalui
      jaringan internet.</li>
    </ul>

    <h2>Contoh IPv4</h2>
    <p>192.168.1.10</p>

    <h2>Subnet Mask</h2>
    <p>
      Subnet mask digunakan untuk membedakan bagian network
      dan host pada alamat IPv4.
    </p>

    <h2>Contoh Subnet Mask</h2>
    <p>IP Address: 192.168.1.10/24</p>
    <p>Subnet Mask: 255.255.255.0</p>
    <p>
      Prefix /24 berarti terdapat 24 bit untuk bagian network.
    </p>

    <div class="note">
      <b>Kesimpulan:</b> IP Address merupakan identitas
      perangkat dalam jaringan. Subnet mask membantu
      menentukan bagian network dan host.
    </div>
  `
};

// ===================================
// 3. PINDAH HALAMAN
// ===================================

function showPage(pageId) {
  const selectedPage = document.getElementById(pageId);

  if (!selectedPage) return;

  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  selectedPage.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// ===================================
// 4. TAMPILKAN MATERI CADANGAN
// ===================================

function tampilkanMateriCadangan() {
  document.getElementById("content1").innerHTML =
    materiCadangan[1];

  document.getElementById("content2").innerHTML =
    materiCadangan[2];

  document.getElementById("content3").innerHTML =
    materiCadangan[3];
}

// ===================================
// 5. AMBIL MATERI DARI SUPABASE
// ===================================

async function loadMateri() {
  // Tampilkan materi bawaan terlebih dahulu
  tampilkanMateriCadangan();

  // Jika Supabase belum diatur, gunakan materi bawaan
  if (!supabaseClient) {
    console.log("Supabase belum dikonfigurasi.");
    return;
  }

  const { data, error } = await supabaseClient
    .from("materi_tkj")
    .select("urutan, judul, isi_html")
    .order("urutan", { ascending: true });

  if (error) {
    console.error("Gagal mengambil materi:", error.message);
    return;
  }

  if (!data || data.length === 0) {
    console.log("Belum ada materi di database.");
    return;
  }

  data.forEach(item => {
    const target = document.getElementById(
      "content" + item.urutan
    );

    if (target && item.isi_html) {
      target.innerHTML = item.isi_html;
    }
  });
}

// ===================================
// 6. JALANKAN WEBSITE
// ===================================

loadMateri();
