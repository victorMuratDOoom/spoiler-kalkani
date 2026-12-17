# 🛡️ Doomsday Spoiler Kalkanı

**v1.8.9 · Deneysel sürüm · Google Chrome**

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

Günlük kullanım için **Sıkı mod** seçin. Doomsday ve Doctor Doom gibi doğrudan ifadeler gönderiyi gizler. Genel adlar ve ek kelimeler tek başına yeterli olmaz. Sızıntı veya fragman gibi ipuçlarıyla birlikte eşleşebilirler. Önceki özel liste davranışı için **Sıkı ve Ultra modda da ek kelimeleri her zaman gizle** seçeneğini açın. Normal modda özel kelimeler her zaman engellenir.

**Ultra Protection** aynı metin kurallarını uygular. X’te inceleme bekleyen veya okunamayan medyayı örter. Metin ya da görüntü eşleşirse alıntılar dahil tüm gönderi kapanır. Örtüye tıklamak Ultra modda içeriği açmaz. Görüntü analizi kapalıysa veya model çalışmıyorsa medya kapalı kalabilir. Normal ve Sıkı modda örtüye tıklayarak gönderiyi açabilirsiniz.

## Çok dilli koruma (v1.8.1)

Deneysel dil kapsamı: Türkçe, İngilizce, Mandarin Çincesi (basitleştirilmiş ve geleneksel yazı), Hintçe, İspanyolca, Arapça, Fransızca, Bengalce, Portekizce, Rusça, Endonezce, Japonca ve Korece.

Sıkı ve Ultra modda ek yabancı dil anahtar kelimeleri aranır. Normal moddaki isteğe bağlı görüntü analizine, video karelerindeki yabancı yazıları yorumlama talimatı eklenmiştir. Bağımsız OCR, otomatik dil algılama ve çeviri motoru henüz mevcut değildir. Her dilde doğruluk test edilmemiştir.

## Kurulum

1. ZIP'i kalıcı bir klasöre çıkarın.
2. Chrome'da `chrome://extensions` sayfasını açıp Geliştirici modunu etkinleştirin.
3. **Paketlenmemiş öğe yükle** ile manifest.json dosyasının bulunduğu klasörü seçin.
4. Açık sekmeleri yenileyin.
5. Uzantı menüsünden istediğiniz koruma modunu seçin.

## Windows’ta otomatik güncelleme

