# Kopi Nusantara

Prototipe aplikasi katalog kopi berbasis React Native (Expo) untuk UTS Aplikasi Berbasis Platform.

## Fitur
- Onboarding sebagai halaman pembuka
- Daftar kopi dengan filter kategori
- Pencarian kopi berdasarkan nama atau asal
- Detail kopi: deskripsi, profil rasa, cara menyeduh
- Simpan kopi ke favorit

## Navigasi
- **Stack Navigation**: Onboarding -> MainTabs -> Detail
- **Bottom Tab Navigation**: Home, Explore, Favorit, Profil

## Teknologi
- React Native + Expo
- React Navigation (native-stack dan bottom-tabs)
- @expo/vector-icons (Ionicons)

## Cara Menjalankan
```bash
npm install
npx expo start
```
Lalu scan QR code dengan aplikasi Expo Go, atau tekan `a` untuk membuka Android Emulator.

## Struktur Folder
```
App.js              -> Stack Navigator utama
navigation/         -> Bottom Tab Navigator
screens/            -> Halaman aplikasi
components/         -> Komponen yang dipakai ulang
context/            -> State favorit
data/               -> Data kopi (lokal)
constants/          -> Palet warna
```

## Palet Warna
| Nama | Hex |
|---|---|
| Background | #EDE0D4 |
| Card | #E6CCB2 |
| Accent | #DDB892 |
| Muted | #B08968 |
| Primary | #7F5539 |
| Secondary | #9C6644 |
| Text | #3B2A20 |

## Sumber Aset
- Ikon: Ionicons via @expo/vector-icons (lisensi MIT)
- Ilustrasi: emoji bawaan perangkat
- Referensi desain: (isi link referensi UI)
