# 🛡️ Doomsday Spoiler Kalkanı

**v1.8.2 · Deneysel sürüm · Google Chrome**

Avengers: Doomsday filmini spoiler yemeden beklemek isteyenler için geliştirilen tarayıcı uzantısı. Metin filtreleri ve deneysel yerel görüntü analizi ile şüpheli içerikleri gizler.

**[Son sürümü indir (ZIP)](https://github.com/victorMuratDOoom/spoiler-kalkani/archive/refs/heads/main.zip)**

## Özellikler

- Türkçe ve İngilizce metin filtresi, seçici ve sıkı mod.
- Özel engelleme kelimeleri.
- X'te eşleşen gönderilerin alıntılar ve medya dahil tamamen örtülmesi.
- Ultra Protection ile analiz beklemeden medya engelleme.
- Çok dilli deneysel kelime filtresi ve video karelerinde yazı yorumlama.
- GitHub üzerinden sürüm kontrolü.

## Koruma modları

| Özellik | Normal | Ultra Protection |
| --- | --- | --- |
| Metin filtresi | Var | Genişletilmiş |
| X video analizi | İsteğe bağlı | Etkin |
| X fotoğraf ve video içeren gönderiler | Eşleşmeye göre | Analiz tamamlanana kadar gizlenir |
| Örtüye tıklayarak açma | Var | Engellenir |

Ultra Protection, X'te alakasız medya içeriklerini de gizleyebilir. Gizlenen videolar durdurulur. İçeriği açmak için Ultra modunu kapatmanız gerekir. Diğer sitelerde ağırlıklı olarak metin filtreleri uygulanır.

## Çok dilli koruma (v1.8.1)

Deneysel dil kapsamı: Türkçe, İngilizce, Mandarin Çincesi (basitleştirilmiş ve geleneksel yazı), Hintçe, İspanyolca, Arapça, Fransızca, Bengalce, Portekizce, Rusça, Endonezce, Japonca ve Korece.

Ultra modda ek yabancı dil anahtar kelimeleri aranır. Normal moddaki isteğe bağlı görüntü analizine, video karelerindeki yabancı yazıları yorumlama talimatı eklenmiştir. Bağımsız OCR, otomatik dil algılama ve çeviri motoru henüz mevcut değildir. Her dilde doğruluk test edilmemiştir.

## Kurulum

1. ZIP'i kalıcı bir klasöre çıkarın.
2. Chrome'da `chrome://extensions` sayfasını açıp Geliştirici modunu etkinleştirin.
3. **Paketlenmemiş öğe yükle** ile manifest.json dosyasının bulunduğu klasörü seçin.
4. Açık sekmeleri yenileyin.
5. Uzantı menüsünden istediğiniz koruma modunu seçin.

## Güncelleme

Uzantı menüsü GitHub'daki sürümü kontrol eder. Yeni ZIP içindeki dosyaları mevcut uzantı klasörüne kopyalayarak aynı adlı dosyaları değiştirin. İç içe ikinci klasör oluşturmayın. Uzantıyı kaldırmadan `chrome://extensions` sayfasındaki yeniden yükleme düğmesine tıklayın ve açık sekmeleri yenileyin. Kurulum ve güncelleme elle yapılır.

## Deneysel görüntü analizi

Normal modda **X videolarını incele** seçiliyse ve Chrome'un yerel görüntü modeli hazırsa okunabilen video kareleri cihazda değerlendirilir. Gerekirse **Görüntü modelini hazırla** düğmesini kullanın. Model birkaç GB trafik ve disk alanı gerektirebilir. [Chrome sistem gereksinimleri](https://developer.chrome.com/docs/ai/prompt-api#hardware-requirements).

Her dört saniyelik video bölümünden en fazla bir kare örneklenmeye çalışılır. Model hatalı karar verebilir. Normal modda analiz öncesinde veya analiz başarısız olduğunda medya açık kalabilir. Ultra mod medyayı önce gizler, güvenli tahmin edilen video bölümlerini ve okunabilen fotoğrafları açmayı dener. Erişilemeyen medya kapalı kalır.

## Gizlilik

Sayfa metinleri ve görsel açıklamaları tarayıcıda işlenir. Örnek kareler uzantının kendi bileşenleri arasında iletilir; harici sunucuya yüklenmez veya diske kaydedilmez. Tercihler Chrome'un senkronize depolama alanında tutulur. Sürüm kontrolü GitHub'a herkese açık manifest.json isteği gönderir; GitHub IP adresinizi görebilir. Sayfa içeriği bu isteğe eklenmez. Uzak kod çalıştırılmaz.

## Sürüm geçmişi

- **1.8.2:** Ultra modda güvenli tahmin edilen medyayı otomatik açma deneyi.

- **1.8.1:** Çok dilli deneysel filtreler ve görüntülerde yabancı yazıları yorumlama talimatı.
- **1.8:** Ultra Protection, X gönderilerinin tamamını örtme, medya engelleme ve video durdurma.
- **1.6:** Yerel model ile deneysel X video analizi.
- **1.5.1:** Açılan gönderilerin hatırlanması ve seçici filtre iyileştirmeleri.

## Geliştirme planı

- Bağımsız OCR ve çok dilli anlamsal analiz.
- İçerik görünmeden önce koruma.
- Performans ve site uyumluluğu testleri.

## Sınırlamalar

Bu uzantı yüzde yüz spoiler koruması garanti etmez. Dinamik sayfalar, okunamayan yazılar ve model hataları nedeniyle içerik kaçabilir. v1.8.2 deneysel bir sürümdür; kapsamlı canlı tarayıcı ve dil doğruluğu testleri henüz tamamlanmamıştır.

Marvel Studios ile bağlantılı olmayan bağımsız bir projedir.
