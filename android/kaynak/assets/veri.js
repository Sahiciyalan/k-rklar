/* oyun.py ASAMALAR verisinin aynisi */
const ASAMALAR = [
 {
  "id": "baslangic",
  "ad": "Giriş",
  "tip": "giris",
  "yonerge": "Sağdaki kavram kutularının doğru açıklamalarını, sol taraftaki kartlardan seçip kutuların üzerine bırakın.",
  "eslestirme": [
   {
    "kavram": "Cem",
    "aciklama": "Birlik, kardeşlik ve ibadet amacıyla toplanılan kutsal meclis."
   },
   {
    "kavram": "Dede (Pir)",
    "aciklama": "Cem ibadetini yöneten ve topluma yol gösteren manevi önder."
   },
   {
    "kavram": "Semah",
    "aciklama": "Bağlama eşliğinde dönülerek yapılan, Hakk'a yönelişi simgeleyen ibadet."
   },
   {
    "kavram": "Musahiplik",
    "aciklama": "Evli iki çiftin ömür boyu birbirine destek olmak için kurduğu yol kardeşliği."
   },
   {
    "kavram": "Dört Kapı Kırk Makam",
    "aciklama": "İnsanın olgunlaşması (İnsan-ı Kâmil olması) için geçmesi gereken aşamalar."
   },
   {
    "kavram": "Eline, Beline, Diline",
    "aciklama": "Alevi ahlakının temelini oluşturan; dürüstlük, namus ve güzel söz ilkesi."
   },
   {
    "kavram": "On İki Hizmet",
    "aciklama": "Cem sırasında düzeni ve ibadeti sağlamak için paylaşılan görevler."
   },
   {
    "kavram": "Zakir",
    "aciklama": "Cemlerde bağlama çalarak deyiş ve nefes okuyan görevli."
   },
   {
    "kavram": "Muharrem Orucu",
    "aciklama": "Kerbela olayının yasını tutmak amacıyla tutulan 12 günlük oruç."
   },
   {
    "kavram": "Aşure",
    "aciklama": "Muharrem orucunun sonunda birlik ve şükür amacıyla paylaşılan tatlı."
   },
   {
    "kavram": "Hızır Orucu",
    "aciklama": "Şubat ayında darda kalanların yardımcısı Hızır adına tutulan 3 günlük oruç."
   },
   {
    "kavram": "Dar'a Durmak",
    "aciklama": "Cem meydanında kişinin kendi özünü hesaba çekerek durduğu manevi makam."
   }
  ]
 },
 {
  "id": "temel-kavramlar",
  "ad": "Kavramlar",
  "tip": "giris",
  "yonerge": "Sağdaki kavram açıklamalarının doğru kavramını, sol taraftaki kartlardan seçip kutuların üzerine bırakın.",
  "eslestirme": [
   {
    "kavram": "İkrar Vermek",
    "aciklama": "Alevi yoluna girmek ve yol kurallarına ömür boyu bağlı kalmak için verilen kesin söz."
   },
   {
    "kavram": "Düşkünlük",
    "aciklama": "Yol ve ahlak kurallarını çiğneyen kişinin toplum dışına çıkarılmasıyla uygulanan yaptırım."
   },
   {
    "kavram": "Görgü Cemi",
    "aciklama": "Yılda bir kez yapılan, canların birbirleriyle helalleşip özünü dara çektiği sorgu cemi."
   },
   {
    "kavram": "Lokma",
    "aciklama": "Ceme veya dergâha getirilen, dua edildikten sonra herkesle eşit paylaşılan yiyecek."
   },
   {
    "kavram": "Talip",
    "aciklama": "Bir mürşide, pire veya ocağa bağlı olarak yol eğitimi alan kişi."
   },
   {
    "kavram": "Niyaz",
    "aciklama": "Büyüklere, kutsal mekânlara ve canlara karşı saygı ile yapılan gönülden selamlaşma ve dua."
   },
   {
    "kavram": "Rızalık",
    "aciklama": "Ceme başlamadan önce herkesin birbirinden hoşnut ve razı olduğunu bildirmesi."
   },
   {
    "kavram": "Gülbeng",
    "aciklama": "Dede veya baba tarafından Türkçe olarak okunan, uyumlu ve ezgili dua."
   },
   {
    "kavram": "Erkân",
    "aciklama": "İbadetlerin ve toplumsal ilişkilerin yürütülmesinde uyulan geleneksel yol ve kurallar bütünü."
   },
   {
    "kavram": "Buyruk",
    "aciklama": "İmam Cafer-i Sadık ve Şeyh Safi'ye dayandırılan, Alevi yol kurallarını anlatan temel kaynak eser."
   },
   {
    "kavram": "Duaz-ı İmam",
    "aciklama": "İçinde On İki İmam'ın adlarının anıldığı, cemlerde okunan kutsal nefes ve deyişler."
   },
   {
    "kavram": "Çerağ Uyandırmak",
    "aciklama": "Aydınlığı ve ilmi simgeleyen mumu veya ışığı yakmak (Alevilikte mum \"söndürülmez\", \"sırlanır\")."
   }
  ]
 },
 {
  "id": "on-iki-imam",
  "ad": "On İki İmam",
  "tip": "halka",
  "kart": true,
  "yonerge": "Sağdaki İmam bilgilerini, kendi sıra numaralarının (1-12) yazılı olduğu yuvalara sürükleyip bırakın.",
  "siralama": [
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10,
   11,
   12
  ],
  "bilgiler": [
   "Hz. Ali (Ali bin Ebu Talib)\nBilinen Lakabı: Murtaza, Haydar, Şah-ı Merdan\n599 – 661",
   "İmam Hasan (Hasan bin Ali)\nBilinen Lakabı: Mücteba\n624 – 670",
   "İmam Hüseyin (Hüseyin bin Ali)\nBilinen Lakabı: Seyyidü'ş-Şüheda (Şehitlerin Efendisi)\n626 – 680",
   "İmam Zeynel Abidin (Ali bin Hüseyin)\nBilinen Lakabı: Seccad (Çok Secde Eden)\n658 – 713",
   "İmam Muhammed Bakır\nBilinen Lakabı: Bakır (İlmi Derinlemesine Açan)\n676 – 734",
   "İmam Cafer-i Sadık\nBilinen Lakabı: Sadık (Doğru Sözlü)\n699 – 765",
   "İmam Musa-i Kazım\nBilinen Lakabı: Kazım (Öfkesini Yenen)\n745 – 799",
   "İmam Ali Rıza\nBilinen Lakabı: Rıza\n765 – 818",
   "İmam Muhammed Taki\nBilinen Lakabı: Taki, Cevad (Cömert)\n810 – 835",
   "İmam Ali Naki\nBilinen Lakabı: Naki, Hadi (Yol Gösteren)\n827 – 868",
   "İmam Hasan Askeri\nBilinen Lakabı: Askeri\n846 – 874",
   "İmam Muhammed Mehdi\nBilinen Lakabı: Mehdi, Sahib-i Zaman (Zamanın Sahibi)\n868 – (Gaybette / Sır)"
  ]
 },
 {
  "id": "12-hizmet",
  "ad": "12 Hizmet",
  "tip": "hizmet",
  "yonerge": "Soldaki halka kutularında açıklamalar var. Sağdaki hizmet isimlerini, açıklamasıyla eşleşen kutuya bırakın.",
  "hizmetler": [
   {
    "ad": "Mürşit (Dede / Pir)",
    "aciklama": "Cemi yöneten, yol gösteren ve manevi önderlik eden kişi."
   },
   {
    "ad": "Rehber",
    "aciklama": "Yolculara kılavuzluk eden ve onları ceme hazırlayan görevli."
   },
   {
    "ad": "Gözcü",
    "aciklama": "Cem meydanının huzurunu, sessizliğini ve düzenini sağlayan görevli."
   },
   {
    "ad": "Çerağcı (Delilci)",
    "aciklama": "Aydınlığı ve ilmi simgeleyen mumları (çerağları) uyandıran görevli."
   },
   {
    "ad": "Zakir (Âşık)",
    "aciklama": "Bağlama çalarak deyiş, nefes ve duaz-ı imam okuyan görevli."
   },
   {
    "ad": "Süpürgeci (Ferraş)",
    "aciklama": "Meydanı süpürerek hem mekânı hem de gönülleri arındırmayı simgeleyen görevli."
   },
   {
    "ad": "Meydancı",
    "aciklama": "Cem meydanındaki postların serilmesini ve meydan düzenini sağlayan görevli."
   },
   {
    "ad": "Niyazcı (Kurbancı)",
    "aciklama": "Ceme getirilen lokma ve kurbanların kesimi ile dağıtımından sorumlu görevli."
   },
   {
    "ad": "İbrikçi (Tarıkçı)",
    "aciklama": "Abdest ve temizlik için su döken, el yıkama hizmetini yürüten görevli."
   },
   {
    "ad": "Kapıcı",
    "aciklama": "Ceme gelenleri karşılayan ve dış güvenliği sağlayan görevli."
   },
   {
    "ad": "Peyikçi (Haberci)",
    "aciklama": "Cem yapılacağını canlara önceden duyuran ve davet eden görevli."
   },
   {
    "ad": "Saka (Sucu)",
    "aciklama": "Kerbela şehitleri anısına ceme katılanlara su dağıtan görevli."
   }
  ]
 },
 {
  "id": "yedi-ulu-ozan",
  "ad": "Yedi Ulu Ozan",
  "tip": "giris",
  "yonerge": "Sağdaki ozan açıklamalarının doğru ozanını, sol taraftaki kartlardan seçip kutuların üzerine bırakın.",
  "eslestirme": [
   {
    "kavram": "Seyyid Nesimi",
    "aciklama": "14. yüzyılda yaşamış, \"Enel Hak\" inancı uğruna derisi yüzülerek öldürülen Hurufilik akımının büyük şairi."
   },
   {
    "kavram": "Şah Hatayi",
    "aciklama": "Safevi Devleti'nin kurucusu Şah İsmail'in mahlasıdır; cemlerde en çok okunan deyiş ve duaz-ı imamların sahibidir."
   },
   {
    "kavram": "Fuzuli",
    "aciklama": "16. yüzyılda yaşamış, Kerbela olayını anlatan ünlü \"Hadikatü's-Süeda\" (Saadete Ermişlerin Bahçesi) eserinin yazarı."
   },
   {
    "kavram": "Pir Sultan Abdal",
    "aciklama": "16. yüzyılda Sivas Banaz'da yaşamış, haksızlığa karşı direnişin simgesi olmuş ve Hızır Paşa tarafından astırılmış halk ozanı."
   },
   {
    "kavram": "Kul Himmet",
    "aciklama": "Pir Sultan Abdal'ın müridi ve takipçisi olan, On İki İmamlar üzerine söylediği nefeslerle tanınan 16. yüzyıl ozanı."
   },
   {
    "kavram": "Virani",
    "aciklama": "16-17. yüzyıllarda yaşamış, Ehlibeyt sevgisini ve Hurufilik düşüncesini işleyen, \"Fakrname\" adlı eseriyle bilinen ozan."
   },
   {
    "kavram": "Yemini",
    "aciklama": "15-16. yüzyıllarda yaşamış, Hz. Ali'nin faziletlerini anlatan ünlü \"Faziletname\" eserinin yazarı."
   }
  ]
 },
 {
  "id": "12-ocak",
  "ad": "12 Ocak",
  "tip": "giris",
  "yonerge": "Sağdaki ocak açıklamalarının doğru ocağını, sol taraftaki kartlardan seçip kutuların üzerine bırakın.",
  "eslestirme": [
   {
    "kavram": "Hacı Bektaş-ı Veli Ocağı",
    "aciklama": "Merkez: Nevşehir (Hacıbektaş) — Kurucu: Hacı Bektaş-ı Veli; Bektaşi ve Çelebi kollarının ana dergâhıdır."
   },
   {
    "kavram": "Abdal Musa Ocağı",
    "aciklama": "Merkez: Antalya (Elmalı - Tekke Köyü) — Hacı Bektaş Veli'nin en önemli halifelerinden Abdal Musa adına kurulmuştur."
   },
   {
    "kavram": "Ağuiçen (Ağuçan) Ocağı",
    "aciklama": "Merkez: Tunceli (Hozat - Bargıni) — Kurucu: Sultan Ağuiçen; Dersim ve Malatya çevresinde yaygın mürşit ocağıdır."
   },
   {
    "kavram": "Baba Mansur Ocağı",
    "aciklama": "Merkez: Tunceli (Mazgirt - Muhundi) — Kurucu: Baba Mansur; Dersim, Erzincan ve Sivas çevresinde etkili büyük ocaktır."
   },
   {
    "kavram": "Kureyşan Ocağı",
    "aciklama": "Merkez: Tunceli / Erzincan — Kurucu: Seyit Kureyş; Seyit Rıza'nın da mensubu olduğu köklü Dersim ocağıdır."
   },
   {
    "kavram": "Dede Garkın Ocağı",
    "aciklama": "Merkez: Güneydoğu Anadolu (Mardin / Şanlıurfa / Diyarbakır) — Kurucu: Dede Garkın; Anadolu'nun en eski ana ocaklarındandır."
   },
   {
    "kavram": "Derviş Cemal Ocağı",
    "aciklama": "Merkez: Tunceli / Erzincan — Kurucu: Seyyid Cemal Sultan; Doğu ve Orta Anadolu'da geniş talip kitlesine sahiptir."
   },
   {
    "kavram": "Sarı Saltık Ocağı",
    "aciklama": "Merkez: Tunceli (Hozat) ve Balkanlar — Kurucu: Sarı Saltık; Anadolu ile Balkan Aleviliğini birbirine bağlayan ocaktır."
   },
   {
    "kavram": "Şeyh Hasan Ocağı",
    "aciklama": "Merkez: Sivas (Kangal) / Tunceli — Kurucu: Şeyh Hasan; Koçgiri ve Dersim bölgesinin en yaygın ocaklarındandır."
   },
   {
    "kavram": "Kızıldeli (Seyyid Ali Sultan) Ocağı",
    "aciklama": "Merkez: Yunanistan (Dimetoka - Batı Trakya) — Kurucu: Seyyid Ali Sultan; Balkan Alevi-Bektaşiliğinin en önemli merkezidir."
   },
   {
    "kavram": "Garip Musa Ocağı",
    "aciklama": "Merkez: Sivas (Divriği - Güneş Köyü) — Kurucu: Garip Musa; Sivas ve çevresindeki en köklü ocaklardan biridir."
   },
   {
    "kavram": "Hubyar Sultan Ocağı",
    "aciklama": "Merkez: Tokat (Almus - Hubyar Köyü) — Kurucu: Hubyar Sultan; Tokat, Amasya ve Sivas bölgesinde yaygın ocağıdır."
   }
  ]
 },
 {
  "id": "dort-kapi",
  "ad": "4 Kapı 40 Makam",
  "tip": "kapi",
  "yonerge_faz0": "Önce kapıları yerleştirin: sağdaki kapı isimlerini, numaralarının karşısındaki boş kutulara bırakın.",
  "yonerge": "Sağdaki makam yazılarını, ilgili kapının altındaki doğru sıradaki yuvaya yerleştirin.",
  "kapilar": [
   {
    "isim": "Şeriat Kapısı (Yasa ve Kurallar Kapısı)",
    "aciklama": "Toplumsal düzeni, temel inanç esaslarını ve temiz yaşamayı ifade eder."
   },
   {
    "isim": "Tarikat Kapısı (Yol ve Erkân Kapısı)",
    "aciklama": "Bir mürşide bağlanarak nefsi terbiye etme ve yol kurallarını uygulama aşamasıdır."
   },
   {
    "isim": "Marifet Kapısı (İrfan ve Kendini Bilme Kapısı)",
    "aciklama": "İnsanın kendi özünü tanıması, edep ve erdemle olgunlaşması aşamasıdır."
   },
   {
    "isim": "Hakikat Kapısı (Gerçeğe Ulaşma ve Birlik Kapısı)",
    "aciklama": "Varlığın birliğini kavrama, Hakk ile bütünleşme ve tam olgunluk aşamasıdır."
   }
  ],
  "makamlar": {
   "1": [
    "İman getirmek",
    "İlim öğrenmek",
    "İbadet etmek (Namaz, oruç, zekât, hac ve temizlik)",
    "Helal kazanmak (Faizi ve haramı terk etmek)",
    "Nikâh kıymak",
    "Cinsel yaşamdaki haramlardan kaçınmak (Hayız ve loğusalık hallerini gözetmek)",
    "Cemaat ehlinden olmak",
    "Şefkatli olmak",
    "Temiz yemek ve temiz giyinmek",
    "İyiliği emredip kötülükten sakındırmak"
   ],
   "2": [
    "Tövbe etmek (El alıp yola girmek)",
    "Mürşide bağlanmak (Mürit olmak)",
    "Temiz giyinmek ve tıraş olmak (Zahiri ve batıni arınma)",
    "Nefisle mücadele etmek (İyilik yolunda savaşmak)",
    "Hizmet etmeyi sevmek",
    "Korku ile ümit arasında olmak (Hakk'tan korkmak)",
    "Ümitsizliğe düşmemek (Allah'tan ümit kesmemek)",
    "İbret almak ve hidayete ermek",
    "Nimet dağıtmak ve cemaatle muhabbet etmek",
    "Özünü fakir görmek (Aşk, şevk ve tevazu sahibi olmak)"
   ],
   "3": [
    "Edepli olmak",
    "Bencillik, kin ve garezden uzak durmak",
    "Perhizkârlık (Ölçülü olmak, aşırılıktan kaçınmak)",
    "Sabır ve kanaat sahibi olmak",
    "Hayâ sahibi olmak (Utanma duygusu taşımak)",
    "Cömert olmak",
    "İlim ve irfan öğrenmek",
    "Hoşgörülü olmak (Miskinlik ve alçakgönüllülük)",
    "Marifet sahibi olmak (Özünü bilmek)",
    "Arif olmak (Kendini bilmek)"
   ],
   "4": [
    "Toprak gibi alçakgönüllü olmak (Tevazu)",
    "Yetmiş iki milleti ayıplamamak (Hiçbir insanı hor görmemek)",
    "Elinden gelen hiçbir iyiliği esirgememek",
    "Dünyada yaratılmış tüm nesnelerden emin olmak (Kimseye zarar vermemek)",
    "Mülk sahibine yüz sürüp yüzünün suyunu bulmak (Her şeyin Hakk'tan geldiğini bilmek)",
    "Sohbetinde hakikat sırlarını söylemek",
    "Seyr-i sülûk (Manevi yolculuğu tamamlamak)",
    "Sır saklamak",
    "Münacat (Hakk'a yakarış ve dua halinde olmak)",
    "Müşahede (Hakk'a ulaşmak, onunla bir olmak)"
   ]
  }
 }
];
