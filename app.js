// --- TR/EN Translation Dictionary ---
const translations = {
    tr: {
        "nav.dashboard": "Genel Durum",
        "nav.products": "Ürün Yönetimi",
        "nav.warehouses": "Depo & Tedarikçiler",
        "nav.loading": "Araç & Güvenli Yükleme",
        "nav.tracking": "Canlı Sevkiyat Takip",
        "nav.forecasting": "Talep & Kâr Planlama",
        "sidebar.systemOnline": "Sistem Çevrimiçi",
        "header.subtitle": "Akıllı lojistik ve tedarik kontrol merkezi",
        "notif.title": "Bildirimler & Uyarılar",
        "notif.clearAll": "Temizle",
        "user.role": "Lojistik Müdürü",
        
        // Login Page
        "login.title": "Sistem Girişi",
        "login.subtitle": "Kontrol paneline erişmek için bilgilerinizi girin",
        "login.email": "E-posta Adresi",
        "login.password": "Şifre",
        "login.forgotPwd": "Şifremi Unuttum",
        "login.signInBtn": "Giriş Yap",
        "login.resetTitle": "Şifre Sıfırlama",
        "login.resetDesc": "Sıfırlama bağlantısı gönderilecek e-posta adresini girin:",
        "login.cancel": "İptal",
        "login.send": "Gönder",
        "login.failed": "Hata: Geçersiz e-posta adresi veya şifre!",
        "login.resetSent": "Şifre sıfırlama e-postası başarıyla gönderildi!",
        "login.enterEmail": "Lütfen geçerli bir e-posta adresi girin.",
        
        // Dashboard
        "kpi.activeShipments": "Aktif Sevkiyatlar",
        "kpi.depotCapacity": "Depo Doluluk Oranı",
        "kpi.estimatedProfit": "Aylık Tahmini Kâr",
        "kpi.safetyStatus": "Kritik Riskler",
        "dash.shipmentOverview": "Sevkiyat Dağılımı ve Durumu",
        "dash.liveLog": "Canlı İşlem ve Uyarı Günlüğü",
        
        // Products
        "prod.catalog": "Ürün Kataloğu",
        "prod.searchPlaceholder": "Ürün veya Barkod Ara...",
        "prod.barcode": "Barkod",
        "prod.name": "Ürün Adı",
        "prod.dims": "Boyutlar (En x Boy x Yük)",
        "prod.volume": "Hacim (m³)",
        "prod.weight": "Ağırlık (kg)",
        "prod.color": "Renk",
        "prod.handling": "Hassasiyet",
        "prod.supplier": "Tedarikçi",
        "prod.actions": "Aksiyon",
        "prod.addNew": "Yeni Ürün Tanımla",
        
        // Form
        "form.name": "Ürün Adı",
        "form.barcode": "Barkod No",
        "form.color": "Renk",
        "form.width": "En (cm)",
        "form.length": "Boy (cm)",
        "form.height": "Yükseklik (cm)",
        "form.weight": "Ağırlık (kg)",
        "form.temp": "Sıcaklık Grubu",
        "form.tempAmbient": "Standart (Oda Sıcaklığı)",
        "form.tempCold": "Soğuk Zincir (2-8°C)",
        "form.tempFrozen": "Donmuş (-18°C)",
        "form.fragile": "Kırılganlık / Dayanıklılık",
        "form.fragileOpt": "Hassasiyet / Kırılgan",
        "form.durable": "Dayanıklı Standard",
        "form.ultraFragile": "Çok Hassas (Cam/Elektronik)",
        "form.supplier": "Tedarikçi Firma",
        "form.saveBtn": "Ürünü Kaydet",
        "form.warehouse": "Depo Seçimi",
        "form.moveType": "Hareket Tipi",
        "form.moveIn": "Depo Girişi (Mal Kabul)",
        "form.moveOut": "Depo Çıkışı (Sevkiyat)",
        "form.product": "Ürün",
        "form.qty": "Miktar (Adet)",
        "form.submitMove": "Hareketi İşle",
        
        // Warehouses
        "wh.stockMove": "Stok Giriş / Çıkış Hareketi",
        "wh.supplierTitle": "Tedarikçi & Depo İlişki Matrisi",
        "wh.capacityWeight": "Ağırlık Yükü",
        "wh.capacityVol": "Hacim Yükü",
        
        // Loading
        "load.cargoPrep": "Kargo Hazırlık ve Yükleme Listesi",
        "load.selectDesc": "Aşağıdaki aktif envanterden sevkiyat için yüklemek istediğiniz adetleri belirleyin:",
        "load.available": "Mevcut Stok",
        "load.specs": "Ağırlık/Hacim",
        "load.toLoad": "Yüklenecek Adet",
        "load.optimizeBtn": "Güvenli Yüklemeyi Hesapla",
        "load.clearBtn": "Seçimleri Sıfırla",
        "load.optimizerResult": "Akıllı Yükleme ve Araç Eşleştirme Raporu",
        "load.awaitingInput": "Yükleme Hesaplanması Bekleniyor",
        "load.awaitingDesc": "Sol panelden ürün miktarlarını girin ve optimizasyonu başlatın.",
        "load.safeLoadingPlan": "Güvenli Yerleşim Planı (Araç Kesiti)",
        "load.legendHeavy": "Ağır (Alt)",
        "load.legendFragile": "Hassas (Üst)",
        "load.legendCold": "Soğuk",
        "load.bayEmpty": "Araç yükü boş. Planlama yapın.",
        "load.safetyChecklist": "Güvenlik ve Uyum Kontrol Listesi",
        
        // Checklist items
        "check.init": "Sistem optimize yerleşime hazır.",
        "check.recc": "Önerilen Ulaşım Aracı: ",
        "check.totalWeight": "Toplam Kargo Ağırlığı: ",
        "check.totalVolume": "Toplam Kargo Hacmi: ",
        "check.coldReef": "Soğuk zincir kargosu tespit edildi. Reefer Tır (Soğutmalı) atandı.",
        "check.coldWarn": "DİKKAT: Soğuk zincir kargosu standart araçta taşınamaz!",
        "check.heavyBottom": "Ağır yükler (alt katmanda) zemin güvenliğini sağlıyor.",
        "check.heavyTopViolation": "GÜVENLİK İHLALİ: Ağır kargolar hafif kargoların üstüne yerleştirilemez!",
        "check.fragileSafe": "Kırılgan kargolar en üst katmanda, ezilme riski yok.",
        "check.fragileViolation": "GÜVENLİK İHLALİ: Kırılgan kargoların üstüne yük yerleştirilmiş!",
        
        // Tracking
        "track.liveMap": "Aktif Sevkiyat Haritası ve Güzergahlar",
        "track.simMode": "Simülasyon Modu Aktif",
        "track.pauseSim": "Simülasyonu Duraklat",
        "track.startSim": "Simülasyonu Başlat",
        "track.vehicleTelemetry": "Seçili Araç Telemetrisi",
        "track.selectVehicle": "Vehicle to Monitor:",
        "track.speed": "Hız",
        "track.temp": "Kargo Isısı",
        "track.eta": "Tahmini Varış (ETA)",
        "track.cargoWeight": "Kargo Yükü",
        "track.tempHistory": "Sıcaklık ve Nem Zaman Grafiği",
        "track.simulateAnomaly": "Çevresel Faktörleri Simüle Et",
        "track.hotWeather": "Aşırı Sıcak Hava",
        "track.trafficDelay": "Yol Çalışması / Gecikme",
        "track.hvacFail": "Klima Arızası",
        "track.hvacFixed": "Klima Arızası Giderildi",
        "track.tempWarning": "YÜKSEK SICAKLIK UYARISI: Soğuk zincir bozulma riski!",
        "track.etaUpdated": "ETA Güncellendi: Trafik gecikmesi yaşanıyor.",
        
        // Forecasting
        "fore.scenarioPlanner": "Arz-Talep Senaryo Planlayıcı",
        "fore.desc": "Fiyat ve dış pazar etkenlerini ayarlayarak kârlı sipariş ve stok seviyelerini simüle edin:",
        "fore.price": "Birim Satış Fiyatı (₺)",
        "fore.marketing": "Pazarlama Bütçesi (Aylık)",
        "fore.seasonality": "Mevsimsel Talep Çarpanı",
        "fore.seasonNormal": "Normal Dönem (1.0x)",
        "fore.seasonHigh": "Yüksek Sezon / Kampanya (1.4x)",
        "fore.seasonLow": "Düşük Sezon (0.7x)",
        "fore.supplyDisruption": "Tedarikçi Gecikme Riski",
        "fore.expectedDemand": "Beklenen Aylık Talep",
        "fore.optimalOrder": "Önerilen Sipariş Miktarı",
        "fore.simulatedProfit": "Öngörülen Aylık Kâr",
        "fore.chartsTitle": "Talep Tahminleme ve Güvenli Stok Analizi",
        "fore.insightTitle": "Yapay Zekâ Sipariş ve Tedarik Tavsiyesi",
        "profile.myProfile": "Profilim",
        "profile.logout": "Çıkış Yap",
        "profile.modalTitle": "Operatör Profili",
        "profile.modalDesc": "Sistemdeki aktif kullanıcı bilgileri:",
        "profile.contactInfo": "İletişim Bilgileri",
        "profile.joinedDate": "Katılım Tarihi",
        "profile.cvTitle": "Özgeçmiş / CV",
        "profile.education": "Eğitim",
        "profile.experience": "İş Deneyimi",
        "profile.skills": "Uzmanlık Alanları"
    },
    en: {
        "nav.dashboard": "Overview Status",
        "nav.products": "Product Management",
        "nav.warehouses": "Depots & Suppliers",
        "nav.loading": "Vehicle & Safe Loading",
        "nav.tracking": "Live Shipment Tracking",
        "nav.forecasting": "Demand & Profit Planning",
        "sidebar.systemOnline": "System Online",
        "header.subtitle": "Smart logistics and supply control hub",
        "notif.title": "Notifications & Alerts",
        "notif.clearAll": "Clear All",
        "user.role": "Logistics Manager",
        
        // Login Page
        "login.title": "System Sign In",
        "login.subtitle": "Enter credentials to access dashboard panel",
        "login.email": "Email Address",
        "login.password": "Password",
        "login.forgotPwd": "Forgot Password",
        "login.signInBtn": "Sign In",
        "login.resetTitle": "Password Reset",
        "login.resetDesc": "Enter your email address to receive reset link:",
        "login.cancel": "Cancel",
        "login.send": "Send",
        "login.failed": "Error: Invalid email address or password!",
        "login.resetSent": "Password reset link sent successfully!",
        "login.enterEmail": "Please enter a valid email address.",
        
        // Dashboard
        "kpi.activeShipments": "Active Shipments",
        "kpi.depotCapacity": "Depot Capacity Rate",
        "kpi.estimatedProfit": "Est. Monthly Profit",
        "kpi.safetyStatus": "Critical Risks",
        "dash.shipmentOverview": "Shipment Distribution & Status",
        "dash.liveLog": "Live Operations & Warning Log",
        
        // Products
        "prod.catalog": "Product Catalog",
        "prod.searchPlaceholder": "Search Product or Barcode...",
        "prod.barcode": "Barcode",
        "prod.name": "Product Name",
        "prod.dims": "Dimensions (W x L x H)",
        "prod.volume": "Volume (m³)",
        "prod.weight": "Weight (kg)",
        "prod.color": "Color",
        "prod.handling": "Sensitivity",
        "prod.supplier": "Supplier",
        "prod.actions": "Action",
        "prod.addNew": "Define New Product",
        
        // Form
        "form.name": "Product Name",
        "form.barcode": "Barcode No",
        "form.color": "Color",
        "form.width": "Width (cm)",
        "form.length": "Length (cm)",
        "form.height": "Height (cm)",
        "form.weight": "Weight (kg)",
        "form.temp": "Temperature Group",
        "form.tempAmbient": "Standard (Ambient Temp)",
        "form.tempCold": "Cold Chain (2-8°C)",
        "form.tempFrozen": "Frozen (-18°C)",
        "form.fragile": "Fragility / Durability",
        "form.fragileOpt": "Sensitive / Fragile",
        "form.durable": "Durable Standard",
        "form.ultraFragile": "Ultra Sensitive (Glass/Electronics)",
        "form.supplier": "Supplier Company",
        "form.saveBtn": "Save Product",
        "form.warehouse": "Select Warehouse",
        "form.moveType": "Movement Type",
        "form.moveIn": "Warehouse Input (Check-in)",
        "form.moveOut": "Warehouse Output (Dispatch)",
        "form.product": "Product",
        "form.qty": "Quantity (Units)",
        "form.submitMove": "Process Transaction",
        
        // Warehouses
        "wh.stockMove": "Stock Input / Output Movement",
        "wh.supplierTitle": "Supplier & Depot Relationship Matrix",
        "wh.capacityWeight": "Weight Load",
        "wh.capacityVol": "Volume Load",
        
        // Loading
        "load.cargoPrep": "Cargo Preparation & Loading List",
        "load.selectDesc": "Select the quantities you want to load from active inventory for shipment:",
        "load.available": "Available Stock",
        "load.specs": "Weight/Volume",
        "load.toLoad": "Quantity to Load",
        "load.optimizeBtn": "Calculate Safe Loading",
        "load.clearBtn": "Reset Selections",
        "load.optimizerResult": "Smart Loading & Vehicle Match Report",
        "load.awaitingInput": "Awaiting Loading Calculation",
        "load.awaitingDesc": "Enter product quantities on the left panel and start optimization.",
        "load.safeLoadingPlan": "Safe Loading Plan (Vehicle Cross-Section)",
        "load.legendHeavy": "Heavy (Bottom)",
        "load.legendFragile": "Fragile (Top)",
        "load.legendCold": "Cold",
        "load.bayEmpty": "Vehicle load is empty. Plan shipment.",
        "load.safetyChecklist": "Safety & Compliance Checklist",
        
        // Checklist items
        "check.init": "System is ready for optimized loading layout.",
        "check.recc": "Recommended Vehicle: ",
        "check.totalWeight": "Total Cargo Weight: ",
        "check.totalVolume": "Total Cargo Volume: ",
        "check.coldReef": "Cold chain cargo detected. Reefer Truck (Refrigerated) assigned.",
        "check.coldWarn": "WARNING: Cold chain cargo cannot be transported in a standard vehicle!",
        "check.heavyBottom": "Heavy cargo (at the bottom layer) secures ground safety.",
        "check.heavyTopViolation": "SAFETY VIOLATION: Heavy cargo cannot be placed on top of light cargo!",
        "check.fragileSafe": "Fragile items are at the top layer, no crushing risk.",
        "check.fragileViolation": "SAFETY VIOLATION: Cargo stacked on top of fragile items!",
        
        // Tracking
        "track.liveMap": "Active Shipments Map and Routes",
        "track.simMode": "Simulation Mode Active",
        "track.pauseSim": "Pause Simulation",
        "track.startSim": "Start Simulation",
        "track.vehicleTelemetry": "Selected Vehicle Telemetry",
        "track.selectVehicle": "Vehicle to Monitor:",
        "track.speed": "Speed",
        "track.temp": "Cargo Temp",
        "track.eta": "ETA",
        "track.cargoWeight": "Cargo Load",
        "track.tempHistory": "Temperature and Humidity Log",
        "track.simulateAnomaly": "Simulate Environmental Anomaly",
        "track.hotWeather": "Extreme Hot Weather",
        "track.trafficDelay": "Road Work / Delay",
        "track.hvacFail": "AC System Failure",
        "track.hvacFixed": "AC System Repaired",
        "track.tempWarning": "HIGH TEMP WARNING: Cold chain degradation risk!",
        "track.etaUpdated": "ETA Updated: Traffic delays ahead.",
        
        // Forecasting
        "fore.scenarioPlanner": "Supply-Demand Scenario Planner",
        "fore.desc": "Set price and external market factors to simulate profitable order and stock levels:",
        "fore.price": "Unit Selling Price ($)",
        "fore.marketing": "Marketing Budget (Monthly)",
        "fore.seasonality": "Seasonal Demand Multiplier",
        "fore.seasonNormal": "Normal Period (1.0x)",
        "fore.seasonHigh": "High Season / Promotion (1.4x)",
        "fore.seasonLow": "Low Season (0.7x)",
        "fore.supplyDisruption": "Supplier Delay Risk",
        "fore.expectedDemand": "Expected Monthly Demand",
        "fore.optimalOrder": "Recommended Order Qty",
        "fore.simulatedProfit": "Predicted Monthly Profit",
        "fore.chartsTitle": "Demand Forecasting and Safety Stock Analysis",
        "fore.insightTitle": "AI Supply and Ordering Recommendation",
        "profile.myProfile": "My Profile",
        "profile.logout": "Log Out",
        "profile.modalTitle": "Operator Profile",
        "profile.modalDesc": "Active user credentials in system:",
        "profile.contactInfo": "Contact Information",
        "profile.joinedDate": "Joined Date",
        "profile.cvTitle": "Resume / CV",
        "profile.education": "Education",
        "profile.experience": "Work Experience",
        "profile.skills": "Core Expertise"
    }
};

