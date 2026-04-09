export const currentUser = {
  id: 'user_001',
  name: 'Ayşe Yılmaz',
  initials: 'AY',
  avatarColor: '#2D4A8A',
  age: 38,
  gender: 'Kadın',
  birthDate: '14 Mar 1988',
  phone: '+90 532 000 00 00',
  email: 'ayse@email.com',
  city: 'İstanbul',
  bloodType: 'A Rh+',
  height: '165 cm',
  weight: '62 kg',
  chronicDisease: 'Hipotiroid',
  allergy: null,
  medications: 'Levotiroksin 50mcg',
  doctorId: 'doc_001',
  level: 3,
  levelName: 'Kararlı',
  points: 340,
  nextLevelPoints: 500,
  streak: 5,
  totalTasks: 34,
  successRate: 89,
};

export const doctor = {
  id: 'doc_001',
  name: 'Dr. Kerem Aydın',
  initials: 'KA',
  avatarColor: '#1E3A2F',
  unvan: 'Uzm. Dr.',
  primary: 'İç Hastalıkları',
  specialties: ['Fonksiyonel Tıp', 'Ozon Terapisi', 'GETAT', 'Bütüncül Tıp'],
  location: 'Balmumcu, Beşiktaş, İstanbul',
  clinic: 'Aydın Fonksiyonel Tıp Merkezi',
  workDays: 'Pts – Cum',
  phone: '+90 212 000 00 00',
  onlineAvailable: true,
  rating: 4.9,
  reviewCount: 84,
  bio: 'Fonksiyonel tıp yaklaşımıyla hastaların kök nedenine odaklanan tedavi süreçleri sunuyorum. Bağırsak sağlığı, hormon dengesi ve kronik yorgunluk konularında kişiye özel protokoller oluşturuyorum.',
  expertise: [
    { name: 'Fonksiyonel Tıp', desc: 'Kök neden odaklı, kişiselleştirilmiş tedavi' },
    { name: 'Bağırsak Sağlığı', desc: 'Mikrobiyom analizi ve onarım protokolleri' },
    { name: 'Ozon Terapisi', desc: 'Medikal ozon uygulama protokolleri' },
    { name: 'Hormon Dengesi', desc: 'Tiroid, kortizol ve metabolik hormonlar' },
  ],
  treatments: ['Detoks protokolü', 'Eliminasyon diyeti', 'Besin takviyesi', 'Yaşam tarzı tıbbı', 'Ozon terapisi', 'Gut sağlığı', 'Uyku optimizasyonu', 'Stres yönetimi'],
  posts: [
    { cat: 'FONKSİYONEL TIP', title: 'Bağırsak mikrobiyomunun ruh hali üzerindeki şaşırtıcı etkisi', readTime: '7 dk', imgGradient: 'linear-gradient(135deg,#1E3A2F,#0A2018)' },
    { cat: 'GETAT', title: 'Ozon terapisi: uygulama alanları ve güvenlik protokolleri', readTime: '9 dk', imgGradient: 'linear-gradient(135deg,#1E2A3A,#0A1420)' },
    { cat: 'DETOKS', title: 'Karaciğer detoksu: neye inanmalı, nelerden kaçınmalı?', readTime: '4 dk', imgGradient: 'linear-gradient(135deg,#3A2E1E,#201A0A)' },
  ],
  reviews: [
    { initials: 'AK', name: 'Ayşe K.', date: '12 Oca 2026', stars: 5, text: 'Dr. Aydın çok titiz ve ilgili. Yıllardır çözüm bulamadığım sorunu kök nedeninden ele aldı. 3 aylık programın ardından çok daha iyi hissediyorum.' },
    { initials: 'MÖ', name: 'Murat Ö.', date: '5 Oca 2026', stars: 5, text: 'Online randevu sistemi çok pratik. Doktor detaylıca dinliyor, acele ettirmiyor.' },
    { initials: 'SB', name: 'Selin B.', date: '28 Ara 2025', stars: 4, text: 'Fonksiyonel tıp konusunda çok bilgili. Sadece belirtilere değil neden-sonuç ilişkisine bakıyor.' },
  ],
  availableDays: [2, 4, 5, 9, 10, 11, 12, 16, 17, 18, 19, 23, 24, 25, 26, 30, 31],
  availableSlots: ['09:00', '09:45', '10:30', '11:15', '14:00', '14:45', '15:30', '16:15', '17:00'],
  fullSlots: ['10:30', '15:30'],
};

