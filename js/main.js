(() => {
  'use strict';

  // ลิงก์ของปุ่ม Quick Access (แก้ที่นี่ที่เดียว ใช้ทั้งภาษาไทยและอังกฤษ)
  const LINKS = {
    announcement: 'https://express.adobe.com/id/urn:aaid:sc:AP:f1c2ef24-22d3-4420-9edb-f7dd40382520?mv=other&promoid=Z2G1FQKR&invite=true&accept=true',
    website: 'https://wwn-news.pages.dev/',
    calendar: 'https://express.adobe.com/id/urn:aaid:sc:AP:f5867120-ed72-4172-b7c5-1bff4d0bf0aa?mv=other&promoid=Z2G1FQKR&invite=true&accept=true',
    trailer: 'https://express.adobe.com/id/urn:aaid:sc:AP:7bf0c476-05bd-44e2-b278-aefd7cdb634e?accept=true',
    channels: 'https://kinastudio.dpdns.org/w.w.n-news'
  };

  const I18N = {
    th: {
      nav_menu: 'เมนูด่วน',
      nav_feedback: 'ติชม',
      nav_brands: 'ธุรกิจในเครือ',
      nav_partners: 'พาร์ตเนอร์',
      hero_eyebrow: 'Just Studio',
      hero_tagline: 'บริษัทแม่ของ W.W.N (Worldwide News)',
      btn_portal: 'เมนูด่วนทั้งหมด ↓',
      btn_feedback_hero: 'ส่งคำติชม',
      portal_eyebrow: 'Quick Access',
      portal_title: 'เมนูด่วนและช่องทางต่างๆ',
      portal_lead: 'เลือกหัวข้อที่คุณต้องการตรวจสอบหรือเข้าชมด้านล่าง',
      brands_eyebrow: 'Our Brands',
      brands_title: 'ธุรกิจในเครือ',
      partners_eyebrow: 'Our Partners',
      partners_title: 'พาร์ตเนอร์ของเรา',
      partners_lead: 'พันธมิตรผู้ร่วมสนับสนุนและพัฒนาโครงการร่วมกัน',
      contact_eyebrow: 'Contact',
      contact_title: 'ติดต่อเรา',
      footer_sub: 'บริษัทแม่ของ W.W.N',
      status_active: 'เปิดให้บริการ',
      launch_date: 'วันเปิดตัว',
      since_launch: 'นับตั้งแต่เปิดตัว',
      news_schedule: 'อัปเดตข่าว 06:00 · 12:00 · 18:00',
      news_desc: 'เว็บข่าวภาษาไทย รวมข่าวโลก ธุรกิจ เทคโนโลยี และวิทยาศาสตร์ อัปเดตวันละ 3 รอบ ติดตามได้ทาง LINE OA @985diaue',
      partner_desc: 'พาร์ตเนอร์ผู้ร่วมพัฒนาเครือข่ายและระบบดิจิทัล',
      visit_web: 'เยี่ยมชมเว็บไซต์ ↗',
      line_label: '@985diaue (LINE ของ W.W.N)',
      portals: [
        { title: 'ติชม / Feedback', desc: 'ส่งความคิดเห็น ข้อเสนอแนะ หรือติชมบริการของเรา', icon: '💌', link: 'feedback.html', external: false },
        { title: 'Announcement', desc: 'ติดตามประกาศและข่าวสารสำคัญจากบริษัท', icon: '📢', link: LINKS.announcement, external: true },
        { title: 'Website', desc: 'เยี่ยมชมเว็บไซต์หลัก W.W.N News และบริการ', icon: '🌐', link: LINKS.website, external: true },
        { title: 'Update Calendar', desc: 'ตรวจสอบตารางการอัปเดตข่าวสารและกำหนดการ', icon: '📅', link: LINKS.calendar, external: true },
        { title: 'Official Trailer', desc: 'รับชมวิดีโอตัวอย่างและคลิปพิเศษจากเรา', icon: '🎬', link: LINKS.trailer, external: true },
        { title: 'ช่องทางข้อมูลต่างๆ', desc: 'ติดตามพาร์ตเนอร์และช่องทางโซเชียลมีเดีย', icon: '📱', link: LINKS.channels, external: true, partner: true }
      ]
    },
    en: {
      nav_menu: 'Menu',
      nav_feedback: 'Feedback',
      nav_brands: 'Brands',
      nav_partners: 'Partners',
      hero_eyebrow: 'Just Studio',
      hero_tagline: 'Parent company of W.W.N (Worldwide News)',
      btn_portal: 'Quick Menu ↓',
      btn_feedback_hero: 'Send Feedback',
      portal_eyebrow: 'Quick Access',
      portal_title: 'Quick Menu & Channels',
      portal_lead: 'Select a topic or channel you want to access below',
      brands_eyebrow: 'Our Brands',
      brands_title: 'Our Brands',
      partners_eyebrow: 'Our Partners',
      partners_title: 'Our Partners',
      partners_lead: 'Strategic partners supporting our ecosystem',
      contact_eyebrow: 'Contact',
      contact_title: 'Get in Touch',
      footer_sub: 'Parent company of W.W.N',
      status_active: 'Active',
      launch_date: 'Launch Date',
      since_launch: 'Since Launch',
      news_schedule: 'Updates at 06:00 · 12:00 · 18:00',
      news_desc: 'Thai news portal covering world, business, tech, and science. Updated 3 times daily via LINE OA @985diaue',
      partner_desc: 'Strategic partner for network and digital systems development',
      visit_web: 'Visit Website ↗',
      line_label: '@985diaue (W.W.N LINE)',
      portals: [
        { title: 'Feedback / ติชม', desc: 'Send us your feedback, reviews or suggestions', icon: '💌', link: 'feedback.html', external: false },
        { title: 'Announcement', desc: 'Check out official announcements and updates', icon: '📢', link: LINKS.announcement, external: true },
        { title: 'Website', desc: 'Visit our W.W.N news website and services', icon: '🌐', link: LINKS.website, external: true },
        { title: 'Update Calendar', desc: 'View our release schedule and updates', icon: '📅', link: LINKS.calendar, external: true },
        { title: 'Official Trailer', desc: 'Watch promotional trailers and special clips', icon: '🎬', link: LINKS.trailer, external: true },
        { title: 'Socials & Partners', desc: 'Connect via partners and social channels', icon: '📱', link: LINKS.channels, external: true, partner: true }
      ]
    }
  };

  // บางเบราว์เซอร์ (โหมดส่วนตัว) ปิด localStorage ต้องไม่ทำให้ทั้งหน้าพัง
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} }
  };
  let currentLang = store.get('wwn_lang') === 'en' ? 'en' : 'th';

  const SITE = {
    email: '',
    phone: '',
    lineUrl: 'https://line.me/R/ti/p/@985diaue',
    brands: [
      {
        name: 'W.W.N News',
        tag: 'Worldwide News',
        icon: '📰',
        url: 'https://wwn-news.pages.dev',
        launched: '2026-09-25'
      }
    ],
    partners: [
      {
        name: 'Kina Studio',
        url: 'https://kinastudio.dpdns.org/',
        icon: '🤝'
      }
    ]
  };

  const KINA_BADGE = '<span class="kina-partner"><svg viewBox="0 0 24 24" aria-hidden="true"><g fill="#f2a7bb">' +
    [0, 60, 120, 180, 240, 300].map(d => '<ellipse cx="12" cy="6.2" rx="3.4" ry="4.6" transform="rotate(' + d + ' 12 12)"/>').join('') +
    '</g><circle cx="12" cy="12" r="3.6" fill="#f4ac45"/></svg>Partner with Kina Studio</span>';

  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  
  const toDate = iso => new Date(iso + 'T00:00:00+07:00');
  const fmtDate = (iso, lang) => toDate(iso).toLocaleDateString(lang === 'th' ? 'th-TH-u-ca-gregory' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Bangkok' });
  const daysSince = iso => Math.floor((Date.now() - toDate(iso)) / 86400000);
  
  const ageText = (iso, lang) => {
    const d = daysSince(iso);
    if (d < 0) return lang === 'th' ? `อีก ${-d} วันจะเปิดตัว` : `In ${-d} days`;
    if (d === 0) return lang === 'th' ? 'เปิดตัววันนี้' : 'Launching today';
    return lang === 'th' ? `ให้บริการมาแล้ว ${d.toLocaleString('th-TH')} วัน` : `Active for ${d.toLocaleString('en-US')} days`;
  };

  function updateContent() {
    const t = I18N[currentLang];
    document.documentElement.lang = currentLang;
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) el.textContent = t[key];
    });

    $('langBtn').textContent = currentLang === 'th' ? 'EN' : 'TH';

    $('portalGrid').innerHTML = t.portals.map(p =>
      '<a class="portal-card" href="' + esc(p.link) + '"' + (p.external ? ' target="_blank" rel="noopener"' : '') + '>' +
        '<div class="portal-icon">' + esc(p.icon) + '</div>' +
        '<h3>' + esc(p.title) + '</h3>' +
        '<p>' + esc(p.desc) + '</p>' +
        (p.partner ? KINA_BADGE : '') +
        '<span class="portal-btn">' + (currentLang === 'th' ? 'เข้าชม →' : 'Explore →') + '</span>' +
      '</a>'
    ).join('');

    const main = SITE.brands.find(b => b.launched);
    if (main) {
      const d = Math.max(daysSince(main.launched), 0);
      $('stats').innerHTML =
        '<div><b>' + esc(fmtDate(main.launched, currentLang)) + '</b><span>' + esc(t.launch_date) + ' ' + esc(main.name) + '</span></div>' +
        '<div><b>' + d.toLocaleString(currentLang === 'th' ? 'th-TH' : 'en-US') + (currentLang === 'th' ? ' วัน' : ' Days') + '</b><span>' + esc(t.since_launch) + '</span></div>' +
        '<div><b>3 ' + (currentLang === 'th' ? 'รอบ/วัน' : 'Times/day') + '</b><span>' + esc(t.news_schedule) + '</span></div>';
    }

    $('brandGrid').innerHTML = SITE.brands.map(b =>
      '<div class="brand">' +
        '<span class="status">' + esc(t.status_active) + '</span>' +
        '<div class="brand-icon">' + esc(b.icon) + '</div>' +
        '<h3>' + esc(b.name) + '</h3>' +
        '<div class="tag">' + esc(b.tag) + '</div>' +
        (b.launched ? '<div class="since"><b>' + esc(fmtDate(b.launched, currentLang)) + '</b> · ' + esc(ageText(b.launched, currentLang)) + '</div>' : '') +
        '<p>' + esc(t.news_desc) + '</p>' +
        '<a class="brand-link" href="' + esc(b.url) + '" target="_blank" rel="noopener">' + esc(t.visit_web) + '</a>' +
      '</div>'
    ).join('');

    $('partnerGrid').innerHTML = SITE.partners.map(p =>
      '<div class="partner">' +
        '<div class="partner-icon">' + esc(p.icon) + '</div>' +
        '<div>' +
          '<h3>' + esc(p.name) + '</h3>' +
          '<p>' + esc((currentLang === 'th' && p.desc) || t.partner_desc) + '</p>' +
          (p.url ? '<a class="partner-link" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(t.visit_web) + '</a>' : '') +
        '</div>' +
      '</div>'
    ).join('');

    const contacts = [
      SITE.lineUrl && { ico: '💬', label: 'LINE Official', value: t.line_label, href: SITE.lineUrl },
      SITE.email && { ico: '✉️', label: currentLang === 'th' ? 'อีเมล' : 'Email', value: SITE.email, href: 'mailto:' + SITE.email },
      SITE.phone && { ico: '📞', label: currentLang === 'th' ? 'โทรศัพท์' : 'Phone', value: SITE.phone, href: 'tel:' + SITE.phone.replace(/[^\d+]/g, '') }
    ].filter(Boolean);

    $('contactList').innerHTML = contacts.map(c => {
      const ext = c.href.indexOf('http') === 0 ? ' target="_blank" rel="noopener"' : '';
      return '<a class="cinfo" href="' + esc(c.href) + '"' + ext + '><span class="ico">' + c.ico + '</span><div><small>' + esc(c.label) + '</small><b>' + esc(c.value) + '</b></div></a>';
    }).join('');
  }

  $('langBtn').onclick = () => {
    currentLang = currentLang === 'th' ? 'en' : 'th';
    store.set('wwn_lang', currentLang);
    updateContent();
  };

  // เมนูมือถือ: ปิดเมื่อเลือกเมนู แตะนอกเมนู หรือกด Esc
  const setMenu = open => {
    $('menu').classList.toggle('open', open);
    $('menuBtn').setAttribute('aria-expanded', open);
  };
  $('menuBtn').onclick = () => setMenu(!$('menu').classList.contains('open'));
  $('menu').addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', e => { if (!e.target.closest('#header')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('menu').classList.contains('open')) { setMenu(false); $('menuBtn').focus(); } });

  $('year').textContent = new Date().getFullYear();
  updateContent();

  // ข้อมูลที่แก้จากหลังบ้าน (Admin > จัดการ Just Studio) ถ้าโหลดไม่ได้จะใช้ค่าในไฟล์นี้
  const httpUrl = u => { try { const x = new URL(u); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch { return ''; } };
  fetch('https://wwn-news.pages.dev/just-studio.json').then(r => r.ok ? r.json() : null).then(d => {
    if (!d || typeof d !== 'object') return;
    if (typeof d.tagline === 'string' && d.tagline.trim()) I18N.th.hero_tagline = d.tagline.trim();
    if (Array.isArray(d.partners) && d.partners.length) {
      SITE.partners = d.partners.filter(p => p && p.name).map(p => ({ name: p.name, url: httpUrl(p.url), desc: p.desc || '', icon: '🤝' }));
    }
    updateContent();
  }).catch(() => {});
})();
