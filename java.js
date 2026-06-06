// Memastikan gambar yang tidak dimuat secara dinamis memiliki placeholder
document.addEventListener('error', function (event) {
        if (event.target.tagName.toLowerCase() === 'img') {
                event.target.src = 'https://placehold.co/400x400/f4f4f4/2b2b2b?text=Gambar+Produk';
        }
}, true);

// ==========================================
// 1. UTILITAS
// ==========================================
const Toast = {
        show: function (message, type = 'success') {
                const container = document.getElementById('toast-container');
                const toast = document.createElement('div');
                toast.className = `toast ${type}`;
                toast.innerHTML = `
                    <span>${message}</span>
                    <button onclick="this.parentElement.remove()" style="color:white; font-size:1.2rem; background:none; border:none; cursor:pointer;">&times;</button>
                `;
                container.appendChild(toast);
                setTimeout(() => {
                        toast.style.animation = 'fadeOut 0.3s ease forwards';
                        setTimeout(() => toast.remove(), 300);
                }, 3000);
        }
};

const formatRupiah = (number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);
};

// ==========================================
// 2. IMPLEMENTASI 4 PILAR OOP BERDASARKAN UML
// ==========================================

// --- PILAR 1: ABSTRAKSI & ENKAPSULASI ---
// Class User diabstraksikan dan propertinya disembunyikan menggunakan enkapsulasi (private field '#')
class User {
        #id;
        #nama;
        #email;
        #password;

        constructor(id, nama, email, password) {
                // Abstraksi: Mencegah instansiasi class User secara langsung
                if (this.constructor === User) {
                        throw new Error("Abstract class User tidak boleh diinstansiasi secara langsung.");
                }
                // Enkapsulasi: Menginisiasi atribut private
                this.#id = id;
                this.#nama = nama;
                this.#email = email;
                this.#password = password;
        }

