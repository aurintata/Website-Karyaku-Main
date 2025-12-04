// Database Utility Functions using sql.js (SQLite in the browser)
// This file handles all database operations

const DEFAULT_CREATORS = [
    {
        creator_id: 'aysar',
        name: 'Muhammad Aysar Rayyya',
        email: 'aysar@karyaku.test',
        password: 'karyaku123',
        bio: 'Ilustrator futuristik dan konseptor kota cyberpunk.',
        description: 'Portofolio penuh eksplorasi dunia futuristik dan petualangan digital.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.Q_M-c9LkzOXOJF5XrOO8EgHaEO?pid=Api&P=0&h=180',
        is_premium: 0
    },
    {
        creator_id: 'shafa',
        name: 'Shafa Lifia',
        email: 'shafa@karyaku.test',
        password: 'karyaku123',
        bio: 'Ilustrator karakter dan penjelajah fantasi.',
        description: 'Menggabungkan teknologi dan fantasi dalam setiap karya.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.zMUNwk9sUu-QzrJW9wVAhwHaFn?pid=Api&P=0&h=180',
        is_premium: 0
    },
    {
        creator_id: 'rafifferre',
        name: 'Rafifferre Narendra',
        email: 'rafifferre@karyaku.test',
        password: 'karyaku123',
        bio: 'Digital artist bertema cyberpunk dan sci-fi.',
        description: 'Fokus pada warna neon dan suasana kota masa depan.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.3ehusjzsp4pipVLFFEaZbgHaHa?pid=Api&P=0&h=180',
        is_premium: 0
    },
    {
        creator_id: 'creativemind',
        name: 'CreativeMind',
        email: 'creative@karyaku.test',
        password: 'karyaku123',
        bio: 'Studio seni abstrak independen.',
        description: 'Eksperimen visual abstrak bernuansa retro-modern.',
        image: 'https://tse3.mm.bing.net/th/id/OIP.nIA7p4ZGKlDMgB1lfkFjHwHaJQ?pid=Api&P=0&h=180',
        is_premium: 0
    },
    {
        creator_id: 'artflow',
        name: 'ArtFlow Studio',
        email: 'artflow@karyaku.test',
        password: 'karyaku123',
        bio: 'Kolektif seniman konseptual.',
        description: 'Menghasilkan lanskap fantasi dengan atmosfer magis.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.SYdakG1lzGqvXTnfGKo8KwHaFj?pid=Api&P=0&h=180',
        is_premium: 0
    },
    {
        creator_id: 'audrick',
        name: 'Muhammad Audrick',
        email: 'audrick@karyaku.test',
        password: 'karyaku123',
        bio: 'Konseptor kota futuristik.',
        description: 'Menghadirkan cityscape penuh detail arsitektur canggih.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.3jeyUch2pP-GJ4dE6dt8kAHaEK?pid=Api&P=0&h=180',
        is_premium: 0
    },
    {
        creator_id: 'tafta',
        name: 'Tafta Aurinnisa',
        email: 'tafta@karyaku.test',
        password: 'karyaku123',
        bio: 'Perancang visual bernuansa minimalis.',
        description: 'Menciptakan karya abstrak lembut untuk interior modern.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.EJSVNFXnfjV3g9uhr9kYHgHaDt?pid=Api&P=0&h=180',
        is_premium: 0
    },
    {
        creator_id: 'naufal',
        name: 'Naufal Satria',
        email: 'naufal@karyaku.test',
        password: 'karyaku123',
        bio: 'Ilustrator potret minimalis.',
        description: 'Memadukan garis tegas dengan ekspresi emosional.',
        image: 'https://tse2.mm.bing.net/th/id/OIP.5Z5LA3dGH5VmvBRpOZLzgwHaFj?pid=Api&P=0&h=180',
        is_premium: 0
    }
];

