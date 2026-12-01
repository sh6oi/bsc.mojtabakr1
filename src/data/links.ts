export type LinkIconKey = 'game' | 'positions' | 'articles' | 'youtube' | 'telegram';

export interface HubLinkItem {
  id: string;
  orderLabel: string;
  title: string;
  subtitle: string;
  url: string;
  domainLabel: string;
  icon: LinkIconKey;
  featured?: boolean;
}

export const PROFILE_INFO = {
  name: 'التدريس مجتبى كريم',
  tagline: 'جميع الروابط تجدها هنا',
  portraitSrc: `${import.meta.env.BASE_URL}assets/aistudio/IMG_1344_3dbbc388.PNG`,
  portraitAlt: 'صورة التدريس مجتبى كريم',
} as const;

export const HUB_LINKS: HubLinkItem[] = [
  {
    id: 'xray-game',
    orderLabel: '01',
    title: 'تحميل لعبة تقني الأشعة',
    subtitle: 'تجربة محاكاة تعليمية تفاعلية لعيادة الأشعة السينية',
    url: 'https://sh6oi.github.io/DOWNLOAD-X-RAY-CLINIC-SIMULATOR/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAV7DdZleHRuA2FlbQIxMQBwZG9mAmZkaWQWUTQAOoxCPhxnJDUifSD6SfyRqA9lQXNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABpwyn3g1c01K8ph9xwO_AO57xRkKHHG_ZCcPpwo9pCaJXx2hNIlqWT5tX6wC7_aem_ko-zS10QeHWyTHATTht1GA',
    domainLabel: 'X-Ray Clinic Simulator',
    icon: 'game',
    featured: true,
  },
  {
    id: 'xray-positions',
    orderLabel: '02',
    title: 'موقع وضعيات التصوير الشعاعي',
    subtitle: 'دليل شامل وتفاعلي لوضعيات التصوير الشعاعي السريري',
    url: 'https://sh6oi.github.io/position-xray-oneray/',
    domainLabel: 'sh6oi.github.io/position-xray-oneray',
    icon: 'positions',
  },
  {
    id: 'research-articles',
    orderLabel: '03',
    title: 'موقع المقالات البحثية',
    subtitle: 'مقالات علمية ومصادر بحثية متخصصة ومبسطة',
    url: 'https://sh6oi.github.io/mqaltest/',
    domainLabel: 'sh6oi.github.io/mqaltest',
    icon: 'articles',
  },
  {
    id: 'youtube-channel',
    orderLabel: '04',
    title: 'قناتي على اليوتيوب',
    subtitle: 'شروحات مرئية ومحاضرات تعليمية في تقنيات الأشعة',
    url: 'https://youtube.com/@mojtabakr_sc?si=KT09839Pu18wmNSU',
    domainLabel: '@mojtabakr_sc',
    icon: 'youtube',
  },
  {
    id: 'telegram-channel',
    orderLabel: '05',
    title: 'قناتي على التليجرام',
    subtitle: 'أكاديمية OneRay للملخصات والملفات والتحديثات',
    url: 'https://t.me/oneray_academy',
    domainLabel: 't.me/oneray_academy',
    icon: 'telegram',
  },
];