// --- Application State ---
let currentLang = 'tr';
let products = [
    { barcode: "869012345678", name: "65\" OLED TV", width: 90, length: 150, height: 20, volume: 0.27, weight: 22, color: "Siyah/Black", fragility: "fragile", temp: "ambient", supplier: "Anadolu Elektronik" },
    { barcode: "869112233445", name: "Bio-Aşı Tüpü / Bio-Vaccine", width: 15, length: 15, height: 10, volume: 0.002, weight: 1.2, color: "Şeffaf/Clear", fragility: "ultra-fragile", temp: "cold", supplier: "Akdeniz Gıda & Sağlık" },
    { barcode: "869334455667", name: "Çelik Profil Seti / Steel Rods", width: 40, length: 300, height: 30, volume: 0.36, weight: 350, color: "Gri/Grey", fragility: "durable", temp: "ambient", supplier: "Kuzey Metal Sanayi" },
    { barcode: "869556677889", name: "Dondurma Kutusu / Ice Cream Box", width: 30, length: 40, height: 25, volume: 0.03, weight: 6, color: "Beyaz/White", fragility: "fragile", temp: "frozen", supplier: "Akdeniz Gıda & Sağlık" },
    { barcode: "869778899001", name: "Endüstriyel Boya / Paint Bucket", width: 30, length: 30, height: 40, volume: 0.036, weight: 25, color: "Kırmızı/Red", fragility: "durable", temp: "ambient", supplier: "Ege Lojistik A.Ş." }
];

let warehouses = [
    { id: "W1", name: { tr: "İstanbul Ana Dağıtım Hub", en: "Istanbul Main Distribution Hub" }, maxWeight: 50000, maxVolume: 1000, currentWeight: 12500, currentVolume: 120, stock: { "869012345678": 100, "869334455667": 15, "869778899001": 200 } },
    { id: "W2", name: { tr: "İzmir Soğuk Depo", en: "Izmir Cold Storage" }, maxWeight: 15000, maxVolume: 300, currentWeight: 3200, currentVolume: 25, stock: { "869112233445": 1200, "869556677889": 350 } },
    { id: "W3", name: { tr: "Ankara Lojistik Merkezi", en: "Ankara Logistics Center" }, maxWeight: 30000, maxVolume: 700, currentWeight: 5100, currentVolume: 42, stock: { "869012345678": 40, "869778899001": 90 } }
];

