export default defineNuxtPlugin((nuxtApp) => {
  const updateDirection = (locale) => {
    document.body.setAttribute('dir', locale === 'ar' ? 'rtl' : 'ltr');
  };

  const i18n = nuxtApp.$i18n;
  updateDirection(i18n.locale.value);

  i18n.onLanguageSwitched = (oldLocale, newLocale) => {
    updateDirection(newLocale);

    location.replace(
      location.origin +
        location.pathname.replace(`/${oldLocale}`, `/${newLocale}`)
    );
  };
});
