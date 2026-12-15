<template>
  <div class="legal-page-wrapper">
    <header class="subpage-header">
      <Navbar />
    </header>

    <main class="container legal-main">
      <section class="legal-section">
        <div class="section-title--container" data-aos="fade-up">
          <h1 class="section-title">{{ title }}</h1>
        </div>

        <div class="legal-meta" data-aos="fade-up" data-aos-delay="100">
          <span class="legal-badge">
            <i :class="iconClass"></i>
            {{ subtitle }}
          </span>
          <span class="legal-updated">{{ lastUpdated }}</span>
        </div>

        <div class="legal-card" data-aos="fade-up" data-aos-delay="150">
          <p class="legal-intro">
            <BrandText :text="intro" />
          </p>

          <div class="legal-blocks">
            <article
              v-for="(item, idx) in sections"
              :key="idx"
              class="legal-block"
            >
              <h2 class="legal-block-title">
                <span class="block-index">{{ idx + 1 }}</span>
                {{ item.heading }}
              </h2>
              <p class="legal-block-body">{{ item.body }}</p>
            </article>
          </div>

          <div class="legal-actions">
            <NuxtLink :to="localePath('/')" class="btn back-btn">
              <i class="fa-solid fa-house"></i>
              <span>{{ backLabel }}</span>
            </NuxtLink>
            <NuxtLink :to="localePath(otherPagePath)" class="btn-outline-salon">
              <span>{{ otherPageLabel }}</span>
            </NuxtLink>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
  const localePath = useLocalePath();

  defineProps({
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    lastUpdated: { type: String, required: true },
    intro: { type: String, required: true },
    sections: { type: Array, required: true },
    iconClass: { type: String, default: 'fa-solid fa-shield-halved' },
    backLabel: { type: String, required: true },
    otherPagePath: { type: String, required: true },
    otherPageLabel: { type: String, required: true },
  });
</script>

<style lang="scss" scoped>
  .subpage-header {
    background-color: rgba(251, 235, 229, 0.45);
    min-block-size: auto;
  }

  .legal-main {
    padding-block: 1rem 3rem;
  }

  .legal-section {
    margin-block: 2.5rem 4rem;

    .section-title--container {
      margin-block-end: 2.5rem;
    }
  }

  .legal-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
    max-inline-size: 920px;
    margin-inline: auto;
    margin-block-end: 1.5rem;
  }

  .legal-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    background: rgba(130, 129, 248, 0.1);
    color: #8281f8;
    padding: 0.45rem 1.1rem;
    border-radius: 50px;
    font-weight: 600;
    font-size: 0.95rem;
  }

  .legal-updated {
    color: #6b7280;
    font-size: 0.9rem;
    font-weight: 500;
  }

  .legal-card {
    max-inline-size: 920px;
    margin-inline: auto;
    background: #ffffff;
    border-radius: 2rem;
    padding: 2.5rem;
    border: 1px solid rgba(130, 129, 248, 0.14);
    box-shadow: 0 16px 40px rgba(130, 129, 248, 0.08);

    @media (max-width: 767px) {
      padding: 1.5rem 1.25rem;
      border-radius: 1.5rem;
    }
  }

  .legal-intro {
    font-size: 1.05rem;
    line-height: 2;
    color: #374151;
    padding-block-end: 1.5rem;
    margin-block-end: 2rem;
    border-bottom: 1px solid rgba(130, 129, 248, 0.14);
  }

  .legal-blocks {
    display: flex;
    flex-direction: column;
    gap: 1.75rem;
  }

  .legal-block {
    padding: 1.25rem 1.5rem;
    border-radius: 1.25rem;
    background: rgba(251, 235, 229, 0.25);
    border: 1px solid rgba(236, 142, 108, 0.15);
    transition: transform 0.25s ease, box-shadow 0.25s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(236, 142, 108, 0.1);
    }
  }

  .legal-block-title {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-size: 1.15rem;
    font-weight: 700;
    color: #212121;
    margin-block-end: 0.6rem;

    .block-index {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 1.9rem;
      height: 1.9rem;
      border-radius: 50%;
      background: linear-gradient(135deg, #8281f8, #ec8e6c);
      color: #ffffff;
      font-size: 0.9rem;
      flex-shrink: 0;
    }
  }

  .legal-block-body {
    font-size: 0.98rem;
    line-height: 2;
    color: #4b5563;
    margin: 0;
  }

  .legal-actions {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 1rem;
    margin-block-start: 2.5rem;
    padding-block-start: 1.5rem;
    border-top: 1px solid rgba(130, 129, 248, 0.14);

    .back-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.6rem;
      font-size: 1rem;
    }

    .btn-outline-salon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.75rem 1.5rem;
      border-radius: 12px;
      border: 2px solid #8281f8;
      color: #8281f8;
      font-weight: 700;
      font-size: 1rem;
      text-decoration: none;
      transition: all 0.3s ease;

      &:hover {
        background-color: #8281f8;
        color: #ffffff;
      }
    }
  }
</style>