const DEFAULT_PRODUCTS = [
    {
        product_id: 'aysar_berkelana',
        creator_id: 'aysar',
        title: 'Berkelana',
        price: 'Rp 250.000',
        description: 'Ilustrasi petualangan futuristik yang menginspirasi kebebasan menjelajah.',
        image_url: 'https://instructor-academy.onlinecoursehost.com/content/images/2023/05/58_Top-10-Successful-Graphic-Design-Course-Creators.jpg',
        filename: 'berkelana.jpg',
        specs: 'Format: PNG, JPEG, Dimensi: 5000x4000px, Lisensi: Penggunaan Pribadi'
    },
    {
        product_id: 'shafa_tech',
        creator_id: 'shafa',
        title: 'Tech Innovation',
        price: 'Rp 180.041',
        description: 'Konsep art minimalis bertema teknologi, menunjukkan integrasi manusia dan mesin.',
        image_url: 'https://tse1.mm.bing.net/th/id/OIP.k_DhPlgpaSDciS5H9SoEZgHaE8?pid=Api&P=0&h=180',
        filename: 'tech-innovation.jpg',
        specs: 'Format: JPEG, Dimensi: 3000x2000px, Lisensi: Komersial Terbatas'
    },
    {
        product_id: 'rafifferre_cyber',
        creator_id: 'rafifferre',
        title: 'Cyberpunk City',
        price: 'Rp 320.054',
        description: 'Pemandangan kota cyberpunk penuh neon dengan detail arsitektur kompleks.',
        image_url: 'https://tse4.mm.bing.net/th/id/OIP.3ehusjzsp4pipVLFFEaZbgHaHa?pid=Api&P=0&h=180',
        filename: 'cyberpunk-city.png',
        specs: 'Format: PNG, PDF, Dimensi: 6000x6000px, Lisensi: Penggunaan Pribadi'
    },
    {
        product_id: 'aysar_ruins',
        creator_id: 'aysar',
        title: 'Ancient Ruins',
        price: 'Rp 160.066',
        description: 'Lukisan digital reruntuhan kuno dengan atmosfer misterius dan pencahayaan dramatis.',
        image_url: 'https://tse4.mm.bing.net/th/id/OIP.Q_M-c9LkzOXOJF5XrOO8EgHaEO?pid=Api&P=0&h=180',
        filename: 'ancient-ruins.png',
        specs: 'Format: PNG, Dimensi: 4500x3000px, Lisensi: Penggunaan Pribadi'
    },
    {
        product_id: 'shafa_fantasy',
        creator_id: 'shafa',
        title: 'Fantasy Portrait',
        price: 'Rp 200.036',
        description: 'Potret fantasi dengan detail halus dan fokus pada ekspresi wajah.',
        image_url: 'https://tse1.mm.bing.net/th/id/OIP.zMUNwk9sUu-QzrJW9wVAhwHaFn?pid=Api&P=0&h=180',
        filename: 'fantasy-portrait.jpg',
        specs: 'Format: JPEG, Dimensi: 3500x3500px, Lisensi: Penggunaan Pribadi'
    },
    {
        product_id: 'rafifferre_eye',
        creator_id: 'rafifferre',
        title: 'Deep Eye',
        price: 'Rp 195.054',
        description: 'Ilustrasi mata manusia dengan refleksi lanskap kosmik di dalamnya.',
        image_url: 'https://tse3.mm.bing.net/th/id/OIP.d3bi3-ETF7sYyxtFVgYfQwHaEO?pid=Api&P=0&h=180',
        filename: 'deep-eye.png',
        specs: 'Format: PNG, Dimensi: 3000x2000px, Lisensi: Komersial Terbatas'
    },
    {
        product_id: 'creative_waves',
        creator_id: 'creativemind',
        title: 'Abstract Waves',
        price: 'Rp 100.000',
        description: 'Seni abstrak berbentuk gelombang dengan komposisi warna cerah dan dinamis.',
        image_url: 'https://tse3.mm.bing.net/th/id/OIP.nIA7p4ZGKlDMgB1lfkFjHwHaJQ?pid=Api&P=0&h=180',
        filename: 'abstract-waves.jpg',
        specs: 'Format: JPEG, Dimensi: 2000x3000px, Lisensi: Penggunaan Pribadi'
    },
    {
        product_id: 'artflow_forest',
        creator_id: 'artflow',
        title: 'Enchanted Forest',
        price: 'Rp 275.000',
        description: 'Pemandangan hutan fantasi yang memikat dengan cahaya ajaib dan detail flora.',
        image_url: 'https://tse1.mm.bing.net/th/id/OIP.SYdakG1lzGqvXTnfGKo8KwHaFj?pid=Api&P=0&h=180',
        filename: 'enchanted-forest.png',
        specs: 'Format: PNG, Dimensi: 5000x5000px, Lisensi: Penggunaan Pribadi'
    },
    {
        product_id: 'shafa_oceanic',
        creator_id: 'shafa',
        title: 'Oceanic Dream',
        price: 'Rp 350.000',
        description: 'Ilustrasi bawah laut dengan sentuhan fantasi dan makhluk bercahaya.',
        image_url: 'https://tse1.mm.bing.net/th/id/OIP.yHB6xbazdF1YlaoxH0kpuAHaJ4?pid=Api&P=0&h=180',
        filename: 'oceanic-dream.png',
        specs: 'Format: PNG, Dimensi: 4500x5500px, Lisensi: Penggunaan Pribadi'
    },
    {
        product_id: 'audrick_cityscape',
        creator_id: 'audrick',
        title: 'Future Cityscape',
        price: 'Rp 280.000',
        description: 'Pemandangan kota futuristik dengan lampu neon detail, cocok untuk kolektor cyberpunk.',
        image_url: 'https://tse4.mm.bing.net/th/id/OIP.3jeyUch2pP-GJ4dE6dt8kAHaEK?pid=Api&P=0&h=180',
        filename: 'future-cityscape.jpg',
        specs: 'Format: JPEG, Dimensi: 4000x2500px, Lisensi: Penggunaan Pribadi'
    },
    {
        product_id: 'tafta_abstract',
        creator_id: 'tafta',
        title: 'Soft Abstract',
        price: 'Rp 150.070',
        description: 'Karya seni abstrak dengan palet warna lembut dan menenangkan.',
        image_url: 'https://tse4.mm.bing.net/th/id/OIP.EJSVNFXnfjV3g9uhr9kYHgHaDt?pid=Api&P=0&h=180',
        filename: 'soft-abstract.jpg',
        specs: 'Format: JPEG, Dimensi: 2500x1500px, Lisensi: Komersial Terbatas'
    },
    {
        product_id: 'naufal_portrait',
        creator_id: 'naufal',
        title: 'Minimal Portrait',
        price: 'Rp 200.045',
        description: 'Potret minimalis dengan garis tegas, menonjolkan ekspresi subjek.',
        image_url: 'https://tse2.mm.bing.net/th/id/OIP.5Z5LA3dGH5VmvBRpOZLzgwHaFj?pid=Api&P=0&h=180',
        filename: 'minimal-portrait.png',
        specs: 'Format: PNG, Dimensi: 3000x3000px, Lisensi: Penggunaan Pribadi'
    },
    {
        product_id: 'aysar_lofi',
        creator_id: 'aysar',
        title: 'Lofi Scenery',
        price: 'Rp 220.066',
        description: 'Pemandangan Lofi malam di Paris, cocok untuk menemani saat bersantai.',
        image_url: 'https://worldofprintables.com/wp-content/uploads/2023/06/Paris-Night-Scene-Lofi-Background-1536x861.jpg',
        filename: 'lofi-scenery.jpg',
        specs: 'Format: JPEG, Dimensi: 4000x2000px, Lisensi: Penggunaan Pribadi'
    },
    {
        product_id: 'rafifferre_sea',
        creator_id: 'rafifferre',
        title: 'Deep Sea Creatures',
        price: 'Rp 300.054',
        description: 'Ilustrasi makhluk laut dalam yang misterius dan penuh warna.',
        image_url: 'https://tse3.mm.bing.net/th/id/OIP.X5ZtzpM8JaThYiDmvA4EPwHaFV?pid=Api&P=0&h=180',
        filename: 'deep-sea-creatures.png',
        specs: 'Format: PNG, Dimensi: 4000x3000px, Lisensi: Penggunaan Pribadi'
    }
];

