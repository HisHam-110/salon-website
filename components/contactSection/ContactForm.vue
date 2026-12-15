<template>
  <form @submit.prevent="sendMessage" class="contact-form needs-validation" novalidate>
    <div v-if="showPopup" :class="['popup', popupType]">
      <p>{{ popupMessage }}</p>
    </div>
    <h3 class="form-title">{{ $t('TITLES.emailContact') }}</h3>
    <div class="row">
      <div class="form-group col-lg-6 col-md-12">
        <input
          name="FirstName"
          v-model="formData.first_name"
          type="text"
          class="form-control"
          :placeholder="$t('FORMS.Placeholders.firstName')"
          required
        />
      </div>
      <div class="form-group col-lg-6 col-md-12">
        <input
          name="LastName"
          v-model="formData.last_name"
          type="text"
          class="form-control"
          :placeholder="$t('FORMS.Placeholders.lastName')"
          required
        />
      </div>
      <div class="form-group col-lg-6 col-md-12">
        <input
          name="Phone"
          type="tel"
          v-model="formData.phone"
          class="form-control phone-number"
          :placeholder="$t('FORMS.Placeholders.phone')"
          required
        />
      </div>
      <div class="form-group col-lg-6 col-md-12">
        <input
          name="Email"
          v-model="formData.email"
          type="email"
          class="form-control"
          :placeholder="$t('FORMS.Placeholders.email')"
          required
        />
      </div>
      <div class="form-group col-12">
        <textarea
          name="Notes"
          v-model="formData.message"
          class="form-control"
          :placeholder="$t('FORMS.Placeholders.message')"
          required
        ></textarea>
      </div>
    </div>
    <button type="submit" class="btn submit-btn">{{$t('BUTTONS.send')}}</button>
  </form>
</template>

<script setup>
  const { $axiosRequest } = useNuxtApp();
  const { t } = useI18n();
  const showPopup = ref(false);
  const popupMessage = ref('');
  const popupType = ref('success');

  const formData = reactive({
    first_name: '',
    last_name: '',
    phone: '',
    email: '',
    message: ''
  });

  const validateForm = () => {
    if (!formData.first_name || !formData.last_name || !formData.phone || !formData.email || !formData.message) {
      popupType.value = 'error';
      popupMessage.value = t('MESSAGES.validationAllFieldsRequired');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      popupType.value = 'error';
      popupMessage.value = t('MESSAGES.validationInvalidEmail');
      return false;
    }
    if (!/^\d{12}$/.test(formData.phone)) {
      popupType.value = 'error';
      popupMessage.value = t('MESSAGES.validationInvalidPhone');
      return false;
    }
    return true;
  };

  const sendMessage = async () => {
    if (!validateForm()) {
      showPopup.value = true;
      setTimeout(() => {
        showPopup.value = false;
      }, 3000);
      return;
    }

    try {
      const response = await $axiosRequest.post('contacts', formData);
      popupType.value = 'success';
      popupMessage.value = response.data.message || t('MESSAGES.success');
    } catch (error) {
      popupType.value = 'error';
      popupMessage.value = error?.response?.data?.message || t('MESSAGES.failed');
    } finally {
      showPopup.value = true;
      setTimeout(() => {
        showPopup.value = false;
      }, 3000);
    }
  };
</script>


<style lang="scss" scoped>
  .popup {
    position: fixed;
    top: 1.5rem;
    left: 50%;
    transform: translateX(-50%);
    z-index: 99999;
    border-radius: 1rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    animation: fadeInOut 3s ease forwards;

    p {
      padding: 0.25rem 1rem;
      margin: 0;
      color: #FFF;
      font-weight: 500;
    }

    &.success {
      background-color: #36d399;
    }

    &.error {
      background-color: #f56565;
    }
  }

  @keyframes fadeInOut {
    0% {
      opacity: 0;
      transform: translate(-50%, -10px);
    }
    10% {
      opacity: 1;
      transform: translate(-50%, 0);
    }
    90% {
      opacity: 1;
      transform: translate(-50%, 0);
    }
    100% {
      opacity: 0;
      transform: translate(-50%, -10px);
    }
  }
</style>