        // ==== GETTER DAN SETTER ====
        // Fungsi yang digunakan oleh kelas lain untuk mengambil/mengubah data private
        get id() { return this.#id; }

        get nama() { return this.#nama; }
        set nama(newNama) { this.#nama = newNama; }

        get email() { return this.#email; }
        set email(newEmail) { this.#email = newEmail; }

        get password() { return this.#password; }
        set password(newPassword) { this.#password = newPassword; }
        // ===========================

        // Method yang diwariskan (Inheritance) ke subclass
        login(emailInput, passwordInput) {
                return this.#email === emailInput && this.#password === passwordInput;
        }

        logout() {
                Toast.show(`Sampai jumpa, ${this.nama}!`);
        }

        register() {
                console.log("Fungsi register berjalan sesuai UML");
        }

        // Method abstrak yang WAJIB di-override oleh subclass (Polimorfisme)
        dashboard() {
                throw new Error("Method 'dashboard()' harus diimplementasikan oleh subclass.");
        }

        get role() {
                return "User";
        }
}

// --- PILAR 2: INHERITANCE (PEWARISAN) ---
class Admin extends User {
        constructor(id, nama, email, password) {
                // Memanggil constructor dari class induk (User)
                super(id, nama, email, password);
        }

        // --- PILAR 3: POLIMORFISME (OVERRIDING) ---
        get role() {
                return 'Admin';
        }

        dashboard() {
                // Mengambil nilai nama menggunakan Getter dari class User
                Toast.show(`Selamat datang Admin ${this.nama}`);
                app.navigate('admin');
        }

        // Method spesifik Admin sesuai UML
        kelolaProduk(produk, jumlahTambah) {
                produk.tambahStok(jumlahTambah);
                Toast.show(`Stok ${produk.namaProduk} ditambah ${jumlahTambah}.`);
        }
        lihatPesanan() { }
        balasKomentar() { }
        lihatTotalpendapatan() { }
        lihatRiwayatpesanan() { }
}

// --- PILAR 2: INHERITANCE (PEWARISAN) ---
class Costumer extends User { // Penamaan "Costumer" sesuai di UML
        constructor(id, nama, email, password) {
                super(id, nama, email, password);
                this.keranjang = new Keranjang(id);
        }

        // --- PILAR 3: POLIMORFISME (OVERRIDING) ---
        // Di UI kita butuh mengembalikan string "Customer" agar validasi tampilan berhasil
        get role() {
                return 'Customer';
        }

        dashboard() {
                Toast.show(`Selamat berbelanja, ${this.nama}!`);
                app.navigate('products');
        }

        // Method spesifik Costumer sesuai UML
        lihatProduk() { }

        masukkanKeranjang(produk, size) {
                this.keranjang.tambahProduk(produk, size);
                app.updateCartUI();
        }

        checkout() {
                // Implementasi logika dipanggil saat proses bayar selesai
        }
}

class Kontak {
        constructor(nama, email, pesan) {
                this.idKontak = Date.now(); // tambahan unique id internal
                this.nama = nama;
                this.email = email;
                this.pesan = pesan;
                this.riwayat = [{
                        pengirim: nama,
                        teks: pesan,
                        waktu: new Date().toLocaleDateString('id-ID', { hour: '2-digit', minute: '2-digit' })
                }];
        }

        kirimPesan() {
                Toast.show('Pesan berhasil terkirim!');
        }

        balasPesan(pengirim, teksBalasan) {
                this.riwayat.push({
                        pengirim: pengirim,
                        teks: teksBalasan,
                        waktu: new Date().toLocaleDateString('id-ID', { hour: '2-digit', minute: '2-digit' })
                });
        }
}

// --- TAMBAHAN: CLASS CHATBOT (OOP) ---
class ChatBot {
        static getBalasan(pesan) {
                const teks = pesan.toLowerCase();

                if (teks.includes('halo') || teks.includes('hai') || teks.includes('hy') || teks.includes('pagi') || teks.includes('siang') || teks.includes('malam')) {
                        return "Halo Kak! 👋 Ada yang bisa dibantu? Bot siap melayani pertanyaan seputar harga, stok, atau pengiriman.";
                } else if (teks.includes('harga') || teks.includes('berapa') || teks.includes('pricelist')) {
                        return "Harga produk kami sangat terjangkau, mulai dari Rp 110.000 hingga Rp 250.000. Kakak bisa cek menu 'Produk' untuk detailnya ya! 🏷️";
                } else if (teks.includes('ongkir') || teks.includes('pengiriman') || teks.includes('kirim')) {
                        return "Untuk ongkos kirim: Pulau Jawa Rp 15.000, sedangkan ke Luar Pulau Jawa Rp 30.000 ya Kak. 🚚";
                } else if (teks.includes('stok') || teks.includes('restock') || teks.includes('habis')) {
                        return "Jika ukuran atau produk yang Kakak cari kosong, silakan tunggu balasan Admin manusia kami untuk info restock ya. 📦";
                } else if (teks.includes('diskon') || teks.includes('promo') || teks.includes('kupon')) {
                        return "Psst! 🤫 Kakak bisa pakai kupon PROMO20 (diskon 20%) atau BEBASONGKIR saat checkout lho!";
                } else if (teks.includes('baju') || teks.includes('jaket') || teks.includes('topi') || teks.includes('celana')) {
                        return "Kami menyediakan Baju, Celana, Jaket, Topi, dan Sandal berkualitas. Langsung aja cek menu Produk! 👕👖";
                }

                // Return null jika pertanyaan kompleks, biarkan admin manusia yang membalas.
                return null;
        }
}

// --- INHERITANCE PADA KUPON ---
class Kupon {
        constructor(kodeKupon) {
                this.kodeKupon = kodeKupon;
        }
        // Method dasar yang akan di-override
        hitungPotongan(subtotal, ongkir) {
                return { potonganHarga: 0, potonganOngkir: 0 };
        }
}

class KuponDiskon extends Kupon {
        constructor(kodeKupon, persen) {
                super(kodeKupon); // Inheritance
                this.persen = persen;
                this.deskripsi = `Diskon ${persen}% Produk`;
        }
        // Polimorfisme: Meng-override method hitungPotongan
        hitungPotongan(subtotal, ongkir) {
                return { potonganHarga: subtotal * (this.persen / 100), potonganOngkir: 0 };
        }
}

class KuponGratisOngkir extends Kupon {
        constructor(kodeKupon) {
                super(kodeKupon); // Inheritance
                this.deskripsi = `Gratis Ongkos Kirim`;
        }
        // Polimorfisme
        hitungPotongan(subtotal, ongkir) {
                return { potonganHarga: 0, potonganOngkir: ongkir };
        }
}

class Produk {
        constructor(idProduk, namaProduk, harga, stok, slogan, availableSizes, imgUrl) {
                this.idProduk = idProduk;
                this.namaProduk = namaProduk;
                this.harga = harga;
                this.stok = stok;
                this.slogan = slogan; // Fitur Slogan Produk
                this.availableSizes = availableSizes; // Array ukuran produk
                this.imgUrl = imgUrl;
        }

        tampilProduk() {
                return `${this.namaProduk} - ${formatRupiah(this.harga)}`;
        }

        kurangiStok(jumlah) {
                if (this.stok >= jumlah) {
                        this.stok -= jumlah;
                        return true;
                }
                return false;
        }
        tambahStok(jumlah) {
                this.stok += jumlah;
        }
}

class Keranjang {
        constructor(idKeranjang) {
                this.idKeranjang = idKeranjang;
                this.produk = []; // List objek produk + ukuran (size)
                this.totalHarga = 0;
                this.totalDiskon = 0;
                this.totalAkhir = 0;

                // Tambahan variabel operasional JS
                this.ongkir = 0;
                this.kuponAktif = null;
        }

        checkout() {
                // Di-handle saat transaksi selesai
        }

        hapusProduk(idProduk, size) {
                // Menghapus hanya produk yang ID & Ukurannya Cocok
                this.produk = this.produk.filter(item => !(item.produk.idProduk === idProduk && item.size === size));
                this.jumlahPembelian();
        }

        jumlahPembelian() {
                this.totalHarga = this.produk.reduce((total, item) => total + (item.produk.harga * item.qty), 0);
                let potonganHarga = 0, potonganOngkir = 0;
                if (this.kuponAktif) {
                        const hasilPotongan = this.kuponAktif.hitungPotongan(this.totalHarga, this.ongkir);
                        potonganHarga = hasilPotongan.potonganHarga;
                        potonganOngkir = hasilPotongan.potonganOngkir;
                }
                this.totalDiskon = potonganHarga + potonganOngkir;
                this.totalAkhir = Math.max(0, (this.totalHarga - potonganHarga) + (this.ongkir - potonganOngkir));
        }

        inputKupon(kupon) {
                this.kuponAktif = kupon;
                this.jumlahPembelian();
        }

        TujuanPengiriman(biaya) {
                this.ongkir = parseFloat(biaya);
                this.jumlahPembelian();
        }

        // Fungsi alias tambahan agar JS tetap terhubung mulus dengan UI
        get items() { return this.produk; }
        get subtotal() { return this.totalHarga; }

        tambahProduk(produkObj, size, qty = 1) {
                if (produkObj.stok < qty) { Toast.show('Stok produk tidak mencukupi!', 'error'); return false; }

                // Cek apakah di keranjang sudah ada barang dengan ID dan Ukuran yang SAMA
                const existingItem = this.produk.find(item => item.produk.idProduk === produkObj.idProduk && item.size === size);

                if (existingItem) {
                        if (produkObj.stok < (existingItem.qty + qty)) { Toast.show('Batas stok tercapai!', 'error'); return false; }
                        existingItem.qty += qty;
                } else {
                        this.produk.push({ produk: produkObj, size: size, qty: qty });
                }
                this.jumlahPembelian();
                Toast.show(`${produkObj.namaProduk} (${size}) masuk keranjang.`);
                return true;
        }

        ubahJumlah(idProduk, size, newQty) {
                const item = this.produk.find(item => item.produk.idProduk === idProduk && item.size === size);
                if (item) {
                        if (newQty <= 0) { this.hapusProduk(idProduk, size); }
                        else if (newQty <= item.produk.stok) { item.qty = newQty; }
                        else { Toast.show('Stok maksimal tercapai', 'error'); }
                        this.jumlahPembelian();
                }
        }

        kosongkan() {
                this.produk = []; this.totalHarga = 0; this.ongkir = 0; this.totalDiskon = 0; this.totalAkhir = 0; this.kuponAktif = null;
        }
}

class Checkout {
        constructor(idCheckout, totalAkhir, metodePembayaran, items, pembeli, tujuan) {
                this.idCheckout = idCheckout;
                this.tanggal = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
                this.total = totalAkhir;
                this.metode = metodePembayaran;
                this.items = items;
                this.pembeli = pembeli;
                this.tujuan = tujuan;
        }

        MetodePembayaran(metode) {
                this.metode = metode;
        }

        prosesBayar() {
                Toast.show(`Pembayaran sukses via ${this.metode}! Total: ${formatRupiah(this.total)}`);
                app.addCheckoutHistory({
                        idCheckout: this.idCheckout,
                        tanggal: this.tanggal,
                        metodePembayaran: this.metode,
                        total: this.total,
                        items: this.items,
                        pembeli: this.pembeli,
                        tujuan: this.tujuan
                });
        }
}

// ==========================================
// 3. MAIN APPLICATION LOGIC & STATE
// ==========================================
const app = {
        currentUser: null,
        users: [],
        products: [],
        checkoutHistories: [],
        messages: [],
        kuponTersedia: [],

        // Variabel state untuk keperluan modal
        selectedProductForCart: null,
        selectedSizeValue: null,

        init() {
                // Instansiasi User (menggunakan subclass Costumer dan Admin)
                this.users.push(new Costumer(1, 'Agus Customer', 'user@distro.com', 'user'));
                this.users.push(new Admin(99, 'Raehan Hamdani', 'admin@distro.com', 'admin'));

                // Instansiasi Kupon berdasarkan Inheritance
                this.kuponTersedia.push(new KuponDiskon('PROMO20', 20));
                this.kuponTersedia.push(new KuponGratisOngkir('BEBASONGKIR'));

                // Menambahkan Slogan Unik & Array Ukuran pada setiap produk
                this.products.push(new Produk(101, 'Baju Equaltrev', 140000, 15, 'Gaya kasual yang tak pernah lekang oleh waktu.', ['S', 'M', 'L', 'XL'], 'assets/produkbaju.jpeg'));
                this.products.push(new Produk(102, 'Celana Equaltrev', 120000, 10, 'Bebas bergerak sepanjang hari.', ['28', '29', '30', '31', '32', '33', '34'], 'assets/produk2.jpeg'));
                this.products.push(new Produk(103, 'Jaket Parasut IMAGO', 250000, 5, 'Material tangguh yang siap temani petualanganmu.', ['S', 'M', 'L', 'XL'], 'assets/produk3.jpeg'));
                this.products.push(new Produk(104, 'Jaket IMAGO', 200000, 8, 'Desain modern, tampil keren di segala suasana.', ['S', 'M', 'L', 'XL'], 'assets/produk4.jpeg'));
                this.products.push(new Produk(105, 'Topi Equaltrev', 110000, 20, 'Lengkapi gayamu dengan sentuhan sempurna.', ['All Size'], 'assets/produk5.jpeg'));
                this.products.push(new Produk(106, 'Sendal Rushlight', 180000, 12, 'Langkah jauh lebih ringan dengan pijakan empuk.', ['29', '30', '31', '32', '33', '34'], 'assets/produk6.jpeg'));

                this.setupMobileMenu();
                this.renderProducts();
                this.updateNavUI();
        },

        navigate(sectionId) {
                document.querySelectorAll('.spa-section').forEach(sec => sec.classList.remove('active-section'));
                document.getElementById(sectionId).classList.add('active-section');

                document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
                const activeLink = Array.from(document.querySelectorAll('.nav-link')).find(link => link.getAttribute('onclick').includes(sectionId));
                if (activeLink) activeLink.classList.add('active');

                document.body.classList.remove("show-mobile-menu");
                window.scrollTo(0, 0);

                if (sectionId === 'admin' && (!this.currentUser || this.currentUser.role !== 'Admin')) {
                        Toast.show('Akses Ditolak. Area khusus Admin.', 'error');
                        this.navigate('home');
                }

                if (sectionId === 'admin') this.renderAdminDashboard();
                if (sectionId === 'contact') this.renderCustomerMessages();
                if (sectionId === 'cart') {
                        if (!this.currentUser || this.currentUser.role !== 'Customer') {
                                Toast.show('Silakan login sebagai customer untuk melihat keranjang', 'error');
                                this.navigate('login');
                        } else {
                                this.updateCartUI();
                        }
                }
        },

        renderProducts() {
                const container = document.getElementById('product-list-container');
                container.innerHTML = '';

                this.products.forEach(p => {
                        const li = document.createElement('div');
                        li.className = 'menu-item';
                        // Kita menaruh p.slogan di dalam p.text dan menambahkan pilihan ukuran
                        li.innerHTML = `
                        <img src="${p.imgUrl}" alt="${p.namaProduk}" class="menu-image" onerror="this.src='https://placehold.co/400x400/f4f4f4/2b2b2b?text=${p.namaProduk.replace(/ /g, '+')}'">
                        <h3 class="name">${p.namaProduk}</h3>
                        <p class="text">"${p.slogan}"</p>
                        <p class="text" style="font-size: 0.8rem; margin-top: -5px; color: var(--primary-color);">Tersedia: ${p.availableSizes.join(', ')}</p>
                        <p class="stock">Sisa Stok: <span style="font-weight:bold; color:var(--primary-color)">${p.stok}</span></p>
                        <p class="price">${formatRupiah(p.harga)}</p>
                        <button class="btn-action" ${p.stok === 0 ? 'disabled' : ''} onclick="app.promptSizeSelection(${p.idProduk})">
                            ${p.stok === 0 ? 'Habis' : 'Masukkan Keranjang'}
                        </button>
                    `;
                        container.appendChild(li);
                });
        },

        // Fungsi baru untuk memunculkan modal ukuran
        promptSizeSelection(idProduk) {
                if (!this.currentUser) {
                        Toast.show('Silakan login terlebih dahulu untuk berbelanja.', 'error');
                        this.navigate('login');
                        return;
                }
                if (this.currentUser.role !== 'Customer') {
                        Toast.show('Akun Admin tidak bisa berbelanja.', 'error');
                        return;
                }

                const produk = this.products.find(p => p.idProduk === idProduk);
                if (!produk) return;

                // Jika produk adalah "All Size" (seperti topi), lewati modal dan langsung tambahkan
                if (produk.availableSizes.length === 1 && produk.availableSizes[0] === 'All Size') {
                        this.currentUser.masukkanKeranjang(produk, 'All Size');
                        return;
                }

                // Jika butuh pilihan ukuran, siapkan modal
                this.selectedProductForCart = produk;
                this.selectedSizeValue = null;
                document.getElementById('modal-product-name').textContent = produk.namaProduk;

                const container = document.getElementById('size-options-container');
                container.innerHTML = '';

                // Buat tombol untuk setiap pilihan ukuran
                produk.availableSizes.forEach(size => {
                        const btn = document.createElement('button');
                        btn.className = 'size-btn';
                        btn.textContent = size;
                        btn.onclick = () => {
                                // Hilangkan efek seleksi dari tombol lain
                                document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
                                btn.classList.add('selected');
                                this.selectedSizeValue = size;
                        };
                        container.appendChild(btn);
                });

                // Tampilkan modal
                document.getElementById('size-modal').style.display = 'flex';
        },

        closeSizeModal() {
                document.getElementById('size-modal').style.display = 'none';
                this.selectedProductForCart = null;
                this.selectedSizeValue = null;
        },

        confirmAddToCart() {
                if (!this.selectedSizeValue) {
                        Toast.show('Pilih ukuran terlebih dahulu!', 'error');
                        return;
                }
                // Tambahkan ke keranjang via OOP jika ukuran sudah dipilih
                this.currentUser.masukkanKeranjang(this.selectedProductForCart, this.selectedSizeValue);
                this.closeSizeModal();
        },

        setOngkir(val) {
                if (this.currentUser && this.currentUser.role === 'Customer') {
                        this.currentUser.keranjang.TujuanPengiriman(val); // Sesuai dengan nama method di UML
                        this.updateCartUI();
                }
        },

        applyKupon() {
                if (this.currentUser && this.currentUser.role === 'Customer') {
                        const kodeInput = document.getElementById('coupon-code').value.trim().toUpperCase();
                        if (kodeInput === "") {
                                this.currentUser.keranjang.inputKupon(null);
                                Toast.show('Kupon dilepas.');
                                this.updateCartUI();
                                return;
                        }

                        const kupon = this.kuponTersedia.find(k => k.kodeKupon === kodeInput);
                        if (kupon) {
                                this.currentUser.keranjang.inputKupon(kupon); // Sesuai nama method UML
                                Toast.show(`Kupon berhasil digunakan: ${kupon.deskripsi}`);
                        } else {
                                Toast.show('Kode kupon tidak valid!', 'error');
                        }
                        this.updateCartUI();
                }
        },

        updateCartUI() {
                if (!this.currentUser || this.currentUser.role !== 'Customer') return;

                const keranjang = this.currentUser.keranjang;
                const countBadge = document.getElementById('cart-count');
                const emptyMsg = document.getElementById('empty-cart-msg');
                const content = document.getElementById('cart-content');
                const tbody = document.getElementById('cart-table-body');

                const totalItems = keranjang.items.reduce((sum, item) => sum + item.qty, 0);
                countBadge.textContent = totalItems > 0 ? `(${totalItems})` : '';

                if (keranjang.items.length === 0) {
                        emptyMsg.style.display = 'block';
                        content.style.display = 'none';
                } else {
                        emptyMsg.style.display = 'none';
                        content.style.display = 'block';
                        tbody.innerHTML = '';

                        keranjang.items.forEach(item => {
                                const tr = document.createElement('tr');
                                // Tampilkan nama produk + ukurannya
                                tr.innerHTML = `
                            <td data-label="Produk">${item.produk.namaProduk} <br><small style="color:var(--secondary-color); font-weight:bold;">[Ukuran: ${item.size}]</small></td>
                            <td data-label="Harga">${formatRupiah(item.produk.harga)}</td>
                            <td data-label="Jumlah">
                                <button class="qty-btn" onclick="app.currentUser.keranjang.ubahJumlah(${item.produk.idProduk}, '${item.size}', ${item.qty - 1}); app.updateCartUI();">-</button>
                                <input type="text" class="qty-input" value="${item.qty}" readonly>
                                <button class="qty-btn" onclick="app.currentUser.keranjang.ubahJumlah(${item.produk.idProduk}, '${item.size}', ${item.qty + 1}); app.updateCartUI();">+</button>
                            </td>
                            <td data-label="Subtotal">${formatRupiah(item.produk.harga * item.qty)}</td>
                            <td data-label="Aksi">
                                <button class="remove-btn" onclick="app.currentUser.keranjang.hapusProduk(${item.produk.idProduk}, '${item.size}'); app.updateCartUI();"><i class="fas fa-trash"></i></button>
                            </td>
                        `;
                                tbody.appendChild(tr);
                        });

                        document.getElementById('cart-subtotal').textContent = formatRupiah(keranjang.subtotal);
                        document.getElementById('cart-ongkir').textContent = formatRupiah(keranjang.ongkir);
                        document.getElementById('cart-diskon').textContent = `- ${formatRupiah(keranjang.totalDiskon)}`;
                        document.getElementById('cart-total-akhir').textContent = formatRupiah(keranjang.totalAkhir);
                }
        },

        processCheckout() {
                const keranjang = this.currentUser.keranjang;
                if (keranjang.items.length === 0) return;

                const destSelect = document.getElementById('shipping-dest');
                const destValue = destSelect.value;
                if (destValue === "0") { Toast.show('Pilih Tujuan Pengiriman terlebih dahulu!', 'error'); return; }
                const destText = destSelect.options[destSelect.selectedIndex].text;

                const paymentMethod = document.getElementById('payment-method').value;

                // Logika Cek Stok Lanjutan (Karena Produk Bisa ditambahkan Beberapa Kali dengan Ukuran Berbeda)
                let canCheckout = true;
                let requiredStock = {};

                // Menghitung akumulasi total quantity yang diperlukan untuk setiap ID Produk
                keranjang.items.forEach(item => {
                        if (!requiredStock[item.produk.idProduk]) requiredStock[item.produk.idProduk] = 0;
                        requiredStock[item.produk.idProduk] += item.qty;
                });

                Object.keys(requiredStock).forEach(id => {
                        const prodAsli = this.products.find(p => p.idProduk == id);
                        if (prodAsli.stok < requiredStock[id]) canCheckout = false;
                });

                if (!canCheckout) { Toast.show('Gagal! Stok produk tidak mencukupi untuk pesanan Anda.', 'error'); return; }

                // Jika stok aman, kurangi semua stok yang diperlukan
                Object.keys(requiredStock).forEach(id => {
                        const prodAsli = this.products.find(p => p.idProduk == id);
                        prodAsli.kurangiStok(requiredStock[id]);
                });

                const idCheckout = 'INV-' + Math.floor(Math.random() * 1000000);

                // Copy data produk agar tidak terhapus saat keranjang dikosongkan
                const purchasedItems = JSON.parse(JSON.stringify(keranjang.items));
                const transaksi = new Checkout(idCheckout, keranjang.totalAkhir, paymentMethod, purchasedItems, this.currentUser.nama, destText);

                transaksi.prosesBayar();

                document.getElementById('shipping-dest').value = "0";
                document.getElementById('coupon-code').value = "";
                keranjang.kosongkan();
                this.updateCartUI();
                this.renderProducts();
                this.navigate('products');
        },

        addCheckoutHistory(checkoutData) {
                this.checkoutHistories.push(checkoutData);
        },

        handleLogin(e) {
                e.preventDefault();
                const email = document.getElementById('login-email').value;
                const pass = document.getElementById('login-password').value;

                const user = this.users.find(u => u.login(email, pass));
                if (user) {
                        this.currentUser = user;
                        this.updateNavUI();
                        document.getElementById('login-form').reset();
                        this.currentUser.dashboard();
                } else {
                        Toast.show('Email atau Password salah!', 'error');
                }
        },

        logout() {
                if (this.currentUser) {
                        this.currentUser.logout();
                        this.currentUser = null;
                        this.updateNavUI();
                        this.navigate('home');
                }
        },

        updateNavUI() {
                const loginBtn = document.getElementById('nav-login-btn');
                const logoutBtn = document.getElementById('nav-logout-btn');
                const userInfo = document.getElementById('nav-user-info');

                const navCustomerElements = document.querySelectorAll('.nav-customer');
                const navAdminElements = document.querySelectorAll('.nav-admin');
                const navContactElements = document.querySelectorAll('.nav-contact');

                const inputName = document.getElementById('contact-name');
                const inputEmail = document.getElementById('contact-email');

                if (this.currentUser) {
                        loginBtn.style.display = 'none';
                        logoutBtn.style.display = 'inline-block';
                        userInfo.style.display = 'block';
                        // Karena sudah pakai enkapsulasi getter (get nama), maka mengaksesnya bukan property mentah lagi
                        userInfo.textContent = `Hai, ${this.currentUser.nama} (${this.currentUser.role})`;

                        if (this.currentUser.role === 'Admin') {
                                navCustomerElements.forEach(el => el.style.display = 'none');
                                navAdminElements.forEach(el => el.style.display = 'inline-block');
                                navContactElements.forEach(el => el.style.display = 'none');
                        } else {
                                navCustomerElements.forEach(el => el.style.display = 'inline-block');
                                navAdminElements.forEach(el => el.style.display = 'none');
                                navContactElements.forEach(el => el.style.display = 'inline-block');
                                this.updateCartUI();

                                inputName.value = this.currentUser.nama;
                                inputEmail.value = this.currentUser.email;
                                inputName.disabled = true;
                                inputEmail.disabled = true;
                        }
                } else {
                        loginBtn.style.display = 'inline-block';
                        logoutBtn.style.display = 'none';
                        userInfo.style.display = 'none';

                        navCustomerElements.forEach(el => el.style.display = 'inline-block');
                        navAdminElements.forEach(el => el.style.display = 'none');
                        navContactElements.forEach(el => el.style.display = 'inline-block');

                        document.getElementById('cart-count').textContent = '';

                        inputName.value = '';
                        inputEmail.value = '';
                        inputName.disabled = false;
                        inputEmail.disabled = false;
                        document.getElementById('customer-message-history').style.display = 'none';
                }
        },

        handleContact(e) {
                e.preventDefault();
                const nama = document.getElementById('contact-name').value;
                const email = document.getElementById('contact-email').value;
                const pesan = document.getElementById('contact-message').value;

                const kontak = new Kontak(nama, email, pesan); // Inisiasi sesuai method UML
                kontak.kirimPesan(); // Memanggil method UML

                this.messages.push(kontak);
                document.getElementById('contact-message').value = '';

                if (this.currentUser && this.currentUser.role === 'Customer') {
                        this.renderCustomerMessages();
                }

                // --- INTEGRASI CHATBOT ---
                const balasanBot = ChatBot.getBalasan(pesan);
                if (balasanBot) {
                        setTimeout(() => {
                                kontak.balasPesan('Bot Otomatis', balasanBot);
                                if (this.currentUser && this.currentUser.role === 'Customer') {
                                        this.renderCustomerMessages();
                                }
                                // Render ulang admin jika admin sedang buka dashboard di tab lain
                                if (this.currentUser && this.currentUser.role === 'Admin' && document.getElementById('admin').classList.contains('active-section')) {
                                        this.renderAdminDashboard();
                                }
                        }, 1000); // Jeda 1 detik agar terlihat natural (seolah bot sedang mengetik)
                }
        },

        replyMessage(idKontak, rolePengirim) {
                const kontakThread = this.messages.find(m => m.idKontak === idKontak);
                if (!kontakThread) return;

                const inputFieldId = rolePengirim === 'Admin' ? `reply-admin-${idKontak}` : `reply-cust-${idKontak}`;
                const teksBalasan = document.getElementById(inputFieldId).value.trim();

                if (!teksBalasan) {
                        Toast.show('Pesan balasan tidak boleh kosong!', 'error');
                        return;
                }

                const namaPengirim = rolePengirim === 'Admin' ? 'Admin' : this.currentUser.nama;

                kontakThread.balasPesan(namaPengirim, teksBalasan); // Sesuai method di UML

                document.getElementById(inputFieldId).value = '';
                Toast.show('Balasan terkirim!');

                if (rolePengirim === 'Admin') {
                        this.renderAdminDashboard();
                } else {
                        this.renderCustomerMessages();

                        // --- INTEGRASI CHATBOT UNTUK BALASAN CUSTOMER ---
                        const balasanBot = ChatBot.getBalasan(teksBalasan);
                        if (balasanBot) {
                                setTimeout(() => {
                                        kontakThread.balasPesan('Bot Otomatis', balasanBot);
                                        if (this.currentUser && this.currentUser.role === 'Customer') {
                                                this.renderCustomerMessages();
                                        }
                                }, 1000);
                        }
                }
        },

        renderCustomerMessages() {
                const historySection = document.getElementById('customer-message-history');
                const container = document.getElementById('customer-messages-container');

                if (!this.currentUser || this.currentUser.role !== 'Customer') return;

                const pesanku = this.messages.filter(m => m.email === this.currentUser.email);

                if (pesanku.length === 0) {
                        historySection.style.display = 'none';
                        return;
                }

                historySection.style.display = 'block';
                container.innerHTML = '';

                pesanku.forEach(m => {
                        let htmlThread = `<div style="background: #fbfbfb; border: 1px solid #ddd; padding: 15px; border-radius: 10px; border-left: 5px solid var(--secondary-color);">`;

                        m.riwayat.forEach(r => {
                                const isMe = r.pengirim === this.currentUser.nama;
                                const isBot = r.pengirim === 'Bot Otomatis';
                                const bgClass = isMe ? 'chat-bubble-customer' : (isBot ? 'chat-bubble-bot' : 'chat-bubble-admin');
                                const senderName = isBot ? '<i class="fas fa-robot"></i> Bot Otomatis' : r.pengirim;
                                const colorName = isMe ? 'var(--primary-color)' : (isBot ? '#2a9d8f' : 'var(--secondary-color)');

                                htmlThread += `
                            <div style="margin-bottom: 12px; text-align: ${isMe ? 'right' : 'left'}">
                                <strong style="color: ${colorName}; font-size: 0.9rem;">${senderName}</strong>
                                <span style="font-size: 0.75rem; color: #aaa; margin-left: 8px;">${r.waktu}</span>
                                <div class="chat-bubble ${bgClass}">${r.teks}</div>
                            </div>
                        `;
                        });

                        htmlThread += `
                        <div style="margin-top: 15px; display: flex; gap: 10px; align-items: stretch;">
                            <input type="text" id="reply-cust-${m.idKontak}" placeholder="Balas ke Admin..." style="flex: 1; padding: 10px; border: 1px solid #ccc; border-radius: 8px; outline:none;">
                            <button class="btn-action" style="border-radius: 8px; font-size: 0.9rem;" onclick="app.replyMessage(${m.idKontak}, 'Customer')"><i class="fas fa-paper-plane"></i> Kirim</button>
                        </div>
                    </div>`;

                        container.innerHTML += htmlThread;
                });
        },

        renderAdminDashboard() {
                const totalPendapatan = this.checkoutHistories.reduce((sum, history) => sum + history.total, 0);
                document.getElementById('admin-total-revenue').textContent = formatRupiah(totalPendapatan);

                const productList = document.getElementById('admin-product-list');
                productList.innerHTML = '';
                this.products.forEach(p => {
                        const tr = document.createElement('tr');
                        tr.innerHTML = `
                        <td>${p.idProduk}</td>
                        <td>${p.namaProduk}</td>
                        <td>${formatRupiah(p.harga)}</td>
                        <td><strong style="color: ${p.stok < 5 ? 'var(--secondary-color)' : 'inherit'}">${p.stok}</strong></td>
                        <td>
                            <div class="add-stock-group">
                                <input type="number" id="add-stock-${p.idProduk}" class="add-stock-input" min="1" value="1">
                                <button class="btn-action btn-small" onclick="app.adminTambahStok(${p.idProduk})">Tambah</button>
                            </div>
                        </td>
                    `;
                        productList.appendChild(tr);
                });

                const historyList = document.getElementById('admin-checkout-history');
                if (this.checkoutHistories.length > 0) {
                        historyList.innerHTML = '';
                        this.checkoutHistories.forEach(h => {
                                const tr = document.createElement('tr');
                                tr.innerHTML = `
                            <td><strong>${h.idCheckout}</strong></td>
                            <td>${h.tanggal}</td>
                            <td><span style="background: #e9ecef; padding: 4px 8px; border-radius: 4px; font-size:0.9em;">${h.metodePembayaran}</span></td>
                            <td>${formatRupiah(h.total)}</td>
                            <td><span style="color: #2a9d8f; font-weight: bold;"><i class="fas fa-check-circle"></i> Lunas</span></td>
                            <td><button class="btn-action btn-small" onclick="app.cetakStiker('${h.idCheckout}')"><i class="fas fa-print"></i> Cetak Resi</button></td>
                        `;
                                historyList.appendChild(tr);
                        });
                }

                const messageList = document.getElementById('admin-message-list');
                if (this.messages.length > 0) {
                        messageList.innerHTML = '';
                        const sortedMessages = [...this.messages].reverse();

                        sortedMessages.forEach(m => {
                                let htmlPercakapan = `<div class="chat-thread-container">`;

                                m.riwayat.forEach(r => {
                                        const isAdmin = r.pengirim === 'Admin';
                                        const isBot = r.pengirim === 'Bot Otomatis';
                                        const bgClass = isAdmin ? 'chat-bubble-customer' : (isBot ? 'chat-bubble-bot' : 'chat-bubble-admin');
                                        const senderName = isBot ? '<i class="fas fa-robot"></i> Bot Otomatis' : r.pengirim;
                                        const colorName = isAdmin ? 'var(--primary-color)' : (isBot ? '#2a9d8f' : 'var(--secondary-color)');

                                        htmlPercakapan += `
                                <div style="margin-bottom: 10px; text-align: ${isAdmin ? 'right' : 'left'};">
                                    <strong style="font-size: 0.85rem; color: ${colorName}">${senderName}</strong>
                                    <span class="chat-meta">${r.waktu}</span>
                                    <div class="chat-bubble ${bgClass}">${r.teks}</div>
                                </div>
                            `;
                                });
                                htmlPercakapan += `</div>`;

                                const tr = document.createElement('tr');
                                tr.innerHTML = `
                            <td style="vertical-align: top; border-right: 1px solid #eee;">
                                <strong>${m.nama}</strong><br>
                                <a href="mailto:${m.email}" style="color:var(--secondary-color); font-size:0.85rem;">${m.email}</a>
                            </td>
                            <td style="vertical-align: top;">
                                ${htmlPercakapan}
                                <div style="display: flex; gap: 8px; align-items: stretch; margin-top: 10px;">
                                    <input type="text" id="reply-admin-${m.idKontak}" placeholder="Balas ke ${m.nama}..." style="flex: 1; padding: 10px; border: 1px solid #ccc; border-radius: 8px; outline:none;">
                                    <button class="btn-action btn-small" style="border-radius: 8px;" onclick="app.replyMessage(${m.idKontak}, 'Admin')"><i class="fas fa-paper-plane"></i> Kirim</button>
                                </div>
                            </td>
                        `;
                                messageList.appendChild(tr);
                        });
                }
        },

        adminTambahStok(idProduk) {
                if (this.currentUser && this.currentUser.role === 'Admin') {
                        const inputVal = parseInt(document.getElementById(`add-stock-${idProduk}`).value);
                        if (isNaN(inputVal) || inputVal <= 0) {
                                Toast.show('Jumlah stok tidak valid', 'error');
                                return;
                        }
                        const produk = this.products.find(p => p.idProduk === idProduk);
                        if (produk) {
                                this.currentUser.kelolaProduk(produk, inputVal);
                                this.renderAdminDashboard();
                                this.renderProducts();
                        }
                }
        },

        cetakStiker(idCheckout) {
                const trx = this.checkoutHistories.find(h => h.idCheckout === idCheckout);
                if (!trx) return;

                let itemsHtml = '';
                if (trx.items) {
                        trx.items.forEach(item => {
                                // Menambahkan detail ukuran sesuai fitur baru
                                itemsHtml += `<li>[${item.qty}x] ${item.produk.namaProduk} (${item.size})</li>`;
                        });
                } else {
                        itemsHtml = '<li>Detail pesanan tidak tersedia</li>';
                }

                // Hapus elemen cetak sebelumnya jika masih ada di layar
                let oldPrint = document.getElementById('print-section');
                if (oldPrint) oldPrint.remove();

                // Buat div rahasia di dokumen utama kita (Bukan window baru)
                const printDiv = document.createElement('div');
                printDiv.id = 'print-section';
                printDiv.innerHTML = `
                    <div style="border: 2px dashed #000; padding: 20px; max-width: 400px; margin: 0 auto; font-family: monospace; color: #000; background: #fff;">
                        <h2 style="text-align: center; border-bottom: 2px solid #000; padding-bottom: 10px; margin-top: 0;">QUALITY DISTRO<br><span style="font-size: 14px; font-weight: normal;">RESI PENGIRIMAN</span></h2>
                        <div style="text-align: center; font-size: 22px; font-weight: bold; margin: 15px 0;">*${trx.idCheckout}*</div>
                        <div style="margin-bottom: 15px;">
                            <strong>Penerima:</strong> ${trx.pembeli || 'Customer'}<br>
                            <strong>Alamat:</strong> ${trx.tujuan || '-'}<br><br>
                            <strong>Pengirim:</strong> Quality Distro
                        </div>
                        <div style="border-top: 1px dashed #000; padding-top: 10px;">
                            <strong>Isi Paket:</strong>
                            <ul style="padding-left: 20px; margin-top: 5px;">${itemsHtml}</ul>
                        </div>
                        <div style="text-align: center; margin-top: 20px; font-size: 10px;">Dicetak: ${new Date().toLocaleString('id-ID')}</div>
                    </div>
                `;

                // Tempelkan di bagian bawah HTML
                document.body.appendChild(printDiv);

                // Memicu perintah print bawaan browser
                window.print();
        },

        setupMobileMenu() {
                const menuOpenButton = document.querySelector("#menu-open-button");
                const menuCloseButton = document.querySelector("#menu-close-button");

                menuOpenButton.addEventListener("click", () => document.body.classList.toggle("show-mobile-menu"));
                menuCloseButton.addEventListener("click", () => document.body.classList.remove("show-mobile-menu"));
        }
};

window.addEventListener('DOMContentLoaded', () => {
        app.init();
});