let db = null;
let dbInitialized = false;
let initPromise = null;

if (typeof window !== 'undefined') {
    window.KARYAKU_DEFAULT_CREATORS = DEFAULT_CREATORS;
    window.KARYAKU_DEFAULT_PRODUCTS = DEFAULT_PRODUCTS;
}

// Initialize the database
async function initDatabase() {
    if (dbInitialized && db) return db;
    if (initPromise) return initPromise;

    initPromise = (async () => {
        try {
            if (typeof initSqlJs === 'undefined') throw new Error('sql.js not loaded');
            
            const SQL = await initSqlJs({
                locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${file}`
            });

            const savedDb = localStorage.getItem('karyaku_db');
            if (savedDb) {
                try {
                    db = new SQL.Database(new Uint8Array(JSON.parse(savedDb)));
                } catch (e) {
                    db = new SQL.Database();
                    createTables();
                }
            } else {
                db = new SQL.Database();
                createTables();
            }
            
            // MIGRATION: Ensure is_premium column exists if db was loaded from old state
            try {
                db.exec("ALTER TABLE users ADD COLUMN is_premium INTEGER DEFAULT 0");
            } catch (e) {
                // Column likely exists or table doesn't exist yet, ignore
            }

            await seedDatabaseWithDefaults();
            saveDatabase();

            dbInitialized = true;
            return db;
        } catch (error) {
            console.error('Error initializing database:', error);
            dbInitialized = false;
            initPromise = null;
            return null;
        }
    })();
    return initPromise;
}

function createTables() {
    if (!db) return;
    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            name TEXT NOT NULL,
            password TEXT NOT NULL,
            creator_id TEXT UNIQUE NOT NULL,
            bio TEXT,
            description TEXT,
            image TEXT,
            is_premium INTEGER DEFAULT 0,
            registered_at TEXT NOT NULL
        )
    `);
    db.run(`
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            product_id TEXT UNIQUE NOT NULL,
            creator_id TEXT NOT NULL,
            title TEXT NOT NULL,
            price TEXT NOT NULL,
            description TEXT,
            image_url TEXT,
            filename TEXT,
            specs TEXT,
            created_at TEXT NOT NULL,
            FOREIGN KEY (creator_id) REFERENCES users(creator_id)
        )
    `);
    db.run(`CREATE TABLE IF NOT EXISTS logins (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT, creator_id TEXT, username TEXT, status TEXT, login_date TEXT, timestamp TEXT)`);
    db.run(`CREATE TABLE IF NOT EXISTS checkouts (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT, username TEXT, product_id TEXT, product_name TEXT, price TEXT, creator_id TEXT, creator_name TEXT, timestamp TEXT)`);
}

async function seedDatabaseWithDefaults() {
    if (!db) return;
    try {
        const check = db.exec("SELECT COUNT(*) FROM users");
        // Only seed if users table is empty
        if (check.length > 0 && check[0].values[0][0] > 0) return;

        const userStmt = db.prepare(`INSERT OR IGNORE INTO users (email, name, password, creator_id, bio, description, image, is_premium, registered_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
        const now = new Date().toISOString();
        DEFAULT_CREATORS.forEach(c => {
            userStmt.bind([c.email, c.name, c.password, c.creator_id, c.bio, c.description, c.image, c.is_premium || 0, now]);
            userStmt.step();
            userStmt.reset();
        });
        userStmt.free();
        
        const productStmt = db.prepare(`INSERT OR IGNORE INTO products (product_id, creator_id, title, price, description, image_url, filename, specs, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
        DEFAULT_PRODUCTS.forEach(product => {
            productStmt.bind([
                product.product_id,
                product.creator_id,
                product.title,
                product.price,
                product.description || '',
                product.image_url || '',
                product.filename || '',
                product.specs || '',
                now
            ]);
            productStmt.step();
            productStmt.reset();
        });
        productStmt.free();

    } catch (error) { console.error('Seeding error', error); }
}

function saveDatabase() {
    if (!db) return false;
    try {
        localStorage.setItem('karyaku_db', JSON.stringify(Array.from(db.export())));
        return true;
    } catch (e) { return false; }
}

// === User Operations ===
async function registerUser(name, email, password, creatorId) {
    await initDatabase();
    if (!db) return { success: false, message: "DB Error" };
    try {
        const stmt = db.prepare('SELECT email FROM users WHERE email = ?');
        stmt.bind([email]);
        if (stmt.step()) return { success: false, message: 'Email sudah terdaftar.' };
        
        db.run(`INSERT INTO users (email, name, password, creator_id, bio, description, image, is_premium, registered_at) VALUES (?, ?, ?, ?, '', '', '', 0, ?)`, 
               [email, name, password, creatorId.toLowerCase().trim(), new Date().toISOString()]);
        saveDatabase();
        
        return { success: true, user: { name, email, creator_id: creatorId.toLowerCase().trim() } };
    } catch (e) { return { success: false, message: e.message }; }
}

async function loginUser(email, password) {
    await initDatabase();
    if (!db) return { success: false, message: "DB Error" };
    try {
        const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
        stmt.bind([email]);
        if (!stmt.step()) return { success: false, message: 'Email tidak ditemukan.' };
        
        const row = stmt.get();
        // Schema assumption: id, email, name, password, creator_id, bio, desc, image, is_premium...
        // Note: Column index depends on table creation order.
        // We fetch by column name to be safer if possible, but sql.js usually returns arrays.
        // Let's rely on the order in CREATE TABLE:
        // 0:id, 1:email, 2:name, 3:password, 4:creator_id, 5:bio, 6:description, 7:image, 8:is_premium, 9:registered_at
        
        if (row[3] !== password) return { success: false, message: 'Password salah.' };
        
        // Log login
        logLogin(email, row[2], row[4], 'success');

        return { 
            success: true, 
            user: { 
                email: row[1], name: row[2], creator_id: row[4], 
                image: row[7], is_premium: row[8]
            } 
        };
    } catch (e) { return { success: false, message: e.message }; }
}

async function getUserByCreatorId(creatorId) {
    await initDatabase();
    if (!db) return null;
    try {
        const stmt = db.prepare('SELECT * FROM users WHERE creator_id = ?');
        stmt.bind([creatorId]);
        if (!stmt.step()) return null;
        const row = stmt.get();
        return {
            email: row[1], name: row[2], creator_id: row[4],
            bio: row[5], description: row[6], image: row[7],
            is_premium: row[8]
        };
    } catch (e) { return null; }
}

async function getAllUsers() {
    await initDatabase();
    if(!db) return [];
    try {
        const res = db.exec("SELECT * FROM users");
        if(res.length===0) return [];
        return res[0].values.map(row => ({
            name: row[2], creator_id: row[4], image: row[7], is_premium: row[8]
        }));
    } catch (e) { return []; }
}

// === Profile Updates ===
async function updateUserProfileImage(creatorId, imageData) {
    await initDatabase();
    if (!db) return { success: false, message: "DB Error" };
    try {
        db.run("UPDATE users SET image = ? WHERE creator_id = ?", [imageData, creatorId]);
        if (!saveDatabase()) return { success: false, message: "Storage Penuh (Gambar terlalu besar)" };
        return { success: true };
    } catch (e) { return { success: false, message: e.message }; }
}

async function updateUserProfileData(email, name, bio, desc) {
    await initDatabase();
    if (!db) return { success: false };
    try {
        db.run("UPDATE users SET name = ?, bio = ?, description = ? WHERE email = ?", [name, bio, desc, email]);
        saveDatabase();
        return { success: true };
    } catch (e) { return { success: false, message: e.message }; }
}

async function setPremiumStatus(creatorId, status = 1) {
    await initDatabase();
    if (!db) return { success: false };
    try {
        db.run("UPDATE users SET is_premium = ? WHERE creator_id = ?", [status, creatorId]);
        saveDatabase();
        return { success: true };
    } catch (e) { return { success: false, message: e.message }; }
}

// === Product Operations ===
async function getAllProducts() {
    await initDatabase();
    if(!db) return [];
    try {
        const res = db.exec("SELECT * FROM products ORDER BY created_at DESC");
        if(res.length===0) return [];
        return res[0].values.map(row => ({
            product_id: row[1], creator_id: row[2], title: row[3], price: row[4],
            description: row[5], image_url: row[6], filename: row[7], specs: row[8]
        }));
    } catch (e) { return []; }
}

async function getProductsByCreatorId(creatorId) {
    await initDatabase();
    if (!db) return [];
    try {
        const stmt = db.prepare('SELECT * FROM products WHERE creator_id = ? ORDER BY created_at DESC');
        stmt.bind([creatorId]);
        const products = [];
        while (stmt.step()) {
            const row = stmt.get();
            products.push({
                product_id: row[1], creator_id: row[2], title: row[3], price: row[4],
                description: row[5], image_url: row[6], created_at: row[9]
            });
        }
        return products;
    } catch (error) { return []; }
}

async function addProduct(productId, creatorId, title, price, description, imageUrl, filename, specs = '') {
    await initDatabase();
    if (!db) return { success: false };
    try {
        db.run(`INSERT INTO products (product_id, creator_id, title, price, description, image_url, filename, specs, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, 
               [productId, creatorId, title, price, description, imageUrl, filename, specs, new Date().toISOString()]);
        saveDatabase();
        return { success: true };
    } catch (e) { return { success: false, message: e.message }; }
}

async function getProductById(productId) {
    await initDatabase();
    if (!db) return null;
    try {
        const stmt = db.prepare('SELECT * FROM products WHERE product_id = ?');
        stmt.bind([productId]);
        if (!stmt.step()) return null;
        const row = stmt.get();
        return {
            product_id: row[1], creator_id: row[2], title: row[3], price: row[4],
            description: row[5], image_url: row[6], specs: row[8]
        };
    } catch (e) { return null; }
}

// === Transactions & Logs ===
async function getPurchasesByUserId(userId) {
    await initDatabase();
    if(!db) return [];
    try {
        const stmt = db.prepare("SELECT product_name, price, creator_name, timestamp FROM checkouts WHERE user_id = ? ORDER BY timestamp DESC");
        stmt.bind([userId]);
        const res = [];
        while(stmt.step()) { const r = stmt.get(); res.push({product_name:r[0], price:r[1], creator_name:r[2], timestamp:r[3]}); }
        return res;
    } catch (e) { return []; }
}

async function getUserLogins(email) {
    await initDatabase();
    if(!db) return [];
    try {
        const stmt = db.prepare("SELECT login_date, timestamp, status FROM logins WHERE email = ? ORDER BY timestamp DESC LIMIT 20");
        stmt.bind([email]);
        const res = [];
        while(stmt.step()) { const r = stmt.get(); res.push({login_date:r[0], timestamp:r[1], status:r[2]}); }
        return res;
    } catch (e) { return []; }
}

async function addCheckout(userId, username, productId, productName, price, creatorId, creatorName) {
    await initDatabase();
    if(!db) return {success:false};
    try {
        db.run("INSERT INTO checkouts (user_id, username, product_id, product_name, price, creator_id, creator_name, timestamp) VALUES (?,?,?,?,?,?,?,?)",
               [userId, username, productId, productName, price, creatorId, creatorName, new Date().toISOString()]);
        saveDatabase();
        return {success:true};
    } catch(e) { return {success:false}; }
}

async function logLogin(email, username, creatorId, status) {
    await initDatabase();
    if (!db) return;
    try {
        db.run(`INSERT INTO logins (email, creator_id, username, status, login_date, timestamp) VALUES (?, ?, ?, ?, ?, ?)`, 
               [email, creatorId || '', username || '', status, new Date().toLocaleDateString('id-ID'), new Date().toISOString()]);
        saveDatabase();
    } catch (e) { console.error('Error logging:', e); }
}