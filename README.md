# DUO – Together, Better

**MBP 221 Mobil Programlama – Final Projesi**
Eylül Belge · 20242425008

DUO, iki arkadaşın eşleşip birlikte günlük hedef belirlediği bir mobil uygulamadır. Hedefler ders çalışmak, kitap okumak, su içmek, proje bitirmek ya da spor yapmak gibi şeyler olabilir. Partnerler birbirinin ilerlemesini anlık görür, puan toplar, seri (streak) oluşturur ve birbirini "dürterek" motive eder.

**Çözdüğü problem:** İnsanlar bir alışkanlığa tek başına başladığında motivasyonlarını zamanla kaybediyor. DUO buna bir partner, görünür ilerleme ve tatlı bir rekabet ekliyor.
**Hedef kitle:** Birlikte alışkanlık kazanmak isteyen öğrenciler ve arkadaşlar.

---

## Özellikler

| Özellik | Açıklama |
|---|---|
| Kayıt / giriş | E-posta ve şifreyle hesap. Şifreler hash'lenerek saklanır, oturum cihazda hatırlanır |
| Açılış ve karşılama | Kısa açılış animasyonu, ardından yazının etrafında süzülen, dokununca zıplayıp gülümseyen karakterler |
| Maskot avatar | Kayıtta ve profilde seçilebilen 6 kil görünümlü karakter: Güneş, Alev, Bulut, Nane, Lila, Mavi |
| Davet koduyla eşleşme | Her kullanıcıya 6 haneli kod verilir. Partnerin kodu girilince iki taraf da anında eşleşir |
| Ortak günlük hedefler | Ekle / düzenle / sil. Kategori, günlük hedef sayısı, birim ve puan seçilir |
| Aktif günler | Hedef her gün, hafta içi ya da seçilen günlerde aktif olabilir (ör. Spor: Pzt-Çar-Cum) |
| İlerleme takibi | Tek seferlik hedeflerde onay kutusu, sayılı hedeflerde (ör. 8 bardak su) − / + sayaç |
| Puan ve kişisel seri | Tamamlanan her hedef puan kazandırır. Art arda aktif geçen günler seriyi uzatır |
| **DUO bonusu ve ortak seri** | İki partner de günün tüm hedeflerini bitirirse ikisine de +20 puan verilir ve ortak seri uzar |
| Partner ilerlemesi | Partnerin bugün tamamladıkları, yüzdesi, serisi ve puanı canlı görünür |
| Haftalık rekabet | "VS" kartı bu haftaki puanları karşılaştırır |
| Dürtme | Hazır mesajlar partnerin ekranında anında bildirim olarak çıkar (30 saniye bekleme süresiyle) |
| **Rozetler** | 8 başarım: ilk adım, 3 ve 7 günlük seri, 100 ve 500 puan, ilk DUO bonusu, 3 günlük ortak seri, 5 dürtme |
| **Karanlık mod** | Profildeki anahtarla açık / karanlık tema arasında anında geçiş. Seçim cihazda saklanır; ilk açılışta telefonun ayarı kullanılır |
| **Günlük hatırlatma** | Seçilen saatte telefona yerel bildirim gelir (Android / iOS) |
| İstatistikler | Seriler, toplam puan, son 7 günün grafiği, rozetler, hedef bazında başarı ve son 2 haftanın geçmişi |

---

## Kullanılan teknolojiler

| Teknoloji | Kullanım amacı |
|---|---|
| React Native 0.88 + **Expo SDK 58** | Mobil uygulama çatısı |
| **TypeScript** (.ts / .tsx) | Tip güvenliği; veri tipleri Convex şemasından otomatik türetilir |
| **Expo Router** | Dosya tabanlı gezinme, sekmeler, korumalı rotalar (`Stack.Protected`) |
| **Convex** | Gerçek zamanlı veri tabanı ve sunucu fonksiyonları (query / mutation) |
| @react-native-async-storage/async-storage | Oturum anahtarı ve cihaz ayarlarının saklanması |
| expo-notifications | Günlük hatırlatma bildirimi |
| react-native-svg | 3D kil görünümlü maskot karakterleri, ilerleme halkası |
| expo-linear-gradient | Gradyanlı kartlar ve arka planlar |
| @expo-google-fonts/grandstander, nunito | Başlıklarda yuvarlak hatlı "Grandstander", metinlerde "Nunito" yazı tipi |
| @expo/vector-icons (Ionicons) | İkonlar |
| expo-clipboard, expo-haptics | Davet kodunu kopyalama, dokunsal geri bildirim |

---

## Yazılım mimarisi

