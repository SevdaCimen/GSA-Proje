export const company = {
  name: 'GSA İNŞAAT',
  fullName: 'GSA Proje Mühendislik İnşaat San. ve Tic. Ltd. Şti.',
  founded: 2015,
  email: 'info@gsainsaat.com.tr',
  phone: '0312 666 31 64',
  address:
    'Konutkent Mah. 3028. Cadde No:2 West Gate Residence C Blok Kat:25 No:209 Çankaya/Ankara',
  website: 'http://www.gsainsaat.com.tr',
};

export const navLinks = [
  { path: '/', label: 'Ana Sayfa' },
  { path: '/faaliyet-alanlari', label: 'Faaliyet Alanlarımız' },
  { path: '/yapim-isleri', label: 'Yapım İşleri' },
  { path: '/proje-isleri', label: 'Proje İşleri' },
  { path: '/iletisim', label: 'İletişim' },
];

export const homeContent = {
  intro:
    '2015 yılında faaliyetine başlayan firmamız; kaliteli, sağlam ve güvenli yapıların üretimini gerçekleştirmek ve müşterilerimizin ihtiyaçlarına özel projelendirme ve danışmanlık hizmetleri sunmak amacıyla faaliyet göstermektedir.',
  description:
    'GSA İNŞAAT, hem müşterilerinin özel taleplerini karşılayabilecek ölçüde butik, hem de üstün nitelikli hizmet sunma anlayışıyla hareket edecek ölçüde profesyonel olmayı ilk günden itibaren ilke edinmiştir.',
  sectorNote:
    'Ülke ekonomisine katkı sağlayan sektörlerin başında gelen inşaat sektörü yarattığı katma değer ve istihdamla ekonominin lokomotifi konumundadır. Günümüzde inşaat sektörü yalnızca yapıların üretimi olarak algılanmamalı, aynı zamanda çevreyle dost, sosyal yaşama ve toplumsal yapıya doğrudan etki eden sürdürülebilir üretim akla gelmelidir.',
  mission:
    'Müşterilerimizin yaşam kalitelerini yükselten kullanıcı dostu çözümler üretmek.',
  vision:
    'Sunduğumuz hizmet kalitesiyle sektörde tanınan ve güvenilen bir marka haline gelmek.',
};

export const activityAreas = [
  {
    id: 'taahhut',
    title: 'Taahhüt Hizmetleri',
    icon: '🏗️',
    categories: [
      {
        title: 'Kaba İşler – Betonarme İmalat',
        items: [
          'Çelik Konstrüksiyon',
          'Temel, İstinat Duvarı ve Fore Kazık uygulamaları',
          'Çevre Duvarı ve Tel Çit uygulamaları',
        ],
      },
      {
        title: 'İnce İşler',
        items: [
          'Duvar Örülmesi',
          'Kaba/İnce Sıva Yapılması',
          'Alçı Sıva Yapılması',
          'Şap/Tesviye Betonu Atılması',
          'İzolasyon İşleri',
          'Alçıpan/Betopan İşleri',
          'Seramik/Fayans Döşenmesi',
          'Mantolama ve Boya İşleri',
        ],
      },
      {
        title: 'Altyapı İmalatları',
        items: [
          'Kazı – Dolgu işleri',
          'Yağmur suyu, içme suyu, sulama ve atık su hatlarının imalatı',
          'Elektrik ve Telekom altyapı imalatları',
          'Çevre düzenleme ve peyzaj işleri',
        ],
      },
    ],
  },
  {
    id: 'proje',
    title: 'Projelendirme ve Müşavirlik Hizmetleri',
    icon: '📐',
    categories: [
      {
        title: 'Proje Hizmetleri',
        items: [
          'Mimari Proje',
          'Statik ve Geoteknik Projeler',
          'Altyapı Projeleri',
          'Elektrik ve Mekanik Projeler',
          'Danışmanlık Hizmetleri',
          'Müşavirlik Hizmetleri',
        ],
      },
    ],
  },
];

export const constructionProjects = [
  {
    id: 1,
    client: 'Roketsan Sanayi ve Ticaret A.Ş.',
    description: 'Roketsan A.Ş. Elmadağ yerleşkesinde uygulamalar devam etmektedir.',
    status: 'devam',
  },
  {
    id: 2,
    client: 'Wellspect Healthcare / Oasis Medikal A.Ş.',
    description: 'Sağlık sektörüne yönelik inşaat ve tadilat uygulamaları.',
    status: 'devam',
  },
  {
    id: 3,
    client: 'TSK MAAT Müdürlüğü',
    description: 'Kamu kurumlarına yönelik yapım işleri.',
    status: 'devam',
  },
  {
    id: 4,
    client: 'Hava Kuvvetleri Komutanlığı',
    description: 'Sabiha Gökçen Kreş ve Gündüz Bakımevi Tadilat İşleri',
    status: 'tamamlandi',
  },
  {
    id: 5,
    client: 'Abavac Sanayi ve Ticaret Limited Şirketi',
    description:
      'Abavac Sanayi ve Ticaret Limited Şirketi Anadolu Organize Sanayinde bulunan fabrika inşaatı için GSA İNŞAAT\'ı tercih etti.',
    status: 'tamamlandi',
  },
  {
    id: 6,
    client: 'Yapracık 37 Ada 18 Parsel Villa İnşaatı',
    description:
      'Yapracık mahallesi 37 ada 18 parselde bulunan villa inşaatı tamamlanarak N. Sema AKKOYUNLU\'ya teslim edilmiştir.',
    status: 'tamamlandi',
  },
  {
    id: 7,
    client: 'Teta Elektronik A.Ş.',
    description: 'Endüstriyel tesis yapım ve tadilat işleri.',
    status: 'tamamlandi',
  },
  {
    id: 8,
    client: 'Mantolama İşleri',
    description: 'Tamamlanan mantolama ve yalıtım işlerimiz.',
    status: 'tamamlandi',
  },
];

export const projectWorks = [
  {
    no: 1,
    name: 'Toroslar Kaşlı Kent Hayvanları Rehabilitasyon Merkezi Projesine ait Altyapı Projelerinin Hazırlanması',
    authority: 'Mersin Büyükşehir Belediyesi',
    employer: 'Alaattin İnal Mimarlık',
  },
  {
    no: 2,
    name: 'İzmit Yahya Kaptan Ofisi Altyapı Projeleri',
    authority: 'Türk Telekom',
    employer: 'FBR Proje',
  },
  {
    no: 3,
    name: 'Ankara - Etimesgut Yapracık Villaya ait Projelendirme Hizmetleri',
    authority: 'Etimesgut Belediyesi',
    employer: 'Sema Akkoyunlu',
  },
  {
    no: 4,
    name: 'Konya Ilgın Kömür Ocağı Çelik Hangar Projelerinin Hazırlanması',
    authority: 'Ciner Grubu',
    employer: 'FBR Proje',
  },
  {
    no: 5,
    name: 'Tercan GES\'e ait Saha Drenajı Fizibilite Çalışması Danışmanlık Hizmeti',
    authority: 'Enerji Bakanlığı',
    employer: 'Aydeniz Grup',
  },
];

export const stats = [
  { value: '2015', label: 'Kuruluş Yılı' },
  { value: '8+', label: 'Yapım İşi' },
  { value: '5+', label: 'Proje Referansı' },
  { value: '100%', label: 'Müşteri Memnuniyeti' },
];
