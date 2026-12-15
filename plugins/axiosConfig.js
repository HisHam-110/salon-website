import axios from 'axios';

export default defineNuxtPlugin((nuxtApp) => {
  // const loadingStore = useLoadingStore();
  const locale = nuxtApp.$i18n?.locale?.value || 'ar';
  const config = useRuntimeConfig();

  const axiosRequest = axios.create({
    baseURL: config.public.API, // Production "Demo" API
    timeout: 4000,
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
      // Reject the promise so callers can handle fallback gracefully
      return Promise.reject(error);
    }
  );
  // Request interceptor to set headers dynamically
  nuxtApp.provide('axiosRequest', axiosRequest);
});