let suppliers = [
    { name: "Anadolu Elektronik", leadTime: "3 Gün / Days", suppliedProducts: ["65\" OLED TV"], depots: ["W1", "W3"] },
    { name: "Akdeniz Gıda & Sağlık", leadTime: "1 Gün / Day", suppliedProducts: ["Bio-Aşı Tüpü / Bio-Vaccine", "Dondurma Kutusu / Ice Cream Box"], depots: ["W2"] },
    { name: "Kuzey Metal Sanayi", leadTime: "7 Gün / Days", suppliedProducts: ["Çelik Profil Seti / Steel Rods"], depots: ["W1"] },
    { name: "Ege Lojistik A.Ş.", leadTime: "2 Gün / Days", suppliedProducts: ["Endüstriyel Boya / Paint Bucket"], depots: ["W1", "W3"] }
];

let vehicles = [
    { id: "V1", name: "Minivan Express (V1)", type: "ambient", maxWeight: 1200, maxVolume: 6, active: false },
    { id: "T1", name: "Standart Kargo Kamyonu (T1)", type: "ambient", maxWeight: 8000, maxVolume: 45, active: true },
    { id: "T2", name: "Reefer Soğutmalı Tır (T2)", type: "cold", maxWeight: 18000, maxVolume: 80, active: true }
];

let activityLogs = [
    { type: "info", time: "18:45", title: { tr: "Depo Girişi Başarılı", en: "Warehouse Check-in Successful" }, desc: { tr: "Anadolu Elektronik firmasından 15 adet OLED TV W1 deposuna teslim alındı.", en: "15 OLED TVs received from Anadolu Elektronik at W1 depot." } },
    { type: "green", time: "17:30", title: { tr: "Yükleme Planı Optimize Edildi", en: "Loading Plan Optimized" }, desc: { tr: "T2 aracı için soğuk zincir yerleşim planı doğrulamadan geçti.", en: "Cold chain layout plan for vehicle T2 passed validation." } },
    { type: "yellow", time: "16:15", title: { tr: "Sıcaklık Dalgalanması", en: "Temperature Fluctuation" }, desc: { tr: "T2 Soğuk zincir tırında nem düzeyi %55 sınırına yaklaştı.", en: "Humidity level in T2 cold chain truck approached 55% boundary." } }
];

// --- Simulated Telemetry State ---
let simActive = true;
let telemetry = {
    T1: { speed: 82, temp: 24, humidity: 40, eta: 180, totalMinutes: 180, loadPct: 72, route: 'route-north', length: 580, progress: 0.25, state: 'normal' },
    T2: { speed: 78, temp: 4.2, humidity: 42, eta: 220, totalMinutes: 220, loadPct: 88, route: 'route-south', length: 620, progress: 0.15, state: 'normal' }
};

// --- Charts References ---
let chartShipmentsInst = null;
let chartTelemetryInst = null;
let chartForecastInst = null;

// --- Initialize App ---
document.addEventListener("DOMContentLoaded", () => {
    // Apply initial translations
    applyLanguage(currentLang);
    
    // Tab switching
    initTabs();
    
    // Fill Supplier selectors & table elements
    renderProducts();
    renderWarehouses();
    renderSuppliers();
    initForms();
    initNotifications();
    
    // Load Cargo & Vehicle Optimizer
    initOptimizer();
    
    // Start Simulation Loops
    initSimulator();
    
    // Setup Forecasting
    initForecaster();
    
    // Initialize Login System
    initLogin();
    
    // Initial UI Icons render
    lucide.createIcons();
});

// --- Multi-Language Engine ---
function applyLanguage(lang) {
    currentLang = lang;
    
    // Update active state in toggle buttons
    document.getElementById("btn-lang-tr").classList.toggle("active", lang === 'tr');
    document.getElementById("btn-lang-en").classList.toggle("active", lang === 'en');
    
    // Loop through translate items
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Translate inputs placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (translations[lang][key]) {
            el.setAttribute("placeholder", translations[lang][key]);
        }
    });

    // Translate dynamic tables & components
    renderProducts();
    renderWarehouses();
    renderSuppliers();
    updateDashboardKPIs();
    updateChecklistUI();
    renderCargoSelectionTable();
    updateTelemetryUI();
    
    // Update Chart labels if graphs are initialized
    updateChartsLanguage();
}

document.getElementById("btn-lang-tr").addEventListener("click", () => applyLanguage('tr'));
document.getElementById("btn-lang-en").addEventListener("click", () => applyLanguage('en'));

// --- Tab Controller ---
function initTabs() {
    document.querySelectorAll(".nav-item").forEach(btn => {
        btn.addEventListener("click", () => {
            // Remove active states
            document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
            document.querySelectorAll(".tab-content").forEach(tc => tc.classList.remove("active"));
            
            // Add active states
            btn.classList.add("active");
            const tabId = btn.getAttribute("data-tab");
            const tabEl = document.getElementById(`tab-${tabId}`);
            if (tabEl) tabEl.classList.add("active");
            
            // Update Page Title
            const titleKey = btn.querySelector("span").getAttribute("data-i18n");
            const pageTitleEl = document.getElementById("page-title");
            pageTitleEl.setAttribute("data-i18n", titleKey);
            pageTitleEl.textContent = translations[currentLang][titleKey];
            
            // Resize Charts upon tab activation to prevent scaling bugs
            setTimeout(() => {
                if (chartShipmentsInst) chartShipmentsInst.resize();
                if (chartTelemetryInst) chartTelemetryInst.resize();
                if (chartForecastInst) chartForecastInst.resize();
            }, 100);
        });
    });
}

// --- Notifications Management ---
function initNotifications() {
    const bellBtn = document.getElementById("bell-btn");
    const dropdown = document.getElementById("notification-dropdown");
    const clearBtn = document.getElementById("clear-notifs");
    
    bellBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdown.classList.toggle("active");
    });
    
    document.addEventListener("click", () => {
        dropdown.classList.remove("active");
    });
    
    dropdown.addEventListener("click", (e) => e.stopPropagation());
    
    clearBtn.addEventListener("click", () => {
        activityLogs = [];
        renderNotifications();
        updateDashboardKPIs();
    });
    
    renderNotifications();
}

function renderNotifications() {
    const listEl = document.getElementById("notification-list");
    const countEl = document.getElementById("alert-count");
    listEl.innerHTML = "";
    
    const alerts = activityLogs.filter(log => log.type === "red" || log.type === "yellow");
    countEl.textContent = alerts.length;
    countEl.style.display = alerts.length > 0 ? "flex" : "none";
    
    if (activityLogs.length === 0) {
        listEl.innerHTML = `<div class="notif-item"><div class="notif-text" style="text-align:center;color:#64748b">${currentLang === 'tr' ? 'Yeni bildirim yok' : 'No new notifications'}</div></div>`;
        return;
    }
    
    activityLogs.slice(0, 5).forEach(log => {
        const item = document.createElement("div");
        item.className = `notif-item ${log.type === 'red' ? 'danger' : log.type === 'yellow' ? 'warning' : 'info'}`;
        item.innerHTML = `
            <div class="notif-text">
                <div class="notif-title">${log.title[currentLang]}</div>
                <div class="notif-desc">${log.desc[currentLang]}</div>
                <div class="notif-time">${log.time}</div>
            </div>
        `;
        listEl.appendChild(item);
    });
}

function addLog(type, trTitle, enTitle, trDesc, enDesc) {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    const newLog = {
        type: type,
        time: timeStr,
        title: { tr: trTitle, en: enTitle },
        desc: { tr: trDesc, en: enDesc }
    };
    
    activityLogs.unshift(newLog);
    renderNotifications();
    renderActivityLog();
    updateDashboardKPIs();
}

function renderActivityLog() {
    const logEl = document.getElementById("activity-log");
    if (!logEl) return;
    logEl.innerHTML = "";
    
    activityLogs.forEach(log => {
        const item = document.createElement("div");
        item.className = "activity-item";
        
        let icon = "info";
        if (log.type === "green") icon = "check-circle";
        if (log.type === "yellow") icon = "alert-triangle";
        if (log.type === "red") icon = "shield-alert";
        
        item.innerHTML = `
            <div class="act-dot ${log.type}">
                <i data-lucide="${icon}"></i>
            </div>
            <div class="act-content">
                <div class="act-header">
                    <span class="act-title">${log.title[currentLang]}</span>
                    <span class="act-time">${log.time}</span>
                </div>
                <div class="act-desc">${log.desc[currentLang]}</div>
            </div>
        `;
        logEl.appendChild(item);
    });
    
    lucide.createIcons();
}

// --- Dashboard KPI Updates & Chart ---
function updateDashboardKPIs() {
    // Estimate total current profit based on inventory and active transportations
    const activeShipments = Object.values(telemetry).filter(t => t.progress < 1.0).length;
    document.getElementById("kpi-active-shipments").textContent = `${activeShipments} / ${Object.keys(telemetry).length}`;
    
    // Warehouses capacity
    let totalMaxVol = 0;
    let totalCurVol = 0;
    warehouses.forEach(w => {
        totalMaxVol += w.maxVolume;
        totalCurVol += w.currentVolume;
    });
    const capPct = ((totalCurVol / totalMaxVol) * 100).toFixed(1);
    document.getElementById("kpi-depot-cap").textContent = `${capPct}%`;
    
    // Risks Count
    const risksCount = activityLogs.filter(log => log.type === "red").length;
    document.getElementById("kpi-risks").textContent = `${risksCount} ${currentLang === 'tr' ? 'Aktif' : 'Active'}`;
    
    // Render live activity log in Dashboard
    renderActivityLog();
    
    // Initialize Dashboard Chart
    initDashboardChart();
}