1. [ZIP’i indirin](https://github.com/victorMuratDOoom/spoiler-kalkani/archive/refs/heads/main.zip) ve ayrı bir klasöre çıkarın. Mevcut uzantıyı kaldırmayın.
2. **Otomatik-Kur.cmd** dosyasını çalıştırın. Windows PowerShell 5.1 ve Görev Zamanlayıcı gerekir. Kurum politikası veya indirilen dosyalara uygulanan kısıtlamalar çalışmayı engelleyebilir.
3. Chrome’un hâlen kullandığı eski uzantı klasörünü seçin. Klasörde doğrudan `manifest.json` bulunmalıdır. Gösterilen yolu kontrol edip **E** ve **Enter** ile onaylayın.
4. İlk kontrol hemen yapılır. Yeni sürüm yazıldıysa Chrome’u tamamen kapatıp açın veya `chrome://extensions` üzerinden uzantıyı yeniden yükleyip sekmeleri yenileyin.

Görev, oturumunuz açıkken 6 saatte bir çalışır. Chrome’u kapatmaz. Son kontrolü `%LOCALAPPDATA%\DoomsdaySpoilerKalkani\update.log` dosyasında görebilirsiniz. Yedekler aynı dizinde saklanır. Klasörü taşırsanız kurulumu yeni konumla tekrarlayın. **Otomatik-Kaldir.cmd** görevi kaldırır ve uzantıyı korur.

Kurulumla bu GitHub deposunun main dalındaki daha yüksek sürümlü uzantı koduna güvenmiş olursunuz. Güncelleyici yalnızca listelenen uzantı dosyalarını alır. Dosyaları aynı GitHub kaydındaki kimliklerle karşılaştırır. Bu kontrol bağımsız bir yayıncı imzası sağlamaz. Manifestte sürüm ve açıklama dışındaki değişiklikler elle inceleme gerektirir. Yerel kod değişiklikleri yedeklenip değiştirilir. Yardımcı kendi kendini güncellemez. GitHub API ve dosya istekleri IP adresinizi GitHub’a iletir.

## Elle güncelleme

**İlk geçiş** için ZIP’teki dosyaları mevcut uzantı klasörüne kopyalayın. İkinci bir alt klasör oluşturmayın. Uzantıyı kaldırmadan `chrome://extensions` sayfasında yeniden yükleyin.

**Windows’ta sonraki güncellemeler**

1. Kurulu uzantının klasöründe `Guncelle.cmd` dosyasını çalıştırın. Yönetici yetkisi gerekmez.
2. Yardımcı GitHub API üzerinden main dalının son kaydını bulur ve o kaydın ZIP paketini indirir. Yeni sürüm varsa sürüm numaralarını kontrol edip E ve Enter ile onaylayın. Bu işlem yerel kod değişikliklerinin üzerine yazar. Yardımcının kendisi değişmez.
3. Uzantı menüsünde **Dosyaları değiştirdim · Yeniden yükle** düğmesine basın. Açık sekmeleri yenileyin ve menüde kurulu sürümü kontrol edin.

Diğer sistemlerde veya yardımcı çalışmazsa ilk geçiş adımlarını tekrarlayın. Menüdeki sürüm kontrolü yalnızca yeni sürümü bildirir. ZIP indirmek tek başına kurulumu tamamlamaz.

## Deneysel görüntü analizi

**X videolarını ve Ultra modda fotoğrafları incele** seçiliyse ve Chrome'un yerel görüntü modeli hazırsa okunabilen video kareleri cihazda değerlendirilir. Gerekirse **Görüntü modelini hazırla** düğmesini kullanın. Model birkaç GB trafik ve disk alanı gerektirebilir. [Chrome sistem gereksinimleri](https://developer.chrome.com/docs/ai/prompt-api#hardware-requirements).

Her dört saniyelik video bölümünden en fazla bir kare örneklenmeye çalışılır. Model hatalı karar verebilir. Normal modda analiz öncesinde veya analiz başarısız olduğunda medya açık kalabilir. Ultra mod medyayı önce gizler, güvenli tahmin edilen video bölümlerini ve okunabilen fotoğrafları açmayı dener. Erişilemeyen medya kapalı kalır.

## Gizlilik

Sayfa metinleri ve görsel açıklamaları tarayıcıda işlenir. Örnek kareler uzantının kendi bileşenleri arasında iletilir; harici sunucuya yüklenmez veya diske kaydedilmez. Tercihler Chrome'un senkronize depolama alanında tutulur. Sürüm kontrolü GitHub'a herkese açık manifest.json isteği gönderir; GitHub IP adresinizi görebilir. Sayfa içeriği bu isteğe eklenmez. Uzak kod çalıştırılmaz.

## X arama koruması

Avengers, Yenilmezler veya Doomsday aramalarında gönderi film adını tekrarlamasa da spoiler ipuçları aranır. Sıkı mod bu aramalarda tanınan medya alanlarını da gizler. Ultra modda yerel modelin değerlendirdiği medya açılabilir. Diğer aramalarda bu ek kural uygulanmaz. Sonuçlar yüklenirken kısa süreli görünme ve hatalı sınıflandırma mümkündür.

## Sürüm geçmişi

- **1.8.9** İngilizce ölüm ifadeleri, spoilersız içeriklerin ayrımı, Ultra medya gizleme ve örtü kaldırıldığında sayfa düzeni düzeltildi.
- **1.8.8** X arama bağlamı, sonuç kartları ve farklı yazım biçimleri.

- **1.8.7** X bildirim satırlarında kullanıcı adı, yanıt metni ve sayaçlar ayrı okunur. Windows ve telefon bildirimleri kapsam dışındadır.

- **1.8.6** Karakter adıyla birlikte geçen günlük Türkçe ölüm ifadeleri için yazım varyantları eklendi.

- **1.8.5** İsteğe bağlı Windows zamanlanmış güncelleme görevi.

- **1.8.4** Windows güncelleme yardımcısı ve menüden yeniden yükleme.

- **1.8.3** Genel isimlerde bağlam kontrolü ve X’te metinden ayrı medya örtüsü.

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

Bu uzantı yüzde yüz spoiler koruması garanti etmez. Dinamik sayfalar, okunamayan yazılar ve model hataları nedeniyle içerik kaçabilir. v1.8.6 deneysel bir sürümdür; kapsamlı canlı tarayıcı ve dil doğruluğu testleri henüz tamamlanmamıştır.

Marvel Studios ile bağlantılı olmayan bağımsız bir projedir.