export const appointments = [
  { id: 'apt_001', date: '14 Oca 2026', dateTs: 20260114, time: '10:00', duration: 45, type: 'klinik', status: 'upcoming', doctorName: 'Dr. Kerem Aydın', notes: 'Kontrol randevusu' },
  { id: 'apt_002', date: '28 Oca 2026', dateTs: 20260128, time: '14:00', duration: 30, type: 'online', status: 'upcoming', doctorName: 'Dr. Kerem Aydın', notes: 'Takip görüşmesi' },
  { id: 'apt_003', date: '28 Ara 2025', dateTs: 20251228, time: '11:00', duration: 45, type: 'online', status: 'completed', doctorName: 'Dr. Kerem Aydın', notes: 'Protokol değerlendirme' },
  { id: 'apt_004', date: '14 Ara 2025', dateTs: 20251214, time: '10:00', duration: 60, type: 'klinik', status: 'completed', doctorName: 'Dr. Kerem Aydın', notes: 'Ozon terapi seansı' },
];

export const tasks = [
  { id: 'task_001', name: 'T4 ilacı (sabah)', freq: 'Günlük', cat: 'takviye', done: true, points: 10 },
  { id: 'task_002', name: 'Güneş ışığı · 10 dk', freq: 'Günlük', cat: 'egzersiz', done: true, points: 10 },
  { id: 'task_003', name: 'Beslenme günlüğü', freq: 'Günlük', cat: 'beslenme', done: true, points: 10 },
  { id: 'task_004', name: 'Meditasyon · 10 dk', freq: 'Günlük', cat: 'mental', done: false, points: 10 },
  { id: 'task_005', name: 'Ozon terapi seansı', freq: 'Haftada 2', cat: 'getat', done: false, points: 10 },
];

export const weeklyData = [
  { day: 'Pts', done: true, past: true },
  { day: 'Sal', done: true, past: true },
  { day: 'Çar', done: true, past: true },
  { day: 'Per', done: true, past: true },
  { day: 'Cum', done: true, past: true },
  { day: 'Bug', done: false, past: false, isToday: true },
  { day: 'Paz', done: false, past: false },
];

export const activityData = [0,0,1,2,3,4,2,1,0,2,3,4,4,2,1,3,2,4,3,1,0,2,3,4,3,2,1,0,2,3,4,3,2,1,2];

export const badges = [
  { id: 'b1', name: 'İlk Adım', desc: 'İlk görev tamamlandı', icon: 'star', color: 'teal', unlocked: true },
  { id: 'b2', name: 'Haftalık Savaşçı', desc: '7 günlük seri', icon: 'zap', color: 'amber', unlocked: true },
  { id: 'b3', name: 'Randevu Kahramanı', desc: '3 randevuya katıldı', icon: 'calendar', color: 'purple', unlocked: true },
  { id: 'b4', name: 'Demir Disiplin', desc: '30 günlük seri', icon: 'shield', color: 'green', unlocked: false },
  { id: 'b5', name: 'Sadık Hasta', desc: '100 görev tamamlandı', icon: 'heart', color: 'coral', unlocked: false },
  { id: 'b6', name: 'Üstat', desc: '500 puana ulaş', icon: 'award', color: 'teal', unlocked: false },
];

export const pointHistory = [
  { type: 'bonus', label: 'Günlük tüm görevler tamamlandı', date: 'Bugün', points: +20 },
  { type: 'task', label: 'Günlük yürüyüş tamamlandı', date: 'Bugün', points: +10 },
  { type: 'task', label: 'Nefes egzersizi tamamlandı', date: 'Bugün', points: +10 },
  { type: 'appointment', label: 'Klinik randevuya katıldın', date: '10 Ara', points: +30 },
  { type: 'streak', label: '7 günlük seri tamamlandı', date: '8 Ara', points: +50 },
];

export const protocol = {
  name: 'Tiroid Desteği Protokolü',
  week: 6,
  totalWeeks: 12,
  progress: 50,
};

export const notificationSettings = {
  taskReminders: true,
  appointmentNotifs: true,
  pointBadgeNotifs: true,
  doctorMessages: true,
};

export const levels = [
  { level: 1, name: 'Yazar', minPoints: 0 },
  { level: 2, name: 'Kıdemli Yazar', minPoints: 300 },
  { level: 3, name: 'Kararlı', minPoints: 500 },
  { level: 4, name: 'Baş Editör', minPoints: 800 },
  { level: 5, name: 'TamTedavi Fellow', minPoints: 1200 },
];