function initDashboardChart() {
    const ctx = document.getElementById('chartShipments');
    if (!ctx) return;
    
    const dataLabels = currentLang === 'tr' 
        ? ['Depoda Stoklu', 'Transit Halinde', 'Teslim Edildi', 'Gecikmeli']
        : ['Stocked in Depot', 'In Transit', 'Delivered', 'Delayed'];
        
    if (chartShipmentsInst) {
        chartShipmentsInst.data.labels = dataLabels;
        chartShipmentsInst.update();
        return;
    }
    
    chartShipmentsInst = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: dataLabels,
            datasets: [{
                data: [45, 25, 20, 10],
                backgroundColor: ['#3b82f6', '#06b6d4', '#10b981', '#ef4444'],
                borderWidth: 2,
                borderColor: '#161e31'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#94a3b8',
                        font: { family: 'Outfit', size: 12 }
                    }
                }
            }
        }
    });
}

// --- Products Module ---
function renderProducts() {
    const tbody = document.getElementById("products-tbody");
    if (!tbody) return;
    tbody.innerHTML = "";
    
    const searchVal = document.getElementById("search-product").value.toLowerCase();
    
    const filteredProducts = products.filter(p => 
        p.name.toLowerCase().includes(searchVal) || 
        p.barcode.includes(searchVal)
    );
    
    filteredProducts.forEach(p => {
        const tr = document.createElement("tr");
        
        let tempLabel = translations[currentLang][`form.tempAmbient`].split(' ')[0];
        if (p.temp === 'cold') tempLabel = translations[currentLang][`form.tempCold`].split(' ')[0];
        if (p.temp === 'frozen') tempLabel = translations[currentLang][`form.tempFrozen`].split(' ')[0];
        
        let fragLabel = translations[currentLang][`form.durable`].split(' ')[0];
        if (p.fragility === 'fragile') fragLabel = translations[currentLang][`form.fragileOpt`].split(' ')[0];
        if (p.fragility === 'ultra-fragile') fragLabel = translations[currentLang][`form.ultraFragile`].split(' ')[0];
        
        tr.innerHTML = `
            <td><code class="font-blue">${p.barcode}</code></td>
            <td><strong>${p.name}</strong></td>
            <td>${p.width} x ${p.length} x ${p.height} cm</td>
            <td>${p.volume.toFixed(3)} m³</td>
            <td>${p.weight} kg</td>
            <td>${p.color}</td>
            <td>
                <span class="badge-label ${p.temp}">${tempLabel}</span>
                <span class="badge-label ${p.fragility}">${fragLabel}</span>
            </td>
            <td>${p.supplier}</td>
            <td>
                <button class="danger-btn" onclick="deleteProduct('${p.barcode}')">
                    <i data-lucide="trash-2"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    
    lucide.createIcons();
}

function deleteProduct(barcode) {
    products = products.filter(p => p.barcode !== barcode);
    addLog(
        "red", 
        "Ürün Silindi", "Product Deleted", 
        `${barcode} barkod numaralı ürün veri tabanından kaldırıldı.`, `${barcode} barcode product has been removed from database.`
    );
    renderProducts();
    renderCargoSelectionTable();
}

// Search products listener
document.getElementById("search-product").addEventListener("input", renderProducts);

// --- Warehouses & Suppliers Module ---
function renderWarehouses() {
    const container = document.getElementById("warehouse-cards-container");
    const selectMoveWH = document.getElementById("move-warehouse");
    if (!container) return;
    
    container.innerHTML = "";
    selectMoveWH.innerHTML = "";
    
    warehouses.forEach(w => {
        // Calculate current weight and volume totals based on stock
        let curWeight = 0;
        let curVol = 0;
        
        Object.entries(w.stock).forEach(([barcode, qty]) => {
            const prod = products.find(p => p.barcode === barcode);
            if (prod) {
                curWeight += prod.weight * qty;
                curVol += prod.volume * qty;
            }
        });
        
        w.currentWeight = Math.round(curWeight);
        w.currentVolume = parseFloat(curVol.toFixed(2));
        
        // Percentages
        const weightPct = ((w.currentWeight / w.maxWeight) * 100).toFixed(1);
        const volPct = ((w.currentVolume / w.maxVolume) * 100).toFixed(1);
        const highestPct = Math.max(weightPct, volPct);
        
        const isHigh = highestPct > 80;
        
        const card = document.createElement("div");
        card.className = "warehouse-card dashboard-panel";
        card.innerHTML = `
            <div class="wh-header">
                <span class="wh-name">${w.name[currentLang]}</span>
                <span class="wh-status-txt">${w.id}</span>
            </div>
            
            <div class="capacity-meter-container">
                <label>${translations[currentLang]["wh.capacityWeight"]} (${w.currentWeight} / ${w.maxWeight} kg)</label>
                <div class="capacity-bar">
                    <div class="capacity-fill ${isHigh ? 'high' : ''}" style="width: ${Math.min(weightPct, 100)}%"></div>
                </div>
                <div class="capacity-details">
                    <span>${weightPct}% Dolu / Full</span>
                    <span>${w.maxWeight - w.currentWeight} kg boş / remaining</span>
                </div>
            </div>

            <div class="capacity-meter-container">
                <label>${translations[currentLang]["wh.capacityVol"]} (${w.currentVolume} / ${w.maxVolume} m³)</label>
                <div class="capacity-bar">
                    <div class="capacity-fill ${isHigh ? 'high' : ''}" style="width: ${Math.min(volPct, 100)}%"></div>
                </div>
                <div class="capacity-details">
                    <span>${volPct}% Dolu / Full</span>
                    <span>${(w.maxVolume - w.currentVolume).toFixed(1)} m³ boş / remaining</span>
                </div>
            </div>
            
            <div class="wh-specs">
                <div class="wh-spec-item"><i data-lucide="package"></i> ${Object.keys(w.stock).length} Çeşit Ürün / SKU Types</div>
            </div>
        `;
        container.appendChild(card);
        
        // Add to form dropdown
        const opt = document.createElement("option");
        opt.value = w.id;
        opt.textContent = w.name[currentLang];
        selectMoveWH.appendChild(opt);
    });
    
    lucide.createIcons();
}

function renderSuppliers() {
    const listEl = document.getElementById("suppliers-list");
    if (!listEl) return;
    listEl.innerHTML = "";
    
    suppliers.forEach(sup => {
        const depotsText = sup.depots.map(id => {
            const w = warehouses.find(wh => wh.id === id);
            return w ? w.name[currentLang].split(' ')[0] : id;
        }).join(', ');
        
        const card = document.createElement("div");
        card.className = "supplier-relation-card";
        card.innerHTML = `
            <div class="sup-header">
                <span class="sup-name">${sup.name}</span>
                <span class="sup-leadtime">${sup.leadTime}</span>
            </div>
            <div class="sup-prods">
                <strong>${currentLang === 'tr' ? 'Tedarik Edilen:' : 'Supplies:'}</strong> ${sup.suppliedProducts.join(', ')}
            </div>
            <div class="sup-linked-depots">
                <strong>${currentLang === 'tr' ? 'Bağlantılı Depolar:' : 'Linked Depots:'}</strong> 
                ${sup.depots.map(id => `<span class="depot-tag">${id}</span>`).join('')}
            </div>
        `;
        listEl.appendChild(card);
    });
}

// --- Forms and Data Entry Setup ---
function initForms() {
    const addProductForm = document.getElementById("add-product-form");
    const stockMoveForm = document.getElementById("stock-move-form");
    const selectSupplier = document.getElementById("prod-supplier");
    const selectMoveProduct = document.getElementById("move-product");
    
    // Fill product suppliers dropdown
    selectSupplier.innerHTML = "";
    suppliers.forEach(s => {
        const opt = document.createElement("option");
        opt.value = s.name;
        opt.textContent = s.name;
        selectSupplier.appendChild(opt);
    });
    
    // Fill movement product dropdown
    selectMoveProduct.innerHTML = "";
    products.forEach(p => {
        const opt = document.createElement("option");
        opt.value = p.barcode;
        opt.textContent = p.name;
        selectMoveProduct.appendChild(opt);
    });
    
    // New Product submission
    addProductForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const name = document.getElementById("prod-name").value;
        const barcode = document.getElementById("prod-barcode").value;
        const color = document.getElementById("prod-color").value || "Standart";
        const width = parseFloat(document.getElementById("prod-width").value) || 30;
        const length = parseFloat(document.getElementById("prod-length").value) || 40;
        const height = parseFloat(document.getElementById("prod-height").value) || 20;
        const weight = parseFloat(document.getElementById("prod-weight").value) || 2;
        const temp = document.getElementById("prod-temp").value;
        const fragility = document.getElementById("prod-fragility").value;
        const supplier = document.getElementById("prod-supplier").value;
        
        // Calculate volume in cubic meters (W * L * H / 1,000,000)
        const volume = (width * length * height) / 1000000;
        
        // Check duplicate barcode
        if (products.find(p => p.barcode === barcode)) {
            alert(currentLang === 'tr' ? 'Bu barkod numaralı ürün zaten mevcut!' : 'Product with this barcode already exists!');
            return;
        }
        
        const newProd = { barcode, name, width, length, height, volume, weight, color, fragility, temp, supplier };
        products.push(newProd);
        
        addLog(
            "info",
            "Yeni Ürün Tanımlandı", "New Product Defined",
            `"${name}" kataloğa eklendi (Barkod: ${barcode}).`, `"${name}" added to catalog (Barcode: ${barcode}).`
        );
        
        // Refresh views
        renderProducts();
        
        // Update stock move product dropdown
        const opt = document.createElement("option");
        opt.value = barcode;
        opt.textContent = name;
        selectMoveProduct.appendChild(opt);
        
        renderCargoSelectionTable();
        
        // Reset form
        addProductForm.reset();
    });
    
    // Stock Transaction submission
    stockMoveForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const whId = document.getElementById("move-warehouse").value;
        const type = document.getElementById("move-type").value;
        const barcode = document.getElementById("move-product").value;
        const qty = parseInt(document.getElementById("move-qty").value);
        
        const wh = warehouses.find(w => w.id === whId);
        const prod = products.find(p => p.barcode === barcode);
        
        if (!wh || !prod) return;
        
        if (type === "input") {
            // Check capacity limit
            const incomingWeight = prod.weight * qty;
            const incomingVol = prod.volume * qty;
            
            if (wh.currentWeight + incomingWeight > wh.maxWeight || wh.currentVolume + incomingVol > wh.maxVolume) {
                alert(currentLang === 'tr' ? 'Hata: Depo kapasite sınırları aşılıyor!' : 'Error: Warehouse capacity limits exceeded!');
                return;
            }
            
            // Add stock
            wh.stock[barcode] = (wh.stock[barcode] || 0) + qty;
            addLog(
                "green",
                "Mal Kabul İşlemi", "Warehouse Check-in",
                `${wh.id} deposuna ${qty} adet "${prod.name}" giriş yaptı.`, `${qty} units of "${prod.name}" received at depot ${wh.id}.`
            );
        } else {
            // Check current stock availability
            const currentStock = wh.stock[barcode] || 0;
            if (currentStock < qty) {
                alert(currentLang === 'tr' ? `Hata: Depoda yeterli stok yok! (Mevcut: ${currentStock})` : `Error: Insufficient stock! (Available: ${currentStock})`);
                return;
            }
            
            // Deduct stock
            wh.stock[barcode] -= qty;
            if (wh.stock[barcode] === 0) {
                delete wh.stock[barcode];
            }
            
            addLog(
                "info",
                "Depo Çıkış İşlemi", "Warehouse Check-out",
                `${wh.id} deposundan ${qty} adet "${prod.name}" çıkış yaptı.`, `${qty} units of "${prod.name}" dispatched from depot ${wh.id}.`
            );
        }
        
        // Refresh views
        renderWarehouses();
        renderCargoSelectionTable();
        updateDashboardKPIs();
        stockMoveForm.reset();
    });
}

// --- Smart Vehicle & Loading Assistant ---
let loadSelection = {}; // Store selected barcode -> quantity to load

function initOptimizer() {
    renderCargoSelectionTable();
    
    document.getElementById("btn-optimize-load").addEventListener("click", calculateOptimalLoading);
    document.getElementById("btn-clear-load").addEventListener("click", () => {
        loadSelection = {};
        renderCargoSelectionTable();
        clearLoadingBay();
    });
}

function renderCargoSelectionTable() {
    const tbody = document.getElementById("cargo-selection-tbody");
    if (!tbody) return;
    tbody.innerHTML = "";
    
    // Sum stock across all warehouses to get a total list of available stock
    const availableTotalStock = {};
    warehouses.forEach(wh => {
        Object.entries(wh.stock).forEach(([barcode, qty]) => {
            availableTotalStock[barcode] = (availableTotalStock[barcode] || 0) + qty;
        });
    });
    
    products.forEach(p => {
        const qtyAvailable = availableTotalStock[p.barcode] || 0;
        if (qtyAvailable === 0) return; // Skip out of stock
        
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>
                <strong>${p.name}</strong><br>
                <span style="font-size:0.75rem; color:var(--text-muted)">${p.barcode}</span>
            </td>
            <td>${qtyAvailable}</td>
            <td>${p.weight}kg / ${p.volume.toFixed(3)}m³</td>
            <td>
                <input type="number" min="0" max="${qtyAvailable}" value="${loadSelection[p.barcode] || 0}" 
                    data-barcode="${p.barcode}" onchange="updateLoadSelection(this)">
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function updateLoadSelection(input) {
    const barcode = input.getAttribute("data-barcode");
    const val = parseInt(input.value) || 0;
    if (val <= 0) {
        delete loadSelection[barcode];
    } else {
        loadSelection[barcode] = val;
    }
}

function clearLoadingBay() {
    const bay = document.getElementById("visual-loading-bay");
    bay.innerHTML = `<div class="bay-empty-state" data-i18n="load.bayEmpty">${translations[currentLang]["load.bayEmpty"]}</div>`;
    
    const recCard = document.getElementById("vehicle-rec-result");
    recCard.className = "vehicle-rec-card idled";
    recCard.querySelector(".rec-title").textContent = translations[currentLang]["load.awaitingInput"];
    recCard.querySelector(".rec-desc").textContent = translations[currentLang]["load.awaitingDesc"];
    recCard.querySelector(".rec-icon").innerHTML = `<i data-lucide="info"></i>`;
    
    const checklist = document.getElementById("loading-checklist");
    checklist.innerHTML = `<li class="checked"><i data-lucide="check-circle-2"></i> <span>${translations[currentLang]["check.init"]}</span></li>`;
    
    lucide.createIcons();
}

function calculateOptimalLoading() {
    let totalWeight = 0;
    let totalVolume = 0;
    let hasColdCargo = false;
    let cargoItemsToLoad = []; // Flatten array of all cargo objects to represent individual pieces
    
    Object.entries(loadSelection).forEach(([barcode, qty]) => {
        const prod = products.find(p => p.barcode === barcode);
        if (prod) {
            totalWeight += prod.weight * qty;
            totalVolume += prod.volume * qty;
            if (prod.temp === 'cold' || prod.temp === 'frozen') {
                hasColdCargo = true;
            }
            for (let i = 0; i < qty; i++) {
                cargoItemsToLoad.push({...prod});
            }
        }
    });
    
    if (cargoItemsToLoad.length === 0) {
        alert(currentLang === 'tr' ? 'Lütfen en az bir üründen yüklenecek miktar girin!' : 'Please enter quantities to load for at least one product!');
        return;
    }
    
    // Choose optimal vehicle
    let selectedVehicle = null;
    let safetyChecklistIssues = [];
    
    // Find vehicle matching temperature and capacities
    if (hasColdCargo) {
        // Must use Reefer Truck (T2)
        selectedVehicle = vehicles.find(v => v.id === "T2");
        safetyChecklistIssues.push({
            type: "check",
            textTR: translations["tr"]["check.coldReef"],
            textEN: translations["en"]["check.coldReef"]
        });
    } else {
        // Can use standard V1 or T1
        // Pick smallest vehicle that accommodates weight & volume
        selectedVehicle = vehicles.find(v => v.type === "ambient" && v.maxWeight >= totalWeight && v.maxVolume >= totalVolume);
        if (!selectedVehicle) {
            // Fallback to Reefer Truck but carrying ambient cargo
            selectedVehicle = vehicles.find(v => v.id === "T2");
        }
    }
    
    // Validate capacities
    if (!selectedVehicle || totalWeight > selectedVehicle.maxWeight || totalVolume > selectedVehicle.maxVolume) {
        // Overloaded!
        const recCard = document.getElementById("vehicle-rec-result");
        recCard.className = "vehicle-rec-card warning";
        recCard.querySelector(".rec-title").textContent = currentLang === 'tr' ? "Kapasite Aşımı!" : "Overload capacity!";
        recCard.querySelector(".rec-desc").textContent = currentLang === 'tr' 
            ? `Seçilen kargo (${totalWeight} kg / ${totalVolume.toFixed(2)} m³) filodaki en büyük aracın sınırlarını aşıyor.` 
            : `Selected cargo (${totalWeight} kg / ${totalVolume.toFixed(2)} m³) exceeds limits of the largest vehicle in the fleet.`;
        recCard.querySelector(".rec-icon").innerHTML = `<i data-lucide="alert-triangle"></i>`;
        lucide.createIcons();
        return;
    }
    
    // Display recommended vehicle
    const recCard = document.getElementById("vehicle-rec-result");
    recCard.className = "vehicle-rec-card recommended";
    recCard.querySelector(".rec-title").textContent = `${translations[currentLang]["check.recc"]} ${selectedVehicle.name}`;
    recCard.querySelector(".rec-desc").textContent = currentLang === 'tr'
        ? `Bu sevkiyat için yük gereksinimlerini (Ağırlık: ${totalWeight.toFixed(0)}kg, Hacim: ${totalVolume.toFixed(2)}m³) karşılayan en uygun araç seçilmiştir.`
        : `The most suitable vehicle meeting requirements (Weight: ${totalWeight.toFixed(0)}kg, Volume: ${totalVolume.toFixed(2)}m³) has been assigned for this shipment.`;
    recCard.querySelector(".rec-icon").innerHTML = `<i data-lucide="truck"></i>`;
    
    // Stacking optimization algorithm
    // Sort items by weight density (weight/volume) to place heaviest at the bottom
    cargoItemsToLoad.sort((a, b) => {
        const densityA = a.weight / a.volume;
        const densityB = b.weight / b.volume;
        return densityB - densityA; // Heavy density first
    });
    
    // Layout logic: Distribute into 3 layers (Tier 1 = Bottom, Tier 2 = Middle, Tier 3 = Top)
    const tierSize = Math.ceil(cargoItemsToLoad.length / 3);
    const tier1 = []; // Bottom
    const tier2 = []; // Middle
    const tier3 = []; // Top (Lightest / Fragile should go here)
    
    // Distribute based on rules:
    // Heavy must be bottom. Fragile must be top.
    const fragileItems = cargoItemsToLoad.filter(item => item.fragility === 'fragile' || item.fragility === 'ultra-fragile');
    const heavyItems = cargoItemsToLoad.filter(item => item.weight >= 100);
    const standardItems = cargoItemsToLoad.filter(item => item.weight < 100 && item.fragility === 'durable');
    
    // Try to pack heavy items in Tier 1
    heavyItems.forEach(item => {
        if (tier1.length < tierSize) tier1.push(item);
        else if (tier2.length < tierSize) tier2.push(item);
        else tier3.push(item);
    });
    
    // Standard items in middle/tier2
    standardItems.forEach(item => {
        if (tier1.length < tierSize) tier1.push(item);
        else if (tier2.length < tierSize) tier2.push(item);
        else tier3.push(item);
    });
    
    // Fragile items in top/tier3
    fragileItems.forEach(item => {
        if (tier3.length < tierSize) tier3.push(item);
        else if (tier2.length < tierSize) tier2.push(item);
        else tier1.push(item);
    });
    
    // Check loading violations
    // Violation 1: Heavy in top tier (Tier 3)
    const heavyInTop = tier3.some(item => item.weight >= 100);
    if (heavyInTop) {
        safetyChecklistIssues.push({
            type: "violation",
            textTR: translations["tr"]["check.heavyTopViolation"],
            textEN: translations["en"]["check.heavyTopViolation"]
        });
    } else {
        safetyChecklistIssues.push({
            type: "checked",
            textTR: translations["tr"]["check.heavyBottom"],
            textEN: translations["en"]["check.heavyBottom"]
        });
    }
    
    // Violation 2: Fragile in Tier 1 or Tier 2 with items on top of it
    const fragileCrushed = tier1.some(item => item.fragility === 'fragile' || item.fragility === 'ultra-fragile') || 
                            tier2.some(item => item.fragility === 'fragile' || item.fragility === 'ultra-fragile');
    if (fragileCrushed && (tier3.length > 0 || tier2.length > 0)) {
        safetyChecklistIssues.push({
            type: "violation",
            textTR: translations["tr"]["check.fragileViolation"],
            textEN: translations["en"]["check.fragileViolation"]
        });
    } else {
        safetyChecklistIssues.push({
            type: "checked",
            textTR: translations["tr"]["check.fragileSafe"],
            textEN: translations["en"]["check.fragileSafe"]
        });
    }
    
    // Violation 3: Cold chain item loaded in ambient vehicle
    const coldInAmbient = hasColdCargo && selectedVehicle.type === 'ambient';
    if (coldInAmbient) {
        safetyChecklistIssues.push({
            type: "violation",
            textTR: translations["tr"]["check.coldWarn"],
            textEN: translations["en"]["check.coldWarn"]
        });
    }
    
    // Render Loading checklist
    updateChecklistUI(safetyChecklistIssues);
    
    // Render Visual Loading Bay
    const bay = document.getElementById("visual-loading-bay");
    bay.innerHTML = "";
    
    const renderTier = (tierItems, tierNum) => {
        if (tierItems.length === 0) return;
        const tierDiv = document.createElement("div");
        tierDiv.className = `loaded-tier tier-${tierNum}`;
        
        tierItems.forEach(item => {
            let itemClass = "ambient";
            if (item.temp === 'cold' || item.temp === 'frozen') itemClass = "cold";
            else if (item.fragility === 'fragile' || item.fragility === 'ultra-fragile') itemClass = "fragile";
            else if (item.weight >= 100) itemClass = "heavy";
            
            const itemDiv = document.createElement("div");
            itemDiv.className = `loaded-cargo-item ${itemClass}`;
            itemDiv.title = `${item.name} (${item.weight} kg, ${item.volume} m³)`;
            itemDiv.textContent = item.name.substring(0, 12) + "...";
            tierDiv.appendChild(itemDiv);
        });
        
        bay.appendChild(tierDiv);
    };
    
    // Stacking: Tier 3 (top) first in HTML because we display flex column bottom-up, wait!
    // If the flex-direction is column (bottom-up), Tier 1 (bottom) is rendered first in HTML and displayed at the bottom.
    // So let's render Tier 3, then Tier 2, then Tier 1 so Tier 1 is at the bottom of the container.
    renderTier(tier3, 3);
    renderTier(tier2, 2);
    renderTier(tier1, 1);
    
    addLog(
        "green",
        "Yükleme Hesaplandı", "Loading Calculated",
        `${selectedVehicle.name} için güvenli yükleme planı hazırlandı. Toplam ${cargoItemsToLoad.length} parça.`,
        `Safe loading layout calculated for vehicle ${selectedVehicle.name}. Total ${cargoItemsToLoad.length} items.`
    );
    
    lucide.createIcons();
}

function updateChecklistUI(issues = []) {
    const checklist = document.getElementById("loading-checklist");
    if (!checklist) return;
    checklist.innerHTML = "";
    
    if (issues.length === 0) {
        checklist.innerHTML = `<li class="checked"><i data-lucide="check-circle-2"></i> <span>${translations[currentLang]["check.init"]}</span></li>`;
        lucide.createIcons();
        return;
    }
    
    issues.forEach(issue => {
        const li = document.createElement("li");
        li.className = issue.type;
        
        let icon = "check-circle-2";
        if (issue.type === "violation") icon = "shield-alert";
        if (issue.type === "warning") icon = "alert-triangle";
        
        const text = currentLang === 'tr' ? issue.textTR : issue.textEN;
        li.innerHTML = `<i data-lucide="${icon}"></i> <span>${text}</span>`;
        checklist.appendChild(li);
    });
    
    lucide.createIcons();
}

// --- Tracking Simulator Module ---
function initSimulator() {
    const toggleBtn = document.getElementById("btn-toggle-sim");
    const activeVehicleSelect = document.getElementById("active-vehicle-select");
    
    toggleBtn.addEventListener("click", () => {
        simActive = !simActive;
        toggleBtn.querySelector("span").textContent = simActive 
            ? translations[currentLang]["track.pauseSim"] 
            : translations[currentLang]["track.startSim"];
            
        toggleBtn.querySelector("i").setAttribute("data-lucide", simActive ? "pause" : "play");
        lucide.createIcons();
    });
    
    activeVehicleSelect.addEventListener("change", () => {
        updateTelemetryUI();
        initTelemetryChart();
    });
    
    // Anomaly Triggers
    document.getElementById("trigger-hot-weather").addEventListener("click", () => {
        const vehicle = activeVehicleSelect.value;
        if (vehicle === 'T2') {
            telemetry.T2.temp = 8.5; // Rise temp
            telemetry.T2.state = 'hot';
            addLog(
                "yellow",
                "Sıcaklık Aşımı Uyarısı (T2)", "Temperature Bound Exceeded (T2)",
                "Dış ortam sıcaklığı arttı. T2 kargo bölmesi 8.5°C'ye ulaştı!", "Outdoor temp increased. T2 cargo bay reached 8.5°C!"
            );
        } else {
            telemetry.T1.temp = 34; // Ambient truck gets very hot
            addLog(
                "yellow",
                "Kabinde Aşırı Isınma (T1)", "Cabin Overheating (T1)",
                "T1 standart nakliye kamyonu kasası 34°C'ye yükseldi. Hassas ürünleri kontrol edin.", "T1 standard cargo container rose to 34°C. Verify sensitive items."
            );
        }
        updateTelemetryUI();
    });
    
    document.getElementById("trigger-delay").addEventListener("click", () => {
        const vehicle = activeVehicleSelect.value;
        telemetry[vehicle].eta += 90; // Add 1.5 hours delay
        telemetry[vehicle].speed = 15; // Slow down (traffic jam)
        
        addLog(
            "yellow",
            "Güzergah Gecikmesi", "Route Delay",
            `${vehicle} güzergahında trafik kazası ve yol çalışması nedeniyle ETA güncellendi.`,
            `ETA updated due to a traffic incident and road work on route ${vehicle}.`
        );
        updateTelemetryUI();
    });
    
    document.getElementById("trigger-hvac-fail").addEventListener("click", () => {
        if (activeVehicleSelect.value !== 'T2') {
            alert(currentLang === 'tr' ? 'Klima arızası sadece Soğutmalı Tır (T2) için tetiklenebilir!' : 'AC failure can only be triggered for Reefers (T2)!');
            return;
        }
        telemetry.T2.temp = 14.8; // High temperature
        telemetry.T2.state = 'critical';
        
        addLog(
            "red",
            "Kritik HVAC Arızası (T2)", "Critical HVAC System Failure (T2)",
            "T2 soğutucu kompresörü durdu! Sıcaklık hızla 14.8°C seviyesine yükseldi!",
            "T2 cooler compressor halted! Temperature rapidly climbed to 14.8°C!"
        );
        updateTelemetryUI();
    });

    // Start Simulation Interval Loop
    setInterval(runSimulationStep, 2000);
    
    // Init Telemetry Chart
    initTelemetryChart();
}

function runSimulationStep() {
    if (!simActive) return;
    
    // Move vehicles along routes
    Object.keys(telemetry).forEach(vehicleId => {
        const tel = telemetry[vehicleId];
        
        // Progress movement
        if (tel.progress < 1.0) {
            // Speed affects how fast progress climbs
            const speedFactor = tel.speed / 100;
            tel.progress += 0.005 * speedFactor;
            if (tel.progress >= 1.0) {
                tel.progress = 1.0;
                tel.speed = 0;
                addLog(
                    "green",
                    `${vehicleId} Sevkiyatı Ulaştı`, `${vehicleId} Shipment Arrived`,
                    `${vehicleId} aracı teslimat noktasına güvenle giriş yaptı.`,
                    `Vehicle ${vehicleId} successfully entered the destination depot.`
                );
            }
            
            // ETA decreases as progress moves
            tel.eta = Math.max(0, Math.round(tel.totalMinutes * (1.0 - tel.progress)));
        }
        
        // Sim temperature fluctuations based on state
        if (vehicleId === 'T2') {
            if (tel.state === 'normal') {
                // Keep cold around 4.0°C
                tel.temp = parseFloat((4.0 + (Math.random() * 0.6 - 0.3)).toFixed(1));
            } else if (tel.state === 'hot') {
                // Slow decrease if AC fixes it, or stays hot
                tel.temp = parseFloat((tel.temp - 0.1).toFixed(1));
                if (tel.temp <= 4.5) {
                    tel.state = 'normal';
                }
            } else if (tel.state === 'critical') {
                // Temp keeps rising!
                tel.temp = parseFloat((tel.temp + 0.3).toFixed(1));
            }
        } else {
            // Ambient temperature
            tel.temp = parseFloat((22 + (Math.random() * 2 - 1)).toFixed(1));
        }
        
        // Minor speed changes
        if (tel.progress < 1.0 && tel.speed > 20) {
            tel.speed = Math.round(tel.speed + (Math.random() * 4 - 2));
        }
    });
    
    updateTelemetryUI();
    updateMapVehicles();
    updateTelemetryChartData();
}

function updateTelemetryUI() {
    const selectedVehicle = document.getElementById("active-vehicle-select").value;
    const tel = telemetry[selectedVehicle];
    if (!tel) return;
    
    document.getElementById("tel-speed").textContent = `${tel.speed} km/h`;
    
    const tempEl = document.getElementById("tel-temp");
    tempEl.textContent = `${tel.temp} °C`;
    
    // Style temp values if cold chain risks exist
    if (selectedVehicle === 'T2' && tel.temp > 8) {
        tempEl.style.color = '#ef4444';
        tempEl.style.textShadow = '0 0 10px rgba(239, 68, 68, 0.4)';
    } else {
        tempEl.style.color = '';
        tempEl.style.textShadow = '';
    }
    
    // Calculate hours & minutes
    const hours = Math.floor(tel.eta / 60);
    const mins = tel.eta % 60;
    const etaStr = tel.progress >= 1.0 
        ? (currentLang === 'tr' ? 'Teslim Edildi' : 'Delivered') 
        : `${hours} sa / hr ${mins} dk / min`;
        
    document.getElementById("tel-eta").textContent = etaStr;
    document.getElementById("tel-load").textContent = `${tel.loadPct}%`;
}

function updateMapVehicles() {
    // Map SVG element coordinates calculation
    // Calculate point along the SVG path
    const routeNorth = document.getElementById("route-north");
    const routeSouth = document.getElementById("route-south");
    
    const v1Marker = document.getElementById("sim-vehicle-1");
    const v2Marker = document.getElementById("sim-vehicle-2");
    
    if (routeNorth && v1Marker) {
        const pathLen = routeNorth.getTotalLength();
        const pt = routeNorth.getPointAtLength(pathLen * telemetry.T1.progress);
        v1Marker.setAttribute("transform", `translate(${pt.x}, ${pt.y})`);
    }
    
    if (routeSouth && v2Marker) {
        const pathLen = routeSouth.getTotalLength();
        const pt = routeSouth.getPointAtLength(pathLen * telemetry.T2.progress);
        v2Marker.setAttribute("transform", `translate(${pt.x}, ${pt.y})`);
    }
}

let timeLabels = ["10m", "9m", "8m", "7m", "6m", "5m", "4m", "3m", "2m", "1m", "Now"];
let tempDataT1 = [23, 23.4, 22.8, 22.1, 23, 22.9, 23.1, 22.5, 23, 22.7, 23];
let tempDataT2 = [3.8, 4.0, 4.1, 3.9, 4.2, 4.0, 4.3, 4.1, 4.0, 4.2, 4.2];

function initTelemetryChart() {
    const ctx = document.getElementById('chartTelemetry');
    if (!ctx) return;
    
    const selectedVehicle = document.getElementById("active-vehicle-select").value;
    const data = selectedVehicle === 'T1' ? tempDataT1 : tempDataT2;
    const lineColor = selectedVehicle === 'T1' ? '#f59e0b' : '#06b6d4';
    
    if (chartTelemetryInst) {
        chartTelemetryInst.destroy();
    }
    
    chartTelemetryInst = new Chart(ctx, {
        type: 'line',
        data: {
            labels: timeLabels,
            datasets: [{
                label: selectedVehicle === 'T1' 
                    ? (currentLang === 'tr' ? 'T1 Kasa Sıcaklığı' : 'T1 Container Temp') 
                    : (currentLang === 'tr' ? 'T2 Soğuk Bölme Sıcaklığı' : 'T2 Cold Storage Temp'),
                data: [...data],
                borderColor: lineColor,
                backgroundColor: lineColor + '22',
                fill: true,
                borderWidth: 2,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { display: false }, ticks: { color: '#64748b' } },
                y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b' } }
            }
        }
    });
}

function updateTelemetryChartData() {
    if (!chartTelemetryInst) return;
    
    const selectedVehicle = document.getElementById("active-vehicle-select").value;
    const currentTemp = telemetry[selectedVehicle].temp;
    
    // Shift data
    const activeData = selectedVehicle === 'T1' ? tempDataT1 : tempDataT2;
    activeData.shift();
    activeData.push(currentTemp);
    
    chartTelemetryInst.data.datasets[0].data = [...activeData];
    chartTelemetryInst.update('none'); // silent update
}

// --- Forecasting & Demand Simulator ---
function initForecaster() {
    // Inputs Sliders
    const sliderPrice = document.getElementById("slider-price");
    const sliderMarketing = document.getElementById("slider-marketing");
    const selectSeason = document.getElementById("select-seasonality");
    const sliderDelay = document.getElementById("slider-supply-delay");
    
    const updateCalculations = () => {
        const price = parseFloat(sliderPrice.value);
        const marketing = parseFloat(sliderMarketing.value);
        const seasonality = parseFloat(selectSeason.value);
        const delayRisk = parseFloat(sliderDelay.value);
        
        // Show values
        document.getElementById("val-price").textContent = price + (currentLang === 'tr' ? ' ₺' : ' $');
        document.getElementById("val-marketing").textContent = (currentLang === 'tr' ? '₺' : '$') + marketing.toLocaleString();
        document.getElementById("val-seasonality").textContent = seasonality + 'x';
        document.getElementById("val-supply-delay").textContent = delayRisk + '%';
        
        // Math formulas
        // Base cost: 180 units
        const unitCost = 180;
        
        // Demand curve: demand decreases as price rises, increases with marketing
        let baseDemand = 1500 - (price * 1.6) + (Math.sqrt(marketing) * 2.8);
        baseDemand = Math.max(100, baseDemand);
        
        const expectedDemand = Math.round(baseDemand * seasonality);
        
        // Safety Stock buffer: increases if supplier delay risk is high
        const safetyStockPct = 1.0 + (delayRisk / 100) + 0.1; // at least 10% buffer
        const recommendedOrder = Math.round(expectedDemand * safetyStockPct);
        
        // Net profit calculation
        const revenue = expectedDemand * price;
        const purchaseCost = recommendedOrder * unitCost;
        const marketingCost = marketing;
        // Holding cost for safety buffer stock
        const holdingCost = (recommendedOrder - expectedDemand) * (unitCost * 0.15); // 15% holding cost
        
        const simulatedProfit = Math.round(revenue - purchaseCost - marketingCost - holdingCost);
        
        // Render values
        document.getElementById("fore-expected-demand").textContent = `${expectedDemand.toLocaleString()} ${currentLang === 'tr' ? 'Adet' : 'Units'}`;
        document.getElementById("fore-optimal-order").textContent = `${recommendedOrder.toLocaleString()} ${currentLang === 'tr' ? 'Adet' : 'Units'}`;
        
        const profitEl = document.getElementById("fore-simulated-profit");
        profitEl.textContent = (simulatedProfit >= 0 ? '+' : '') + (currentLang === 'tr' ? '₺' : '$') + simulatedProfit.toLocaleString();
        profitEl.className = simulatedProfit >= 0 ? "value font-green" : "value font-red";
        
        // Advice Insight Box Generator
        generateAdviceInsight(price, expectedDemand, recommendedOrder, delayRisk, simulatedProfit);
        
        // Redraw Forecasting Graph
        drawForecastingGraph(price, expectedDemand, recommendedOrder);
    };
    
    // Sliders event listeners
    sliderPrice.addEventListener("input", updateCalculations);
    sliderMarketing.addEventListener("input", updateCalculations);
    selectSeason.addEventListener("change", updateCalculations);
    sliderDelay.addEventListener("input", updateCalculations);
    
    // Perform initial calculation
    updateCalculations();
}

function generateAdviceInsight(price, demand, order, delayRisk, profit) {
    const textEl = document.getElementById("fore-insight-text");
    if (!textEl) return;
    
    let advice = "";
    
    if (currentLang === 'tr') {
        if (profit < 0) {
            advice = `<strong>DİKKAT:</strong> Mevcut fiyatlandırma veya yüksek pazarlama harcaması nedeniyle operasyon kâr üretmemektedir. Fiyatı arttırmayı veya reklam bütçesini kısmayı deneyin.`;
        } else if (delayRisk > 40) {
            advice = `<strong>TEDARİK ALARMI:</strong> Tedarikçi gecikme riski yüksek (%${delayRisk}). Tedarik zinciri kırılmasını önlemek için önerilen stok seviyelerine uyun ve siparişi erken geçin.`;
        } else if (price < 350 && demand > 1000) {
            advice = `<strong>HACİM ODAKLI YAKLAŞIM:</strong> Satış fiyatınız düşük ancak talep güçlü. Depolarımızın doluluk sınırlarına dikkat edin; aşırı stoklama yük oluşturabilir.`;
        } else {
            advice = `<strong>STABİL OPERASYON:</strong> Arz-talep dengesi korunuyor. Tedarik zincirindeki kargo dağılımınız kârı maksimize etmektedir. Ek stok siparişinizi depolara iletebilirsiniz.`;
        }
    } else {
        if (profit < 0) {
            advice = `<strong>WARNING:</strong> The current pricing or high marketing cost makes the operation unprofitable. Consider increasing selling price or reducing advertising budget.`;
        } else if (delayRisk > 40) {
            advice = `<strong>SUPPLY ALERT:</strong> Supplier delay risk is high (${delayRisk}%). Keep recommended buffer stocks and submit purchase orders early to avoid logistics disruption.`;
        } else if (price < 350 && demand > 1000) {
            advice = `<strong>VOLUME FOCUS:</strong> Price is low but demand is strong. Monitor warehouse storage capacities closely, as high inventory may burden the storage hub.`;
        } else {
            advice = `<strong>STABLE RUN:</strong> Supply and demand are balanced. Current inventory allocations are optimizing revenue. You may dispatch order orders to the warehouses.`;
        }
    }
    
    textEl.innerHTML = advice;
}

function drawForecastingGraph(price, demand, order) {
    const ctx = document.getElementById('chartForecast');
    if (!ctx) return;
    
    // Generate data points for Demand vs Price Curve
    // X axis: Prices from 100 to 1000
    const prices = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000];
    const marketing = parseFloat(document.getElementById("slider-marketing").value);
    const seasonality = parseFloat(document.getElementById("select-seasonality").value);
    
    const demandPoints = prices.map(p => {
        let d = 1500 - (p * 1.6) + (Math.sqrt(marketing) * 2.8);
        d = Math.max(100, d) * seasonality;
        return Math.round(d);
    });
    
    const labelDemand = currentLang === 'tr' ? 'Talep Eğrisi (Adet)' : 'Demand Curve (Units)';
    const labelCurrent = currentLang === 'tr' ? 'Mevcut Fiyat Seviyesi' : 'Current Price Level';
    
    if (chartForecastInst) {
        chartForecastInst.data.datasets[0].label = labelDemand;
        chartForecastInst.data.datasets[0].data = demandPoints;
        // Update current price point on curve
        chartForecastInst.data.datasets[1].data = prices.map(p => p === Math.round(price/100)*100 ? demand : null);
        chartForecastInst.update();
        return;
    }
    
    chartForecastInst = new Chart(ctx, {
        type: 'line',
        data: {
            labels: prices.map(p => `${p}`),
            datasets: [
                {
                    label: labelDemand,
                    data: demandPoints,
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.08)',
                    fill: true,
                    borderWidth: 2,
                    tension: 0.4
                },
                {
                    label: labelCurrent,
                    data: prices.map(p => p === 500 ? demand : null), // will update dynamically
                    borderColor: '#ef4444',
                    backgroundColor: '#ef4444',
                    pointRadius: 8,
                    pointHoverRadius: 10,
                    showLine: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: '#94a3b8', font: { family: 'Outfit' } }
                }
            },
            scales: {
                x: { grid: { display: false }, ticks: { color: '#64748b' } },
                y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b' } }
            }
        }
    });
}

function updateChartsLanguage() {
    if (chartShipmentsInst) {
        chartShipmentsInst.destroy();
        chartShipmentsInst = null;
        initDashboardChart();
    }
    if (chartTelemetryInst) {
        initTelemetryChart();
    }
    if (chartForecastInst) {
        chartForecastInst.destroy();
        chartForecastInst = null;
    }
}

// --- Login & Password Reset System ---
let users = [
    { email: "admin@logichain.com", password: "admin", name: "Operator #302" }
];
let activeUser = users[0];

function initLogin() {
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");
    const loginScreen = document.getElementById("login-screen");
    
    const loginView = document.getElementById("login-view");
    const registerView = document.getElementById("register-view");
    
    const goToRegisterBtn = document.getElementById("go-to-register");
    const goToLoginBtn = document.getElementById("go-to-login");
    
    const btnForgot = document.getElementById("btn-forgot-password");
    const resetModal = document.getElementById("reset-modal");
    const btnCloseReset = document.getElementById("btn-close-reset");
    const btnSendReset = document.getElementById("btn-send-reset");
    const resetEmailInput = document.getElementById("reset-email");
    
    // Language switches on login screen
    const loginTrBtn = document.getElementById("login-lang-tr");
    const loginEnBtn = document.getElementById("login-lang-en");
    
    loginTrBtn.addEventListener("click", () => {
        loginTrBtn.classList.add("active");
        loginEnBtn.classList.remove("active");
        applyLanguage('tr');
    });
    
    loginEnBtn.addEventListener("click", () => {
        loginEnBtn.classList.add("active");
        loginTrBtn.classList.remove("active");
        applyLanguage('en');
    });
    
    // Toggle login/register views
    goToRegisterBtn.addEventListener("click", () => {
        loginView.classList.add("hidden");
        registerView.classList.remove("hidden");
    });
    
    goToLoginBtn.addEventListener("click", () => {
        registerView.classList.add("hidden");
        loginView.classList.remove("hidden");
    });
    
    // Login Form Submit
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("login-email").value.trim().toLowerCase();
        const password = document.getElementById("login-password").value.trim();
        
        const matchedUser = users.find(u => u.email.toLowerCase() === email && u.password === password);
        
        if (matchedUser) {
            loginScreen.classList.add("fade-out");
            activeUser = matchedUser;
            
            // Update UI User display
            document.querySelectorAll(".username").forEach(el => el.textContent = matchedUser.name);
            
            // Get initials
            const initials = matchedUser.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
            document.querySelectorAll(".avatar").forEach(el => el.textContent = initials);
            
            addLog(
                "info",
                "Giriş Başarılı", "Login Successful",
                `"${matchedUser.name}" hesabı ile panele giriş yapıldı.`, `Logged in to the dashboard with account "${matchedUser.name}".`
            );
            
            // Re-render icons for profile dropdown
            if (window.lucide) {
                window.lucide.createIcons();
            }
        } else {
            alert(translations[currentLang]["login.failed"]);
        }
    });
    
    // Register Form Submit
    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("reg-name").value.trim();
        const email = document.getElementById("reg-email").value.trim().toLowerCase();
        const password = document.getElementById("reg-password").value.trim();
        const confirmPassword = document.getElementById("reg-confirm-password").value.trim();
        
        if (password !== confirmPassword) {
            alert(translations[currentLang]["login.pwdMismatch"]);
            return;
        }
        
        if (users.find(u => u.email.toLowerCase() === email)) {
            alert(translations[currentLang]["login.emailExists"]);
            return;
        }
        
        // Add new user
        users.push({ email, password, name });
        
        alert(translations[currentLang]["login.regSuccess"]);
        
        // Reset form and go back to login
        registerForm.reset();
        document.getElementById("login-email").value = email; // pre-fill
        registerView.classList.add("hidden");
        loginView.classList.remove("hidden");
    });
    
    btnForgot.addEventListener("click", () => {
        resetModal.classList.add("active");
    });
    
    btnCloseReset.addEventListener("click", () => {
        resetModal.classList.remove("active");
        resetEmailInput.value = "";
    });
    
    btnSendReset.addEventListener("click", () => {
        const email = resetEmailInput.value.trim();
        if (email && email.includes("@")) {
            alert(translations[currentLang]["login.resetSent"]);
            resetModal.classList.remove("active");
            resetEmailInput.value = "";
        } else {
            alert(translations[currentLang]["login.enterEmail"]);
        }
    });

    // Profile Details Modal (Directly triggered by clicking profileBtn)
    const profileBtn = document.getElementById("profile-btn");
    const profileDetailsModal = document.getElementById("profile-details-modal");
    const btnCloseProfile = document.getElementById("btn-close-profile");
    
    if (profileBtn && profileDetailsModal && btnCloseProfile) {
        profileBtn.addEventListener("click", () => {
            document.getElementById("profile-disp-name").textContent = activeUser.name;
            document.getElementById("profile-disp-email").textContent = activeUser.email;
            
            // Set wide avatar initials
            const initials = activeUser.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
            const avatarEl = document.getElementById("profile-disp-avatar");
            if (avatarEl) avatarEl.textContent = initials;
            
            profileDetailsModal.classList.add("active");
        });
        
        btnCloseProfile.addEventListener("click", () => {
            profileDetailsModal.classList.remove("active");
        });
    }

    // Logout Action
    const logoutAction = () => {
        // Return to login overlay panel view
        loginScreen.classList.remove("fade-out");
        
        // Hide register views, return to login view
        document.getElementById("register-view").classList.add("hidden");
        document.getElementById("login-view").classList.remove("hidden");
        
        // Clear inputs
        document.getElementById("login-email").value = "";
        document.getElementById("login-password").value = "";
        
        // Hide password reset modal if active
        document.getElementById("reset-modal").classList.remove("active");
        
        addLog(
            "info",
            "Oturum Kapatıldı", "Session Terminated",
            `"${activeUser.name}" hesabı oturumu sonlandırdı.`, `Logged out from dashboard for user "${activeUser.name}".`
        );
    };

    const btnLogoutSidebar = document.getElementById("btn-logout-sidebar");
    const btnLogoutHeader = document.getElementById("btn-logout-header");
    
    if (btnLogoutSidebar) btnLogoutSidebar.addEventListener("click", logoutAction);
    if (btnLogoutHeader) btnLogoutHeader.addEventListener("click", logoutAction);
}
