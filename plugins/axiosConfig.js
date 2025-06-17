import axios from 'axios';

export default defineNuxtPlugin((nuxtApp) => {
  // const loadingStore = useLoadingStore();
  const locale = nuxtApp.$i18n?.locale?.value || 'ar';
  const config = useRuntimeConfig();

  const axiosRequest = axios.create({
    baseURL: config.public.API, // Production "Demo" API
  });

  axiosRequest.interceptors.request.use((config) => {
    // loadingStore.startLoading();
    config.headers = {
      ...config.headers,
      Accept: 'application/json',
      'Cache-Control': 'no-cache',
      'Accept-Language': locale || 'ar',
      lang: locale || 'ar'
    };
    return config;
  });

  // Axios error handling (global)
  axiosRequest.interceptors.response.use(
    (response) => {
      // loadingStore.stopLoading();
      return response;
    },
    (error) => {
      // loadingStore.stopLoading();
      const code = error.response ? error.response.status : null;

      if (code === 404) {
        navigateTo('/404');
      } else if (code === 500) {
        navigateTo("/500");
        console.error('500 SERVER ERROR', error);
      }

      // Reject the promise
      return Promise.reject(error);
    }
  );
  // Request interceptor to set headers dynamically
  nuxtApp.provide('axiosRequest', axiosRequest);
});
