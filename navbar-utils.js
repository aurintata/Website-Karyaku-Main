function updateNavbar() {
    const isLoggedIn = localStorage.getItem('karyaku_is_logged_in') === 'true';
    const navbar = document.getElementById('navbarNav');
    
    if (!navbar) return;
    
    // 1. Bersihkan tombol auth lama agar tidak duplikat
    const navItems = navbar.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        const link = item.querySelector('a');
        if (link && (
            link.href.includes('index.html') || 
            link.href.includes('auth.html') || 
            link.textContent.includes('Masuk') || 
            link.textContent.includes('Daftar') || 
            link.textContent.includes('Keluar') ||
            link.textContent.includes('Profile Saya') // Hapus menu profile lama jika ada
        )) {
            item.remove();
        }
        // Hapus juga tombol keluar jika berupa button
        if (item.querySelector('#signOutBtn')) {
            item.remove();
        }
    });
    
    const navList = navbar.querySelector('ul');
    if (navList) {
        if (isLoggedIn) {
            // 2. TAMBAH MENU "Profile Saya" (BARU)
            const profileItem = document.createElement('li');
            profileItem.className = 'nav-item';
            profileItem.innerHTML = '<a class="nav-link" href="user-profile.html">Profile Saya</a>';
            
            // Masukkan sebelum item terakhir (biasanya Dashboard)
            if (navList.lastElementChild) {
                navList.insertBefore(profileItem, navList.lastElementChild);
            } else {
                navList.appendChild(profileItem);
            }

            // 3. TAMBAH TOMBOL "Keluar"
            const signOutItem = document.createElement('li');
            signOutItem.className = 'nav-item ms-2';
            signOutItem.innerHTML = '<button class="btn btn-sm btn-outline-danger mt-2" id="signOutBtn">Keluar</button>';
            navList.appendChild(signOutItem);
            
            // Event Listener Logout
            document.getElementById('signOutBtn').addEventListener('click', function() {
                localStorage.removeItem('karyaku_is_logged_in');
                localStorage.removeItem('karyaku_username');
                localStorage.removeItem('karyaku_creator_id');
                localStorage.removeItem('karyaku_user_email');
                localStorage.removeItem('karyaku_is_premium');
                window.location.href = 'home.html';
            });
        } else {
            // Jika Belum Login (Tampilkan Masuk & Daftar)
            const signInItem = document.createElement('li');
            signInItem.className = 'nav-item';
            signInItem.innerHTML = '<a class="btn btn-outline-light me-2" href="index.html">Masuk</a>';
            navList.appendChild(signInItem);
            
            const signUpItem = document.createElement('li');
            signUpItem.className = 'nav-item';
            signUpItem.innerHTML = '<a class="btn btn-warning" href="index.html?mode=daftar">Daftar</a>';
            navList.appendChild(signUpItem);
        }
    }
}

// Jalankan fungsi
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateNavbar);
} else {
    updateNavbar();
}