```
convex/                        → SUNUCU (Convex)
├── schema.ts                  # veri tabanı şeması (tablolar + indeksler)
├── auth.ts                    # register, login, logout, me
├── users.ts                   # updateProfile
├── pairs.ts                   # pairWithCode, leave
├── goals.ts                   # create, update, remove
├── progress.ts                # setCount (puan, seri, DUO bonusu, rozetler)
├── nudges.ts                  # send, markAllRead
├── duo.ts                     # dashboard: ana ekranların tek sorgusu
└── lib/                       # ortak yardımcılar
    ├── auth.ts                # şifre hash, oturum kontrolü
    ├── duoBonus.ts            # DUO bonusunun hesaplanması
    ├── badges.ts              # rozet kuralları
    ├── streak.ts, dates.ts    # seri ve tarih hesapları
    └── rules.ts               # sabitler (bonus puanı, rozet listesi…), istemciyle ortak

src/                           → İSTEMCİ (mobil uygulama)
├── app/                       # Expo Router ekranları
│   ├── _layout.tsx            # ConvexProvider, yazı tipleri, korumalı rotalar
│   ├── (auth)/                # welcome (açılış + süzülen karakterler), login, register
│   ├── pair.tsx               # partner eşleşme
│   └── (app)/
│       ├── _layout.tsx        # DuoProvider (eşleşme verileri)
│       ├── (tabs)/            # index (Bugün), partner, stats, profile
│       └── goal/              # new.tsx (ekle), [id].tsx (düzenle / sil)
├── components/
│   ├── ui/                    # Button, Card, TextField, Chip, ProgressRing…
│   ├── mascot/                # Mascot (SVG), FloatingMascot, MascotPicker…
│   ├── auth/                  # FloatingCrew (süzülen karakterler), AuthHeader, Appear
│   ├── goals/                 # GoalCard, GoalForm, DaysPicker, CategoryIcon
│   └── duo/                   # VersusCard, DuoStreakCard, BadgeGrid, WeekChart, ReminderCard…
├── context/                   # AuthContext, DuoContext, ToastContext, ThemeContext
├── hooks/                     # useAsyncAction, useGoalProgress, useDuoStats, useReminder…
├── constants/, theme/, utils/ # sabitler, tema, saf yardımcı fonksiyonlar
└── types.ts                   # Convex şemasından türetilen tipler
```

**Veri akışı:**
- Ekranlar `useQuery` ile veri okur, `useMutation` ile veri değiştirir.
- Eşleşmeye ait her şey (hedefler, kayıtlar, dürtmeler, rozetler) tek bir sorgudan, `duo.dashboard`'dan gelir.
- Convex sorguları **reaktiftir**: partner bir hedef tamamladığında sunucu yeni sonucu açık olan tüm ekranlara kendisi gönderir. Bu yüzden ayrı bir "yenile" ya da dinleyici kodu yazmaya gerek kalmaz.

**Gezinme:** `src/app/_layout.tsx` içindeki korumalı rotalar kullanıcının durumuna göre tek bir ekran grubunu açar:
- giriş yapılmamış → `(auth)`
- giriş yapılmış ama partner yok → `pair`
- eşleşmiş → `(app)`

**Tema (açık / karanlık):** İki palet (`lightColors`, `darkColors`) `src/theme/colors.ts` içinde aynı anahtarlarla tanımlıdır. `ThemeContext` hangisinin aktif olduğunu tutar ve seçimi AsyncStorage'a kaydeder. Bileşenler rengi `useTheme()` ile alır; stiller `makeStyles(colors)` fonksiyonuyla `useMemo` içinde üretilir. Böylece tema değişince bütün ekranlar yeni renklerle yeniden çizilir.

**Kimlik doğrulama:** Kayıtta şifre, kullanıcıya özel rastgele bir "salt" ile birleştirilip SHA-256 ile hash'lenir; şifrenin kendisi saklanmaz. Giriş yapınca cihaza rastgele bir oturum anahtarı (token) verilir. Bu anahtar AsyncStorage'da tutulur ve her istekte sunucuya gönderilir. Sunucu her fonksiyonda `requireUser` ile anahtarı kontrol eder.

> Not: Bu bir öğrenci projesi için sade tutulmuş bir yöntemdir. Gerçek ürünlerde bcrypt/Argon2 gibi daha yavaş hash algoritmaları ve hazır kimlik doğrulama servisleri tercih edilir.

---

## Veri tabanı yapısı (Convex)

| Tablo | Alanlar | İndeksler |
|---|---|---|
| **users** | name, email, passwordHash, salt, mascot, inviteCode, pairId?, totalPoints, currentStreak, longestStreak, lastActiveDate? | by_email, by_inviteCode |
| **sessions** | userId, token | by_token, by_user |
| **pairs** | members[2], active, endedAt?, duoStreak, duoLongestStreak, lastDuoDate? | — |
| **goals** | pairId, title, category, target, unit, points, days[], createdBy | by_pair |
| **logs** | pairId, goalId, goalTitle, userId, date, count, target, completed, points | by_pair_date, by_user_goal_date |
| **duoDays** | pairId, date, bonus | by_pair_date |
| **nudges** | pairId, from, to, fromName, message, read | by_to, by_from |
| **badges** | userId, key | by_user |

Convex her kayda otomatik olarak `_id` ve `_creationTime` alanlarını ekler.

**İlişkiler:**
- `users.pairId` → `pairs` (1–1 eşleşme)
- `goals`, `logs`, `duoDays`, `nudges` → `pairs`
- `logs.goalId` → `goals`, `logs.userId` → `users`

