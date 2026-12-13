# Vakit Dua

Kur'an-ı Kerim'den rastgele duaları günün belirlenen saatlerinde veya rastgele zaman dilimlerinde (varsayılan `08:00–12:00`) telefon bildirimiyle sunan, **Okudum** ve **Ertele** özellikli mobil dua uygulaması.

## Özellikler

- **Rastgele Saat Aralığı**: Varsayılan olarak `08:00–12:00` arasında her gün farklı dakikalarda bildirim gönderir; saat aralığı ve günlük sayı özelleştirilebilir.
- **Belirlediğim Saatler**: Kendi seçtiğiniz sabit saatlerde ek hatırlatmalar oluşturabilirsiniz.
- **Okudum ve Ertele**: Uygulama içinden veya doğrudan Android bildirim çubuğundan duayı okundu işaretleyebilir ya da 15 dk / 30 dk / 1 saat / 2 saat veya özel süreyle erteleyebilirsiniz.
- **Arka Plan Bildirim Güvencesi**: `@capacitor/local-notifications` eklentisi, yüksek öncelikli Android bildirim kanalı, `allowWhileIdle: true` tam alarm ayarı ve cihaz yeniden başlatıldığında koruma (`RECEIVE_BOOT_COMPLETED`) ile çalışır.

## GitHub Actions ile APK Oluşturma

1. Bu projeyi GitHub deponuza yükleyin (`main` veya `master` dalına push edin).
2. GitHub reposunda **Actions** sekmesine girin ve **Build Android APK** iş akışının tamamlanmasını bekleyin (isterseniz `Run workflow` ile manuel de başlatabilirsiniz).
3. İş akışı bittiğinde **Artifacts** bölümünden `VakitDua-apk` içindeki `VakitDua.apk` dosyasını indirip Android telefonunuza kurun. *(Telefonunuzda daha önce kurulu eski bir sürüm varsa, yeni imzalı APK'yı kurmadan önce eski sürümü bir kez kaldırın.)*

## Yerel Geliştirme

```bash
npm install
npm run dev
```

Android projesini yerelde hazırlamak için:

```bash
npm run build
npx cap add android
npm run cap:sync
```
