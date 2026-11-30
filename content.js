/*
  SUNUM İÇERİĞİ — DDDW × CURATA · Almanya'da Hemşirelik
  Metinleri, notları ve kaynakları bu dosyadan düzenleyin.
*/

window.CONFIG = {
  brand: "DerDieDasWelt",
  logo: "./img/logo.png",
  curataLogo: "./img/curata-logo.png",
  coverImage: "./img/cover.jpg",
  coverX: "540px",
  hospX: "right",
  hospImage: "./img/hosp.jpg",
  curataImage: "./img/curata-photo.jpg",
  eventLabel: "Seminer · DDDW × CURATA",
};

const PLAY = `<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor"/></svg>`;

window.SLIDES = [
  {
    menu: "Kapak",
    label: "",
    cover: true,
    html: () => `
      <div class="cover">
        <div class="cover-text">
          <span class="pill pill-teal">${CONFIG.eventLabel}</span>
          <h1>Almanya&rsquo;da <span class="hl">Hemşirelik</span></h1>
          <p class="cover-claim">Denklik tek başına yetmez.</p>
          <p class="lead">Almanca, işveren ve Almanya&rsquo;da kariyere hazırlık.</p>
        </div>
      </div>`,
    notes: `Seminere, Almanya’da hemşirelik kariyerinin yalnızca evrak ve denklik başvurularından ibaret olmadığını vurgulayarak başlayın.
Bugün denklik mevzuatını baştan sona anlatmayacağız. Adayların neden bazı aşamalarda zorlandığını ve bu sorunlara nasıl bir çözüm geliştirdiğimizi konuşacağız.
Geçiş: Önce DDDW’yi tanıyalım.`,
    sources: [],
  },

  {
    menu: "DDDW’yi tanıyın",
    label: "DDDW’yi tanıyın",
    html: () => `
      <div class="meet">
        <div class="meet-left">
          <h2>Önce <span class="hl">tanışalım</span></h2>
          <p class="sub">12 yıldır sağlık profesyonellerinin Almanya&rsquo;ya geçiş süreçlerinde çalışıyoruz.</p>
          <ul class="meet-list">
            <li><i data-lucide="languages"></i><span><b>Almanya&rsquo;da kendi çeviri ofisimiz</b></span></li>
            <li><i data-lucide="graduation-cap"></i><span><b>Kendi Almanca kurslarımız</b></span></li>
            <li><i data-lucide="clipboard-check"></i><span><b>Librion ile Türkiye&rsquo;de sınav organizasyonu</b></span></li>
            <li><i data-lucide="handshake"></i><span><b>Almanya&rsquo;da işveren ve kurum ağımız</b></span></li>
          </ul>
        </div>
        <button type="button" class="meet-video" data-video="tanitim" aria-label="Tanıtım videosunu izle">
          <span class="meet-play" aria-hidden="true">${PLAY}</span>
          <span class="meet-cap"><b>DDDW tanıtım videosu</b><small>İzlemek için tıklayın · 2 dk</small></span>
        </button>
      </div>`,
    notes: `Videoyu oynatın. DDDW’nin Almanya’da doktorlar, diş hekimleri ve diğer sağlık profesyonelleriyle yürüttüğü çalışmaları, iş birliklerini ve bağlantılarını tanıtın.
Hemşirelere geçmişte danışmanlık verdiğimizi, ancak bu seminerde klasik denklik danışmanlığı değil farklı bir hazırlık modeli sunduğumuzu sonraki slaytlarda açıklayacağız.
Geçiş: Peki bu deneyimlerimizde hemşirelerin en çok nerede zorlandığını gördük?`,
    sources: [],
  },

  {
    menu: "Asıl problem ne?",
    label: "Asıl problem",
    html: () => `
      <h2 class="statement">Denklik dosyanız hazır olabilir. <span class="hl">Peki siz hazır mısınız?</span></h2>
      <div class="two-big">
        <div class="bigq">
          <span class="bigq-n">01</span>
          <b class="bigq-t">Almanca</b>
          <p>Bir Alman işverenle gerçekten iletişim kurabilecek seviyede misiniz?</p>
        </div>
        <div class="bigq-plus" aria-hidden="true">+</div>
        <div class="bigq">
          <span class="bigq-n">02</span>
          <b class="bigq-t">İşveren</b>
          <p>Almancanız yeterli olduğunda sizi değerlendirecek bir işverenle bağlantınız var mı?</p>
        </div>
      </div>
      <div class="band"><i data-lucide="info"></i> Denklik önemlidir; ancak dil yeterliliğinin, işveren görüşmesinin ve Almanya&rsquo;ya uyumun yerine geçmez.</div>`,
    notes: `Hemşirelerle daha önce yürüttüğümüz çalışmalarda adayların yalnızca denklik başvurusuna odaklandığını gördük. Oysa başvurunun yapılması, Almanya’daki mesleki kariyerin otomatik olarak başlayacağı anlamına gelmiyor.
Bazı adaylar belgelerini hazırlamalarına rağmen Almancalarını yeterince geliştiremedikleri için süreçte ilerlemekte zorlanıyor. Bazıları ise dil seviyeleri yeterli olsa bile işveren görüşmesinde kendilerini ifade etmekte güçlük çekiyor.
Almanya’daki bakım ortamını ve çalışma kültürünü tanımadan karar veren adayların uyumda zorlanabildiğini de gördük. Bu nedenle önceliğimizi Almanca, mesleki iletişim ve işveren görüşmesi hazırlığına verdik.
Geçiş: Biz de bu iki soruna odaklanan bir iş birliği geliştirdik.`,
    sources: [],
  },

  {
    menu: "CURATA iş birliği",
    label: "DDDW × CURATA",
    html: () => `
      <h2>Almanya&rsquo;dan gelen <span class="hl">gerçek bir ihtiyaç</span></h2>
      <div class="cur">
        <div class="cur-card cur-brand">
          <div class="cur-photo" style="background-image:url('${CONFIG.curataImage}')" role="img" aria-label="CURATA bakım kuruluşu"></div>
          <div class="cur-brand-body">
            <img class="cur-logo" src="${CONFIG.curataLogo}" alt="CURATA Pflegeeinrichtungen">
            <div class="cur-stat"><span class="mark">40+</span><span>bakım kuruluşu<small>Almanya genelinde</small></span></div>
          </div>
        </div>
        <div class="cur-roles">
          <div class="cur-role">
            <span class="pill pill-outline">CURATA&rsquo;nın ihtiyacı</span>
            <b>Almanca ve mesleki iletişimi yeterli hemşire adayları</b>
          </div>
          <div class="cur-link" aria-hidden="true"><i data-lucide="arrow-down-up"></i></div>
          <div class="cur-role cur-role-lime">
            <span class="pill pill-teal">DDDW&rsquo;nin rolü</span>
            <b>Adayların dil ve görüşme hazırlığını desteklemek</b>
            <span>Uygun adayları CURATA&rsquo;nın değerlendirme sürecine yönlendirmek</span>
          </div>
        </div>
      </div>`,
    notes: `DDDW olarak sağlık profesyonellerinin Almanya kariyer süreçlerinde çeşitli kurumlarla bağlantılarımız ve iş birliklerimiz var. Bunlardan biri Almanya’da 40’tan fazla bakım kuruluşuyla faaliyet gösteren CURATA.
CURATA’nın uluslararası hemşire adaylarına ihtiyacı var. Ancak adayların Almanca ve mesleki iletişim seviyelerinin yeterli olmaması önemli bir sorun. İş birliğimizin çıkış noktası bu ihtiyaç.
Biz adayların Almancalarını geliştirmelerine, mesleki terminolojiye hâkim olmalarına ve işverenle Almanca görüşme yapabilecek seviyeye gelmelerine odaklanıyoruz. CURATA da uygun adayları kendi değerlendirme sürecine alıyor.
Dikkat: CURATA’yı hastane veya klinik zinciri olarak değil, bakım kuruluşları grubu olarak tanıtın.
Geçiş: Peki Almancası hazır olan hemşireler bu fırsattan nasıl yararlanabilir?`,
    sources: ["CURATA Care Holding GmbH · curata.de"],
  },

  {
    menu: "B2 sertifikanız var mı?",
    label: "B2’si hazır olanlar",
    html: () => `
      <div class="b2">
        <div class="b2-left">
          <span class="b2-big" aria-hidden="true">B2</span>
          <h2>Sertifikanız <span class="hl">hazır mı?</span></h2>
          <p class="b2-claim">O hâlde CV&rsquo;nizi gönderin.</p>
        </div>
        <div class="b2-right">
          <p class="sub">CURATA, Almanca yeterliliği bulunan hemşire adaylarını değerlendirmek istiyor.</p>
          <ol class="b2-steps">
            <li><span class="why-n">1</span><div><b>CV + B2 belgenizi iletin</b><span>DDDW&rsquo;ye WhatsApp üzerinden</span></div></li>
            <li><span class="why-n">2</span><div><b>DDDW ön değerlendirmesi</b><span>Uygunluk kontrolü</span></div></li>
            <li class="b2-end"><span class="why-n">3</span><div><b>CURATA görüşmesi</b><span>Uygun adaylar yönlendirilir</span></div></li>
          </ol>
          <p class="budget-note">Görüşme ve sonraki program kabulü, CURATA&rsquo;nın değerlendirme sonucuna bağlıdır.</p>
        </div>
      </div>`,
    notes: `Seminerin en önemli duyurularından biri. Hâlihazırda B2 Almanca sertifikası olan mezun hemşirelerin yeniden A1’den başlayıp kurs almasına gerek yok.
Bu kişiler CV’lerini ve B2 belgelerini bize iletebilir. DDDW ön değerlendirmesinin ardından uygun görülen adayların CURATA yetkilileriyle görüşmeleri organize edilebilir.
CURATA bu görüşmede adayın Almanca konuşma becerisini, iletişimini ve uygunluğunu değerlendirir. B2 belgesi, CURATA görüşmesini veya Hospitation kabulünü tek başına garanti etmez.
Geçiş: B2 seviyesinde olmayanlar için de bir hazırlık yolumuz var.`,
    sources: [],
  },

  {
    menu: "Almanca yolculuğu",
    label: "Henüz B2 seviyesinde değilseniz",
    html: () => `
      <h2>Almanca yolculuğunuza <span class="hl">bizimle başlayın</span></h2>
      <ol class="track" aria-label="Eğitim takvimi">
        <li style="--w:1"><b>A1</b><span>1 ay</span></li>
        <li style="--w:1"><b>A2</b><span>1 ay</span></li>
        <li style="--w:2"><b>B1</b><span>2 ay</span></li>
        <li style="--w:2"><b>B2</b><span>2 ay</span></li>
        <li style="--w:1.5" class="track-end"><b>Nurse Medical German</b><span>1 ay · hemşirelere özel mesleki Almanca</span></li>
      </ol>
      <div class="de-split nurse-split">
        <div class="incl">
          <h3 class="lane-title">Programa dahil</h3>
          <ul class="incl-list">
            <li><i data-lucide="users"></i><span><b>Canlı, öğretmen destekli dersler</b>Tüm seviyelerde</span></li>
            <li><i data-lucide="sparkles"></i><span><b>Yapay zekâ destekli konuşma ve dil egzersizleri</b>CogMira Deutsch platformunda</span></li>
            <li><i data-lucide="circle-play"></i><span><b>Canlı ders kayıtları</b>Kaçırdığınız dersi tekrar izleyin</span></li>
            <li><i data-lucide="stethoscope"></i><span><b>1 ay Nurse Medical German</b>Bakım ortamının mesleki terminolojisi</span></li>
          </ul>
        </div>
        <div class="de-shot">
          <button type="button" class="cm-video" data-video="cogmira" aria-label="CogMira tanıtım videosunu izle">
            <span class="meet-play" aria-hidden="true">${PLAY}</span>
            <span class="meet-cap"><b>CogMira Deutsch platformu</b><small>İzlemek için tıklayın · 1 dk</small></span>
          </button>
        </div>
      </div>
      <div class="band band-1line"><i data-lucide="map-pin"></i> <span><b class="band-b">Mevcut seviyenizden başlayın:</b> kayıt öncesi seviye tespitiyle uygun gruba yerleşirsiniz.</span></div>`,
    notes: `B2 sertifikası olmayan adaylar için hazırladığımız programı tanıtın. Katılımcılar Almanca öğrenirken aynı zamanda hemşirelik ve bakım ortamlarında kullanacakları mesleki terminolojiye hazırlanıyor.
Bütün seviyeler canlı ve öğretmen destekli. Derslere ek olarak CogMira Deutsch platformunda yapay zekâ destekli alıştırmalar, konuşma pratikleri ve ders kayıtları var.
Adayların tamamı A1’den başlamak zorunda değil. Kayıt öncesinde seviye tespiti yapılır ve uygun gruba yerleştirilirler.
Dikkat: Süreler yoğun eğitim planının hedef takvimidir; B2 seviyesine ulaşma veya sertifika alma garantisi olarak sunmayın. Bu slaytta fiyat vermeyin.
Geçiş: Peki dili öğrenmek, işveren görüşmesinde başarılı olmak için yeterli mi?`,
    sources: ["Süreler yoğun eğitim planının hedef takvimidir; seviye veya sertifika garantisi değildir."],
  },

  {
    menu: "Görüşmeye hazırlık",
    label: "İşveren görüşmesine hazırlık",
    html: () => `
      <h2>Almanca bilmek başka. <span class="hl">Kullanabilmek başka.</span></h2>
      <div class="flow3 prep">
        <div class="fstep fstep-lime prep-main"><span class="prep-num">2</span><div><b>Bireysel Almanca görüşme provası</b><span>Bire bir, işveren görüşmesi formatında</span></div></div>
        <i data-lucide="arrow-right"></i>
        <div class="fstep"><b>DDDW ön değerlendirmesi</b><span>Hazır görülen adaylar yönlendirilir</span></div>
        <i data-lucide="arrow-right"></i>
        <div class="fstep"><b>CURATA yetkilisiyle görüşme</b><span>Almanca, doğrudan işverenle</span></div>
      </div>
      <section class="why" aria-labelledby="prep-h">
        <h3 id="prep-h">Provalarda ne çalışıyoruz?</h3>
        <ol class="why-steps">
          <li class="why-step"><span class="why-n"><i data-lucide="user"></i></span><div><b>Kendinizi tanıtmak</b><span>Kim olduğunuzu Almanca, akıcı ve net anlatmak</span></div></li>
          <li class="why-step"><span class="why-n"><i data-lucide="briefcase-medical"></i></span><div><b>Eğitim ve deneyiminiz</b><span>Çalıştığınız birimleri ve sorumluluklarınızı aktarmak</span></div></li>
          <li class="why-step"><span class="why-n"><i data-lucide="message-circle-question"></i></span><div><b>Mesleki sorular</b><span>İşverenin sorularına Almanca cevap vermek</span></div></li>
        </ol>
      </section>
      <div class="band band-soft"><i data-lucide="info"></i> CURATA, Hospitation için B2 seviyesinde iletişim yeterliliği bekler. B1 seviyesindeki adaylar uygunluklarına göre ön değerlendirmeye başlayabilir.</div>`,
    notes: `Dil eğitiminin tamamlanması, işverenle yapılacak görüşmede başarılı olunacağı anlamına gelmeyebilir. Bu yüzden adaylara iki bireysel Almanca görüşme hazırlık dersi sunuyoruz.
Bu provalarda kendini tanıtma, eğitimini ve deneyimini anlatma, mesleki sorulara Almanca cevap verme çalışılır. DDDW’nin değerlendirmesi sonrasında hazır görülen adaylar CURATA görüşmesine yönlendirilir.
Amacımız adayları henüz hazır olmadıkları bir görüşmeye göndermek değil; işveren karşısında kendilerini daha iyi ifade edebilmelerini sağlamak.
Geçiş: CURATA’nın uygun bulduğu adayları Almanya’da ne bekliyor?`,
    sources: [],
  },

  {
    menu: "Hospitation",
    label: "Almanya’da Hospitation",
    hero: true,
    html: () => `
      <div class="hosp">
        <div class="hosp-text">
          <span class="pill pill-lime">CURATA ile Hospitation fırsatı</span>
          <div class="hosp-big"><span class="mark">6 HAFTA</span><span>Almanya&rsquo;da</span></div>
          <p class="lead">Almanya&rsquo;daki bakım kuruluşlarında gözlem programı.</p>
          <ul class="hosp-list">
            <li class="hosp-key"><i data-lucide="bed-double"></i><span><b>Konaklama + yemek CURATA&rsquo;dan</b></span></li>
            <li><i data-lucide="file-check-2"></i><span><b>Vize dosyası desteği DDDW&rsquo;den</b>Seçilen adaylar için</span></li>
          </ul>
        </div>
      </div>`,
    notes: `CURATA tarafından uygun bulunan adaylar Almanya’daki bakım kuruluşlarında Hospitation programına katılma fırsatı elde ediyor.
Hospitation bir gözlem programıdır. Katılımcılar Almanya’daki bakım ortamını, çalışma düzenini ve günlük yaşamı yakından tanır. Aday mesleki yaşamı deneyimlerken CURATA da adayın kurumuna ve çalışma ortamına uygunluğunu değerlendirir.
Bu süreçte konaklama ve yemek CURATA tarafından sağlanıyor. DDDW, seçilen adayların program koordinasyonuna ve Hospitation vize dosyasının hazırlanmasına destek oluyor.
Dikkat: Hospitation doğrudan çalışma veya iş sözleşmesi anlamına gelmez. Kabul ve vize onayı ayrıca gereklidir. Süre 6 hafta olarak ele alındı; CURATA ile kesinleştirilmeli.
Geçiş: Peki bu gözlem programı tamamlandığında ne olacak?`,
    sources: ["Hospitation bir gözlem programıdır; çalışma veya iş sözleşmesi anlamına gelmez. Kabul ve vize onayı ayrıca gereklidir."],
  },

  {
    menu: "Hospitation sonrası",
    label: "Hospitation sonrasında",
    html: () => `
      <h2>Peki <span class="hl">sonrasında?</span></h2>
      <div class="duo after">
        <article class="duo-card">
          <div class="duo-body">
            <div class="duo-top"><span class="duo-n">1</span><span class="tag tag-wip">CURATA uygun görürse</span></div>
            <b>CURATA&rsquo;dan iş teklifi imkânı</b>
            <p>CURATA&rsquo;nın amacı, uzun vadede kendi kuruluşlarında çalışabilecek uygun hemşire adaylarını tanımak. Hospitation sonrasında uygun görülen adaylara iş teklifi sunabilir.</p>
            <div class="after-art"><img src="${CONFIG.curataLogo}" alt="CURATA"></div>
          </div>
        </article>
        <article class="duo-card">
          <div class="duo-body">
            <div class="duo-top"><span class="duo-n">2</span><span class="tag tag-done">Alternatif kariyer desteği</span></div>
            <b>Teklif gelmezse yolunuz kapanmaz</b>
            <p>Hospitation&rsquo;ı tamamlayan ancak CURATA&rsquo;dan iş teklifi alamayan adaylar için:</p>
            <div class="after-stat"><span class="mark">200</span><span>pozisyona iş başvurusu desteği</span></div>
            <div class="duo-conds"><span><i data-lucide="file-user"></i> Almanca CV</span><span><i data-lucide="file-pen-line"></i> Anschreiben hazırlığı</span></div>
          </div>
        </article>
      </div>`,
    notes: `CURATA’nın temel motivasyonlarından biri, uzun vadede kendi kuruluşlarında çalışabilecek uygun hemşire adaylarını tanımak. Bu nedenle Hospitation sonrasında uygun görülen adaylara iş teklifi sunulması mümkün. Ancak bu otomatik bir sonuç veya iş garantisi değil.
Hospitation’ı tamamlamasına rağmen CURATA’dan iş teklifi alamayan adaylara CV ve Almanca Anschreiben hazırlığı ile 200 pozisyona başvuru desteği sunmayı planlıyoruz. 200 başvuru desteği yalnızca bu koşulu sağlayan adaylar içindir.
İş teklifi sonrasında hemşirelik mesleğinin Almanya’da tam yetkiyle icrası için gereken denklik ve diğer yasal süreçler ayrıca tamamlanmalıdır. Kapsamlı denklik danışmanlığı bu programın parçası değildir.
Geçiş: Şimdi mevcut durumunuza göre hangi yoldan ilerleyebileceğinize bakalım.`,
    sources: ["İş teklifi garanti değildir. Tam yetkili çalışma için denklik ve diğer yasal süreçler ayrıca tamamlanır."],
  },

  {
    menu: "Başvuru",
    label: "Başvuru",
    cta: true,
    html: () => `
      <h2>Almanya kariyerinizin <span class="hl">hangi aşamasındasınız?</span></h2>
      <div class="paths">
        <div class="path path-lime">
          <a class="path-qr" href="https://wa.me/905323914695" target="_blank" rel="noopener noreferrer"><img src="./img/qr-b2.svg" alt="B2 aday başvurusu için WhatsApp QR kodu"></a>
          <div class="path-body">
            <span class="pill pill-teal">B2 sertifikanız varsa</span>
            <b>CV&rsquo;nizi bize iletin</b>
            <p>CURATA değerlendirmesi için uygunluk sürecinizi başlatalım.</p>
            <span class="path-cta"><i data-lucide="message-circle"></i> <span>DDDW WhatsApp<br>+90 (532) 391 46 95</span></span>
          </div>
        </div>
        <div class="path">
          <a class="path-qr" href="https://wa.me/905515091683" target="_blank" rel="noopener noreferrer"><img src="./img/qr-kurs.svg" alt="Almanca programı için CogMira WhatsApp QR kodu"></a>
          <div class="path-body">
            <span class="pill pill-outline">Henüz B2 seviyesinde değilseniz</span>
            <b>Almancaya bizimle hazırlanın</b>
            <p>Mevcut seviyenizi belirleyelim ve size uygun programı planlayalım.</p>
            <span class="path-cta"><i data-lucide="message-circle"></i> <span>CogMira WhatsApp<br>+90 (551) 509 16 83</span></span>
          </div>
        </div>
      </div>
      <div class="closing"><b>Önce Almanca. Sonra Almanya&rsquo;yı yerinde tanıma fırsatı.</b><div class="co-brand co-brand-sm"><img src="${CONFIG.logo}" alt="DerDieDasWelt"><span aria-hidden="true">×</span><img class="co-curata" src="${CONFIG.curataLogo}" alt="CURATA"></div></div>`,
    notes: `İki farklı aday grubuna ayrı ayrı hitap edin.
Birinci grup: B2 belgesi hazır olan mezun hemşireler. CURATA aday değerlendirme sürecine başvurmak için soldaki QR ile CV’lerini WhatsApp’tan iletebilirler.
İkinci grup: Almanca eğitimini henüz tamamlamamış adaylar. Sağdaki QR ile CogMira WhatsApp hattına yazıp seviye tespiti ve program bilgisi alabilirler.
Amacımız herkese aynı hizmeti satmak değil; kişilerin mevcut durumuna göre anlamlı bir sonraki adımı belirlemek. QR’ları ekranda bırakıp soru-cevaba geçin.`,
    sources: [],
  },
];