**Tasarım kararları:**
- **Her mutation bir transaction'dır.** Örneğin eşleşmede iki kullanıcının da boşta olduğu kontrol edilip yazma tek seferde yapılır; aynı anda iki kişi aynı kullanıcıyla eşleşemez.
- **logs:** Bir kullanıcının bir hedef için günde tek kaydı vardır (`by_user_goal_date` indeksi). Hedef adı kayda da yazılır; böylece hedef silinse bile geçmiş ve puanlar korunur.
- **DUO bonusu her değişiklikte yeniden hesaplanır** (`convex/lib/duoBonus.ts`). Biri tamamlamayı geri alırsa, yeni hedef eklenirse ya da bir hedef silinirse bonus verilir veya geri alınır.
- **Tarihler** cihazın yerel gününe göre `"YYYY-MM-DD"` olarak tutulur. Sunucu kullanıcının saat dilimini bilmediği için gün bilgisini istemci gönderir.

---

## Kurulum ve çalıştırma

Gerekenler: **Node.js (LTS)**, telefonda **Expo Go** uygulaması (ya da Android emülatörü).

```bash
npm install
```

**1. terminal – Convex sunucusu (açık kalmalı):**
```bash
npx convex dev
```
İlk çalıştırmada **Convex hesabıyla giriş yap** seçeneğini seç (ücretsiz; GitHub ya da Google hesabıyla açılır) ve yeni bir proje oluştur. Komut `convex/` fonksiyonlarını buluttaki geliştirme sunucusuna yükler ve bağlantı adresini (`EXPO_PUBLIC_CONVEX_URL`) `.env.local` dosyasına kendisi yazar.

> "Hesapsız (yerel)" seçenek sunucuyu bilgisayarın içinde (127.0.0.1) çalıştırır. Telefon ve Android emülatörü bu adrese ulaşamadığı için bu projede bulut seçeneği kullanılmalıdır.

**2. terminal – uygulama:**
```bash
npx expo start --clear
```
Telefonda Expo Go ile QR kodu okut, emülatör için `a`'ya, tarayıcı için `w`'ye bas.

Diğer komutlar:
- `npm run typecheck` – TypeScript kontrolü
- `npm run lint` – kod stili kontrolü

Veri tabanındaki tabloları görmek için Convex panelini (dashboard) kullan: `npx convex dashboard`.

---

## Proje kriterleri ile karşılaştırma

| Kriter | Projede karşılığı |
|---|---|
| Temiz kod (10) | TypeScript, anlamlı isimlendirme, Türkçe açıklamalar, ortak `ui` bileşenleri; ESLint ve TypeScript hatasız |
| Veri tabanı (20) | 8 tablolu ilişkisel şema, indeksli sorgular, CRUD, reaktif sorgular, transaction, sunucu tarafı doğrulama |
| Mimari (15) | Sunucu / istemci ayrımı; ekran → hook / context → Convex fonksiyonu; tekrar kullanılabilir bileşenler, saf yardımcı fonksiyonlar |
| Çalışma (10) | Form doğrulama, Türkçe hata mesajları, yükleniyor ve boş durumlar, onay pencereleri |
| Görsel tasarım (20) | Yumuşak pastel palet (lila, şeftali, gök mavisi), koyu mor yazı ve butonlar, açık / karanlık tema, Grandstander + Nunito yazı tipleri, 3D kil karakterler tüm ekranlarda tutarlı. Açılış animasyonu, dokununca zıplayan süzülen karakterler (useNativeDriver ile akıcı), özel alt menü, dokunsal geri bildirim |
| Kapsam (25) | Kimlik doğrulama, eşleşme, hedef CRUD, aktif günler, sayaçlı ilerleme, puan ve seri, DUO bonusu, rozetler, rekabet, dürtme, hatırlatma bildirimi, karanlık mod, istatistik ve grafik |

---

## Kaynakça
- Expo Documentation (SDK 58) – https://docs.expo.dev
- Expo Router – Protected routes – https://docs.expo.dev/router/advanced/protected
- React Native Appearance – https://reactnative.dev/docs/appearance
- Expo Notifications – https://docs.expo.dev/versions/latest/sdk/notifications
- Convex Documentation – https://docs.convex.dev
- Convex React Native Quickstart – https://docs.convex.dev/quickstart/react-native
- React Native Documentation – https://reactnative.dev/docs/getting-started
- TypeScript Handbook – https://www.typescriptlang.org/docs/
- MDN – SubtleCrypto.digest (SHA-256) – https://developer.mozilla.org/docs/Web/API/SubtleCrypto/digest
- react-native-svg – https://github.com/software-mansion/react-native-svg
- Grandstander ve Nunito yazı tipleri (Google Fonts, OFL lisansı) – https://fonts.google.com/specimen/Grandstander, https://fonts.google.com/specimen/Nunito
- React Native Animated (useNativeDriver) – https://reactnative.dev/docs/animated
- Ionicons – https://ionic.io/ionicons
- Arayüz ilhamı: Canva'daki duygu karakterli şablonlar ve "Foodie" tarzı giriş ekranı. Maskot karakterleri bu projeye özel SVG olarak çizilmiştir.