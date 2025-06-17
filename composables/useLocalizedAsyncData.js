import { useI18n } from 'vue-i18n';

export function useLocalizedAsyncData(keyBase, handler, options = {}) {
  const { locale } = useI18n();
  const key = `${keyBase}-${locale.value}`;
  return useAsyncData(key, handler, {
    watch: [locale],
    ...options
  });
}
