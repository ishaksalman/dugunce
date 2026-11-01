import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/constants";

/*
 * Mekan sahiplerine yönelik tanıtım: listeleme + kardeş ürün DavetPro.
 *
 * DavetPro bağlantıları BİLEREK düz <a> ve nofollow'suz: iki site aynı
 * işletmenin, bağlantı kullanıcıya gerçekten işe yarayan bir sonraki adım
 * (talep → rezervasyon). Hedef adresler davetpro.com'daki kalıcı sayfalar;
 * orada yol değişirse burası da güncellenmeli.
 */
const DAVETPRO = "https://www.davetpro.com";

export const metadata: Metadata = {
  title: "Mekan Sahipleri İçin",
  description:
    "Düğün salonunuzu, kır bahçenizi veya davet mekanınızı Düğünce'de ücretsiz listeleyin. Gelen teklif talepleri DavetPro ile doğrudan rezervasyon takvimine ve satış hattınıza düşsün.",
  alternates: { canonical: "/mekan-sahipleri" },
};

export default function MekanSahipleriPage() {
  return (
    <>
      <h1>Mekan sahipleri için</h1>
      <p>
        {SITE.name}, düğün, nişan, kına ve davet arayan çiftlerin mekan
        keşfettiği yer. Mekanınızı listelemek ücretsiz; gelen teklif talepleri
        doğrudan size ulaşır, aradan komisyon almıyoruz.
      </p>
      <p>
        <Link href="/kayit?tur=mekan-sahibi">Mekanınızı ücretsiz ekleyin →</Link>
      </p>

      <h2>Listeleme nasıl işliyor?</h2>
      <ul>
        <li>
          Fotoğraflarınızı, kapasitenizi, hizmetlerinizi ve fiyat aralığınızı
          kendi panelinizden girersiniz.
        </li>
        <li>
          Bilgiler yeterince dolduğunda mekanı incelemeye gönderirsiniz;
          ekibimiz kontrol edip yayına alır.
        </li>
        <li>
          Çiftler mekanınızı şehir, kapasite, bütçe ve etkinlik türüne göre
          bulur, tarih ve kişi sayısıyla teklif ister.
        </li>
        <li>Talepler mekan panelinizdeki talep kutusuna düşer.</li>
      </ul>

      <h2>Talepten rezervasyona: DavetPro</h2>
      <p>
        Teklif talebi işin başı. Asıl iş sonra başlıyor: tarihin boş olup
        olmadığına bakmak, fiyat vermek, kaporayı almak, sözleşmeyi hazırlamak,
        kalan ödemeyi takip etmek.
      </p>
      <p>
        Bunun için kardeş ürünümüz{" "}
        <a href={DAVETPRO}>DavetPro düğün salonu programını</a> geliştirdik.
        DavetPro; rezervasyon takvimi, kapora ve tahsilat takibi, sözleşme ve
        teklif çıktısı ile organizasyon bazında kârlılık raporunu tek yerde
        topluyor. Telefondan ve bilgisayardan, kurulum olmadan çalışıyor.
      </p>

      <h3>İki sistem birbirine bağlı</h3>
      <p>
        DavetPro hesabınızı {SITE.name} mekanınıza bağladığınızda, buradan
        gelen her teklif talebi DavetPro&apos;daki satış hattınıza kendiliğinden
        aktarılır. Talebi orada takip eder, teklife ve rezervasyona
        çevirirsiniz; aynı bilgiyi iki kez girmezsiniz. Bağlantıyı mekan
        panelinizdeki <strong>Entegrasyon</strong> sekmesinden kurarsınız.
      </p>

      <h3>Kimler için?</h3>
      <ul>
        <li>
          <a href={DAVETPRO}>Düğün salonları</a> — birden çok salon, aynı saatte
          çakışmayı engelleyen takvim, kişi başı veya paket fiyat.
        </li>
        <li>
          <a href={`${DAVETPRO}/organizasyon-programi`}>Organizasyon firmaları</a>{" "}
          — kır düğünü, dış mekân ve aynı gün birden çok etkinlik.
        </li>
      </ul>

      <h2>İşinize yarayacak kaynaklar</h2>
      <ul>
        <li>
          <a href={`${DAVETPRO}/dugun-salonu-sozlesme-ornegi`}>
            Düğün salonu sözleşmesi örneği
          </a>{" "}
          — kapora, iptal ve kesin kişi sayısı maddeleriyle, yazdırılabilir.
        </li>
        <li>
          <a href={`${DAVETPRO}/blog/kapora-ne-kadar-alinmali`}>
            Düğün salonunda kapora ne kadar alınmalı?
          </a>
        </li>
        <li>
          <a href={`${DAVETPRO}/blog/dugun-salonu-fiyati-nasil-belirlenir`}>
            Düğün salonu fiyatı nasıl belirlenir?
          </a>
        </li>
        <li>
          <a href={`${DAVETPRO}/blog/dugun-salonu-programi-secimi`}>
            Düğün salonu programı seçerken sorulacak 8 soru
          </a>
        </li>
      </ul>

      <h2>Sorunuz mu var?</h2>
      <p>
        Listeleme ve entegrasyonla ilgili her soru için{" "}
        <Link href="/iletisim">iletişim sayfamızı</Link> kullanabilirsiniz.
      </p>
    </>
  );
}
