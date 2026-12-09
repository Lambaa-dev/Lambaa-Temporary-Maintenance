const button = document.querySelector('#language');
function setLanguage(lang) {
 document.documentElement.lang = lang;
 document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
 document.querySelectorAll('[data-ar]').forEach(el => el.innerHTML = el.dataset[lang]);
 button.textContent = lang === 'ar' ? 'English' : 'العربية';
 button.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
 document.querySelectorAll('a[href*=".html"]').forEach(a => { a.search = lang === 'en' ? '?lang=en' : ''; });
}
button.addEventListener('click', () => setLanguage(document.documentElement.lang === 'ar' ? 'en' : 'ar'));
setLanguage(new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ar');
