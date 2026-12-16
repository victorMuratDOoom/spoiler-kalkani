# Doomsday Spoiler Kalkanı

Chrome uzantısı, sayfa metinlerinde Türkçe ve İngilizce spoiler ipuçlarını arar. Varsayılan ayarda film adının geçmesi tek başına yeterli olmaz. Örtülen içeriği açmak için üzerine tıklayın. Filtre bazı paylaşımları kaçırabilir veya yanlışlıkla gizleyebilir. X videoları için deneysel görüntü denetimi bulunur.

**[Son sürümü indir (ZIP)](https://github.com/victorMuratDOoom/spoiler-kalkani/archive/refs/heads/main.zip)**

## Kurulum

1. ZIP’i kalıcı bir klasöre çıkarın.
2. Chrome’da `chrome://extensions` sayfasını açıp Geliştirici modunu etkinleştirin.
3. **Paketlenmemiş öğe yükle** ile manifest.json dosyasının bulunduğu klasörü seçin.
4. Açık sekmeleri yenileyin.

## Güncelleme

1.5 ve sonrasında uzantı menüsünü açtığınızda GitHub’daki sürüm kontrol edilir. Düğmeyle tekrar kontrol edebilirsiniz. Eski sürümler için yukarıdaki indirme bağlantısını kullanın.

ZIP içindeki dosyaları mevcut uzantı klasörüne kopyalayarak aynı adlı dosyaları değiştirin. Klasörün içine ikinci bir klasör oluşturmayın. Uzantıyı kaldırmadan `chrome://extensions` sayfasında kartındaki dairesel oka tıklayın. Açık sekmeleri yenileyin. Kurulum elle yapılır.

## Gizlilik

Sayfa metinleri ve görsel açıklamaları tarayıcıda işlenir. Tercihler ve özel kelimeler Chrome’un senkronize depolama alanında tutulur. Sürüm kontrolü için GitHub’a herkese açık manifest.json isteği gider. GitHub IP adresinizi görebilir. Sayfa içeriği ve filtreler bu isteğe eklenmez. Uzak kod çalıştırılmaz.

## 1.5.1

X’te bir gönderiyi açtığınızda video süresi veya beğeni sayısı değişse bile aynı gönderi sayfa yenilenene kadar açık kalır. Son 500 seçim bellekte tutulur. Seçici modda “spoiler verildiğini duyunca” gibi ifadeler tek başına filtreyi tetiklemez. Sayfa başlığı tüm videolara uygulanmaz.

## 1.6 • X videoları için deneysel görüntü denetimi

Uzantı menüsünde **X videolarını incele** seçiliyse ve Chrome’un yerel görüntü modeli hazırsa ekranda görünen X gönderilerinin okunabilen video kareleri cihazda değerlendirilir. Gerekirse **Görüntü modelini hazırla** düğmesiyle Chrome’un modelini indirin. Bu işlem birkaç GB trafik ve disk alanı gerektirebilir. [Chrome sistem gereksinimleri](https://developer.chrome.com/docs/ai/prompt-api#hardware-requirements)

Eklenti, her dört saniyelik bölümden en fazla bir kareyi örneklemeye çalışır. Kareler uzantının kendi bileşenleri arasında iletilir, diske kaydedilmez veya harici bir sunucuya yüklenmez. Gönderi metni görüntü modeline verilmez. Yazı ve oynatıcı ayrı ayrı örtülebilir. Örtüye tıklarsanız açılır.

Model Doomsday logosu, Avengers filmi sahnesi ve kostümlü karakter gibi görsel işaretleri tahmin eder. Oyuncuların kimliğini doğrulamaz. Başka Marvel filmleriyle karıştırabilir. Sonuç gelmeden önce görüntü görünebilir. Okunamayan kareler, desteklenmeyen cihazlar ve belirsiz sonuçlarda video açık kalır. Diğer sitelerde yalnızca metin denetimi uygulanır.
