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
          <h1>B2&rsquo;niz ve <span class="hl">yarı denkliğiniz</span> var mı?</h1>
          <p class="cover-claim">İş görüşmeniz bizden.</p>
          <p class="lead">CURATA ve anlaşmalı kliniklerimizle birebir iş görüşmesi. <b>Ücretsiz.</b></p>
        </div>
      </div>`,
    notes: `Ana mesajla açın: B2 dil belgesi ve yarı denkliği olan hemşirelere, CURATA ve anlaşmalı kliniklerimizle ücretsiz birebir iş görüşmesi ayarlıyoruz.
Bugün denklik mevzuatını baştan sona anlatmayacağız. Kimin hemen iş görüşmesine geçebileceğini, kimin önce Almancasını tamamlaması gerektiğini konuşacağız.
Seminer sonunda herkesin yapacağı tek şey belli: CV ve dil belgesini bize iletmek.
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
Kendi çeviri ofisimiz, Almanca kurslarımız, Librion ile sınav organizasyonumuz ve Almanya’daki işveren ağımız sayesinde süreci uçtan uca takip ediyoruz.
Geçiş: Hemşirelerle çalışırken en çok nerede takıldıklarını gördük?`,
    sources: [],
  },

  {
    menu: "Asıl problem ne?",
    label: "Asıl problem",
    html: () => `
      <h2 class="statement">Denklik dosyanız hazır olabilir. <span class="hl">Peki siz hazır mısınız?</span></h2>
      <p class="sub">Bugüne kadar pek çok hemşireye tam denklik aldık. Gördüğümüz şu: asıl engel denklik değil, Almanca ve işveren.</p>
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
    notes: `Bugüne kadar pek çok hemşireye tam denklik aldık. Bu süreçte gördüğümüz şu: denklik dosyası hazır olsa bile adaylar iki yerde takılıyor.
Birincisi Almanca. Bir Alman işverenle gerçekten iletişim kurabilecek seviyeye gelmeden süreç ilerlemiyor.
İkincisi işveren. Almancası yeterli olan adayın bile onu değerlendirecek bir işverene ulaşması kolay değil.
Bu yüzden odağımızı Almanca ve işverenle doğrudan bağlantıya verdik.
Geçiş: İşveren tarafını nasıl çözdüğümüze bakalım.`,
    sources: [],
  },

  {
    menu: "CURATA iş birliği",
    label: "DDDW × CURATA",
    html: () => `
      <h2>CURATA klinik zinciri ve <span class="hl">anlaşmalı kliniklerimiz</span></h2>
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
            <b>Uygun adayları kliniklerle doğrudan iş görüşmesine yönlendirmek</b>
            <span>Adayların dil ve mesleki Almanca hazırlığını desteklemek</span>
          </div>
        </div>
      </div>`,
    notes: `CURATA, Almanya genelinde 40’tan fazla kuruluşa sahip bir zincir. CURATA’nın yanında başka anlaşmalı kliniklerimiz de var.
Bu kurumların Almancası ve mesleki iletişimi yeterli hemşirelere ihtiyacı var. İş birliğimizin çıkış noktası bu.
DDDW’nin rolü iki şey: uygun adayları kliniklerle doğrudan iş görüşmesine yönlendirmek ve adayların dil ile mesleki Almanca hazırlığını desteklemek.
Geçiş: B2’si ve yarı denkliği olanlar için bu bugün ne anlama geliyor?`,
    sources: ["CURATA Care Holding GmbH · curata.de"],
  },

  {
    hidden: true, // 11.12.2026: yerine "İş görüşmesi" slaytı geldi; tekrar kullanmak için bu satırı silin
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
    menu: "İş görüşmesi (B2 + yarı denklik)",
    label: "B2 + yarı denkliği olanlar",
    html: () => `
      <div class="b2 b2-job">
        <div class="b2-left">
          <span class="b2-big" aria-hidden="true">B2</span>
          <h2>Anlaşmalı kliniklerimizle <span class="hl">doğrudan iş görüşmesi</span></h2>
          <div class="b2-badges">
            <span class="b2-free">ÜCRETSİZ</span>
            <span class="pill pill-outline b2-state"><i data-lucide="map-pin"></i> Şu an Hessen&rsquo;de · Diğer eyaletler için bizi takipte kalın</span>
          </div>
        </div>
        <div class="b2-right">
          <ol class="b2-steps">
            <li><span class="why-n">1</span><div><b>CV + dil belgenizi iletin</b><span>WhatsApp&rsquo;tan DDDW&rsquo;ye</span></div></li>
            <li><span class="why-n">2</span><div><b>Ön değerlendirme</b><span>DDDW uygunluk kontrolü</span></div></li>
            <li><span class="why-n">3</span><div><b>Klinikle birebir iş görüşmesi</b><span>Uygun adaylar için</span></div></li>
            <li class="b2-end"><span class="why-n">4</span><div><b>İşe yerleşirseniz</b><span>Kalan denklik adımları, vize ve sonraki süreç için ücretsiz danışmanlık</span></div></li>
          </ol>
          <p class="budget-note">Görüşme ve iş teklifi kliniğin değerlendirmesine bağlıdır.</p>
        </div>
      </div>`,
    notes: `Seminerin ana duyurusu. B2 dil belgesi ve yarı denkliği olan hemşireler için CURATA ve anlaşmalı kliniklerimizle birebir iş görüşmesi ayarlıyoruz. Bu hizmet ücretsiz.
Süreç dört adım: CV ve dil belgesini WhatsApp’tan DDDW’ye iletmek, DDDW’nin ön değerlendirmesi, klinikle birebir iş görüşmesi. İşe yerleşen adaylara kalan denklik adımları, vize ve sonraki süreç için ücretsiz danışmanlık veriyoruz.
Şu an görüşmeler Hessen’deki kliniklerle yapılıyor. Diğer eyaletler için bizi takipte kalmalarını söyleyin.
Dikkat: Görüşme ve iş teklifi kliniğin değerlendirmesine bağlı. B2 belgesi tek başına görüşmeyi veya işe alımı garanti etmez.
Geçiş: Henüz B2’si olmayanlar ya da denklik süreci başlamamış olanlar için yolumuz ne?`,
    sources: [],
  },

  {
    menu: "Almanca yolculuğu",
    label: "Henüz B2 değilseniz ya da denklik süreciniz başlamadıysa",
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
    notes: `Henüz B2 sertifikası olmayan ya da denklik süreci başlamamış adaylar için hazırladığımız programı tanıtın. Katılımcılar Almanca öğrenirken aynı zamanda hemşirelik ve bakım ortamlarında kullanacakları mesleki terminolojiye hazırlanıyor.
Bütün seviyeler canlı ve öğretmen destekli. Derslere ek olarak CogMira Deutsch platformunda yapay zekâ destekli alıştırmalar, konuşma pratikleri ve ders kayıtları var.
Adayların tamamı A1’den başlamak zorunda değil. Kayıt öncesinde seviye tespiti yapılır ve uygun gruba yerleştirilirler.
Dikkat: Süreler yoğun eğitim planının hedef takvimidir; B2 seviyesine ulaşma veya sertifika alma garantisi olarak sunmayın. Bu slaytta fiyat vermeyin.
Geçiş: Almanca hazırlığına devam edenler için Almanya’da bir fırsatımız daha var.`,
    sources: ["Süreler yoğun eğitim planının hedef takvimidir; seviye veya sertifika garantisi değildir."],
  },

  {
    hidden: true, // 11.12.2026: sunumdan çıkarıldı; tekrar kullanmak için bu satırı silin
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
    menu: "Hospitasyon",
    label: "Almanya’da hospitasyon",
    hero: true,
    html: () => `
      <div class="hosp hosp-v2">
        <div class="hosp-text">
          <h2 class="hosp-title">Anlaşmalı kliniklerimizde <span class="hl">hospitasyon fırsatı</span></h2>
          <div class="hosp-big"><span class="mark">6 HAFTA</span><span>Almanya&rsquo;da</span></div>
          <p class="lead">Almanya&rsquo;daki bakım kuruluşlarında gözlem programı.</p>
          <ul class="hosp-list">
            <li class="hosp-key"><i data-lucide="bed-double"></i><span><b>Konaklama + yemek CURATA&rsquo;dan</b></span></li>
            <li><i data-lucide="file-check-2"></i><span><b>Vize dosyası desteği DDDW&rsquo;den</b>Seçilen adaylar için</span></li>
          </ul>
          <div class="hosp-req"><i data-lucide="badge-check"></i><span><b>Şart: En az B1 seviyesi + 1 aylık Nurse Medical German kursu.</b> Klinikler tıbbi terminolojiye hâkim aday istiyor.</span></div>
        </div>
      </div>`,
    notes: `Anlaşmalı kliniklerimizde 6 haftalık hospitasyon fırsatı var. Hospitasyon bir gözlem programı: katılımcılar Almanya’daki bakım ortamını, çalışma düzenini ve günlük yaşamı yakından tanır, klinik de adayı tanır.
Konaklama ve yemek klinik tarafından sağlanıyor. DDDW, seçilen adayların vize dosyasının hazırlanmasına destek oluyor.
Şart: en az B1 seviyesi ve 1 aylık Nurse Medical German kursu. Klinikler tıbbi terminolojiye hâkim aday istiyor; kursu CogMira üzerinden alabilirler.
Dikkat: Hospitasyon çalışma veya iş sözleşmesi anlamına gelmez. Kabul ve vize onayı ayrıca gereklidir. Süre 6 hafta olarak ele alındı; kliniklerle kesinleştirilmeli.
Geçiş: Şimdi herkesin bir sonraki adımına bakalım.`,
    sources: ["Hospitasyon bir gözlem programıdır; çalışma veya iş sözleşmesi anlamına gelmez. Kabul ve vize onayı ayrıca gereklidir."],
  },

  {
    hidden: true, // 11.12.2026: sunumdan çıkarıldı; tekrar kullanmak için bu satırı silin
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
      <h2>CV&rsquo;nizi <span class="hl">bize iletin</span></h2>
      <div class="paths">
        <div class="path path-lime">
          <a class="path-qr" href="https://wa.me/905323914695" target="_blank" rel="noopener noreferrer"><img src="./img/qr-b2.svg" alt="B2 aday başvurusu için WhatsApp QR kodu"></a>
          <div class="path-body">
            <span class="pill pill-teal">B2 + yarı denkliğiniz varsa</span>
            <b>Ücretsiz iş görüşmesi için</b>
            <p>CV ve dil belgenizi WhatsApp&rsquo;tan iletin, ön değerlendirmenizi yapalım.</p>
            <span class="path-cta"><i data-lucide="message-circle"></i> <span>DDDW WhatsApp<br>+90 (532) 391 46 95</span></span>
          </div>
        </div>
        <div class="path">
          <a class="path-qr" href="https://wa.me/905515091683" target="_blank" rel="noopener noreferrer"><img src="./img/qr-kurs.svg" alt="Almanca programı için CogMira WhatsApp QR kodu"></a>
          <div class="path-body">
            <span class="pill pill-outline">Almanca kursu ve hospitasyon için</span>
            <b>CogMira ile hazırlanın</b>
            <span class="path-cta"><i data-lucide="message-circle"></i> <span>CogMira WhatsApp<br>+90 (551) 509 16 83</span></span>
            <a class="path-link" href="https://cogmira.ai/tr/kurslar" target="_blank" rel="noopener noreferrer"><img src="./img/qr-cogmira-kurslar.svg" alt="CogMira kurslar sayfası QR kodu"><span>Kurslar ve fiyatlar<br><b>cogmira.ai/tr/kurslar</b></span></a>
          </div>
        </div>
      </div>
      <div class="closing"><b>Tanıdığınız hemşirelere de iletin.</b><div class="co-brand co-brand-sm"><img src="${CONFIG.logo}" alt="DerDieDasWelt"><span aria-hidden="true">×</span><img class="co-curata" src="${CONFIG.curataLogo}" alt="CURATA"></div></div>`,
    notes: `Kapanışta tek çağrı: CV’nizi bize iletin.
B2 belgesi ve yarı denkliği olanlar soldaki QR ile DDDW WhatsApp’a CV ve dil belgelerini göndersin; ücretsiz iş görüşmesi için ön değerlendirmeyi başlatalım.
Almanca kursu veya hospitasyonla ilgilenenler sağdaki QR ile CogMira WhatsApp’a yazsın. Kurslar ve fiyatlar için ikinci QR kurs sayfasını açıyor.
Katılımcılardan bu bilgiyi tanıdıkları hemşirelere de iletmelerini isteyin. QR’ları ekranda bırakıp soru-cevaba geçin.`,
    sources: [],
  },
];

// hidden: true olan slaytlar sunumda gösterilmez, içerikleri ileride kullanmak için dosyada kalır.
window.SLIDES = window.SLIDES.filter((s) => !s.hidden);
