<template>
  <span>
    <template v-for="(part, idx) in parts" :key="idx">
      <span v-if="part.isBrand" class="brand-word">{{ part.value }}</span>
      <template v-else>{{ part.value }}</template>
    </template>
  </span>
</template>

<script setup>
  const props = defineProps({
    text: {
      type: String,
      default: '',
    },
  });

  const parts = computed(() => {
    const value = props.text || '';
    if (!value) return [];

    // Match standalone "صالون" (not "صالونات") or "Salon"
    const regex = /(صالون(?![\u0621-\u064A])|\bSalon\b)/g;
    const result = [];
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(value)) !== null) {
      if (match.index > lastIndex) {
        result.push({ value: value.slice(lastIndex, match.index), isBrand: false });
      }
      result.push({ value: match[0], isBrand: true });
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < value.length) {
      result.push({ value: value.slice(lastIndex), isBrand: false });
    }

    return result;
  });
</script>
