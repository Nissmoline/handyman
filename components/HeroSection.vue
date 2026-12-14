<script setup>
import { inject, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { CalendarDays, Phone, PlugZap, PowerOff, ToggleLeft, Zap } from 'lucide-vue-next'

const openAppointmentPopup = inject('openAppointmentPopup')
const { t, tm } = useI18n()

const toStringArray = (value) => (Array.isArray(value) ? value : [])

const heroSlides = computed(() => {
  const slides = tm('hero.slides')
  if (Array.isArray(slides) && slides.length) {
    return slides.filter((slide) => slide.path === '/electrician').slice(0, 1)
  }

  return [
    {
      serviceLabel: t('header.servicesMenu.electrician'),
      title: {
        main: t('hero.title.main'),
        highlight: t('hero.title.highlight'),
      },
      description: toStringArray(tm('hero.description')),
      bullets: toStringArray(tm('hero.bullets')),
      image: '/heromain.png',
      alt: t('hero.alt'),
    },
  ]
})
const offerFeatures = computed(() => toStringArray(tm('hero.offer.features')))
const mobileServices = [
  { icon: ToggleLeft, label: 'hero.mobile.tripping' },
  { icon: PlugZap, label: 'hero.mobile.leakage' },
  { icon: PowerOff, label: 'hero.mobile.outages' },
]

const phoneNumberUrl = 'tel:+306973858321'

const triggerConversion = (url) => {
  if (typeof window === 'undefined') {
    return
  }
  let fallbackTimer = null

  if (typeof url === 'string') {
    fallbackTimer = window.setTimeout(() => {
      window.location.href = url
    }, 700)
  }

  const eventFn = window.gtagSendEvent
  if (typeof eventFn === 'function') {
    eventFn(url)
  }

  const conversionFn = window.gtag_report_conversion
  if (typeof conversionFn === 'function') {
    conversionFn(url)
  }

  if (!eventFn && !conversionFn && fallbackTimer) {
    window.clearTimeout(fallbackTimer)
    window.location.href = url
  }
}

const handleCallClick = () => {
  triggerConversion(phoneNumberUrl)
}

const handleBookClick = () => {
  triggerConversion()
  if (typeof openAppointmentPopup === 'function') {
    openAppointmentPopup()
  }
}

</script>

<template>
  <section class="hero-root">
    <div class="hero-main">
      <div
        class="hero-carousel"
      >
        <div class="hero-track">
          <div
            v-for="(slide, slideIndex) in heroSlides"
            :key="slide.serviceLabel || slideIndex"
            class="hero-content hero-slide"

          >
            <div class="hero-left">
              <h1 class="hero-title">
                <span class="desktop-title">
                  {{ slide.title?.main }}<br /><span>{{ slide.title?.highlight }}</span>
                </span>
                <span class="mobile-title">
                  <Zap aria-hidden="true" fill="currentColor" />
                  {{ slide.serviceLabel }} <strong>24/7</strong>
                </span>
              </h1>
              <div class="mobile-details">
                <strong class="mobile-emergency">{{ t('hero.mobile.emergency') }}</strong>
                <p>{{ t('hero.mobile.coverage') }}</p>
                <ul class="mobile-services">
                  <li v-for="service in mobileServices" :key="service.label">
                    <component :is="service.icon" :size="30" aria-hidden="true" />
                    <span>{{ t(service.label) }}</span>
                  </li>
                </ul>
              </div>
              <div class="hero-desc">
                <p
                  v-for="(paragraph, index) in toStringArray(slide.description)"
                  :key="`hero-desc-${slideIndex}-${index}`"
                  v-html="paragraph"
                />
                <ul v-if="toStringArray(slide.bullets).length" class="hero-desc-list">
                  <li
                    v-for="(point, index) in toStringArray(slide.bullets)"
                    :key="`hero-point-${slideIndex}-${index}`"
                  >
                    {{ point }}
                  </li>
                </ul>
              </div>

              <div class="hero-buttons">
                <a
                  href="tel:+306973858321"
                  class="btn btn-outline"
                  :aria-label="t('hero.buttons.callAria')"
                  @click.prevent="handleCallClick"
                >
                  <Phone aria-hidden="true" :size="21" />
                  {{ t('hero.buttons.call') }}
                </a>
                <button
                  class="btn btn-outline"
                  @click="handleBookClick"
                  type="button"
                  :aria-label="t('hero.buttons.bookAria')"
                >
                  <CalendarDays aria-hidden="true" :size="20" />
                  {{ t('hero.buttons.book') }}
                </button>
              </div>
            </div>
            <div class="hero-right">
              <router-link
                v-if="slide.path"
                :to="slide.path"
                class="hero-image-link"
                :aria-label="slide.serviceLabel || 'Open service page'"
              >
                <img
                  class="hero-slide-image"
                  :src="slide.image || '/heromain.png'"
                  :alt="slide.alt || t('hero.alt')"
                  width="624"
                  height="624"
                  decoding="async"
                  :loading="slideIndex === 0 ? 'eager' : 'lazy'"
                  :fetchpriority="slideIndex === 0 ? 'high' : 'auto'"
                />
              </router-link>
              <img
                v-else
                class="hero-slide-image"
                :src="slide.image || '/heromain.png'"
                :alt="slide.alt || t('hero.alt')"
                width="624"
                height="624"
                decoding="async"
                :loading="slideIndex === 0 ? 'eager' : 'lazy'"
                :fetchpriority="slideIndex === 0 ? 'high' : 'auto'"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="hero-offer">
      <div class="offer-main">
        {{ t('hero.offer.badge') }}
        <span>{{ t('hero.offer.highlight') }}</span>
        <small class="offer-note">{{ t('hero.offer.note') }}</small>
      </div>
      <div
        v-for="(feature, index) in offerFeatures"
        :key="'offer-feature-' + index"
        class="offer-icons"
      >
        <span class="offer-check">✔</span>
        {{ feature }}
      </div>
      <div class="offer-bottom">
        <button
          class="btn btn-outline"
          @click="handleBookClick"
          type="button"
          :aria-label="t('hero.offer.ctaAria')"
        >
          {{ t('hero.offer.cta') }}
        </button>
      </div>
    </div>
  </section>
</template>
<style scoped>
.hero-root {
  width: 100%;
  background: var(--color-background);
  min-height: auto;
  position: relative;
  overflow-x: hidden;
  padding-bottom: 32px;
}
.hero-main {
  width: 100vw;
  background: #044877;
  display: flex;
  justify-content: center;
}
.hero-carousel {
  width: 100%;
  max-width: 1060px;
  overflow: hidden;
  position: relative;
  touch-action: pan-y;
}
.hero-track {
  display: flex;
  transition: transform 0.75s cubic-bezier(0.22, 0.61, 0.36, 1);
  will-change: transform;
}
.hero-slide {
  min-width: 100%;
  flex: 0 0 100%;
  max-width: 100%;
  margin: 0;
}
.hero-dots-main {
  margin-top: 0;
  padding-bottom: 20px;
  padding-top: 8px;
  display: flex;
  gap: 10px;
  justify-content: center;
  align-items: center;
}
.hero-nav {
  position: absolute;
  top: auto;
  bottom: 54px;
  transform: none;
  width: 36px;
  height: 36px;
  min-width: 36px;
  min-height: 36px;
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 50%;
  background: rgba(4, 72, 119, 0.55);
  color: #fff;
  font-size: 1.4rem;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 3;
}
.hero-nav:hover {
  background: rgba(255, 255, 255, 0.95);
  color: #044877;
}
.hero-nav--prev {
  left: 4px;
}
.hero-nav--next {
  right: 4px;
}
.hero-content {
  max-width: 1060px;
  width: 100%;
  display: flex;
  align-items: stretch;
  padding: 64px 40px 72px 40px;
  margin: 0 auto;
  box-sizing: border-box;
}
.hero-left {
  flex: 2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: #fff;
  padding-top: 8px;
}
.hero-title {
  font-size: 2.65rem;
  font-weight: 700;
  margin: 0 0 24px 0;
  line-height: 1.08;
}
.desktop-title {
  font-weight: inherit;
}
.desktop-title span {
  font-weight: 700;
  font-size: 2.05rem;
  display: block;
  margin-top: 0.17em;
}
.mobile-title,
.mobile-details,
.hero-buttons svg {
  display: none;
}
.hero-desc {
  font-size: 1.13rem;
  margin-bottom: 34px;
  line-height: 1.43;
  font-weight: 400;
  letter-spacing: 0.005em;
}
.hero-desc-list {
  list-style: none;
  margin: 12px 0 0;
  padding: 0;
}
.hero-desc-list li {
  position: relative;
  padding-left: 18px;
  margin-bottom: 6px;
}
.hero-desc-list li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: #fff;
  font-size: 1.1em;
  line-height: 1;
}
.hero-buttons {
  display: flex;
  gap: 18px;
}
.hero-dot {
  width: 10px;
  height: 10px;
  min-width: 10px;
  min-height: 10px;
  max-width: 10px;
  max-height: 10px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  padding: 0;
  flex: 0 0 auto;
  display: block;
  opacity: 0.92;
}
.hero-dot--active {
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.28);
}
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  vertical-align: middle;
  text-decoration: none;
  min-width: 180px;
  padding: 12px 10px;
  border-radius: 5px;
  font-size: 1.07rem;
  border: 2px solid #fff;
  background: transparent;
  color: #fff;
  cursor: pointer;
  font-weight: 500;
  transition: 0.19s;
  letter-spacing: 0.01em;
  font-family: inherit;
  line-height: 1.1;
  box-sizing: border-box;
}

.btn-outline {
  background: transparent;
  border: 2px solid #fff;
}
.btn-outline:hover {
  background: #fff;
  color: #044877;
}
.hero-right {
  flex: 1;
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  min-width: 290px;
}
.hero-image-link {
  display: inline-flex;
  width: 100%;
  max-width: 624px;
  margin-left: 28px;
  margin-bottom: -12px;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 8px 22px rgba(7, 28, 46, 0.22);
  aspect-ratio: 1 / 1;
  align-items: stretch;
  justify-content: stretch;
}
.hero-right > .hero-slide-image {
  width: 100%;
  max-width: 624px;
  height: auto;
  aspect-ratio: 1 / 1;
  margin-left: 28px;
  margin-bottom: -12px;
  border-radius: 14px;
  object-fit: cover;
  object-position: center;
  box-shadow: 0 8px 22px rgba(7, 28, 46, 0.22);
  background: #d6e6f1;
  display: block;
  cursor: pointer;
}
.hero-right .hero-image-link > .hero-slide-image {
  width: 100%;
  height: 100%;
  max-width: none;
  min-width: 0;
  flex: 1 1 auto;
  object-fit: cover;
  object-position: center;
  display: block;
  background: #d6e6f1;
  image-rendering: auto;
}
.hero-right .hero-slide-image {
  cursor: pointer;
  image-rendering: auto;
}

/* RED OFFER */
.hero-offer {
  position: relative;
  z-index: 2;
  max-width: 770px;
  width: 88vw;
  margin: -60px auto 0 auto;
  background: #c1121c; 
  border-radius: 18px;
  box-shadow: 0 6px 30px 0 rgba(233,33,39,0.14);
  padding: 36px 32px 36px 32px;
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.offer-main {
  text-align: center;
  font-size: 1.36rem;
  font-weight: 700;
  margin-bottom: 2px;
  letter-spacing: 0.01em;
}
.offer-main span {
  display: block;
  font-weight: 900;
  color: #fff;
  font-size: 1.21em;
}
.offer-note {
  display: block;
  font-size: 0.875rem;
  font-weight: 400;
  text-transform: none;
  margin-top: 2px;
}
.offer-icons {
  font-size: 1.06rem;
  font-weight: 700;
  margin-top: 6px;
  margin-bottom: 2px;
  letter-spacing: 0.02em;
  display: flex;
  align-items: center;
  gap: 10px;
}
.offer-check {
  font-size: 1.19em;
  margin-right: 5px;
}
.offer-bottom {
  font-size: 1.11rem;
  margin-top: 6px;
  font-weight: 400;
  letter-spacing: 0.01em;
  width: 100%;
  display: flex;
  justify-content: center;
}
.offer-strong {
  font-weight: 700;
  color: #fff;
}
@media (max-width: 1060px) {
  .hero-content {
    max-width: 99vw;
    padding: 36px 6vw 80px 6vw;
  }
  .hero-offer {
    width: 80vw;
    max-width: 99vw;
    padding: 22px 4vw 12px 4vw;
  }
}

@media (max-width: 950px) {
  .hero-offer {
    margin: -38px auto 0 auto;
  }
}

@media (max-width: 768px), (max-width: 950px) and (max-height: 500px) {
  .hero-root {
    --electric-yellow: #ffcf34;
    padding: 0 0 32px;
  }
  .hero-content {
    max-width: 100%;
    flex-direction: column;
    padding: 0 0 64px;
    text-align: center;
  }
  .hero-right {
    order: -1;
    flex: none;
    width: 100%;
    min-width: 0;
    margin: 0;
  }
  .hero-image-link,
  .hero-right > .hero-slide-image {
    width: 100%;
    max-width: none;
    height: min(62vw, 310px);
    margin: 0;
    border-radius: 0;
    box-shadow: none;
    mask-image: linear-gradient(black 50%, transparent);
  }
  .hero-right .hero-slide-image,
  .hero-right .hero-image-link > .hero-slide-image {
    object-position: 50% 9%;
    border-radius: 0;
    box-shadow: none;
  }
  .hero-left {
    flex: none;
    width: 100%;
    max-width: 500px;
    margin: -38px auto 0;
    padding: 0 16px;
    position: relative;
    z-index: 1;
  }
  .desktop-title,
  .hero-desc {
    display: none;
  }
  .hero-left .hero-title {
    margin: 0;
  }
  .hero-title .mobile-title {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.22em;
    font-size: clamp(1.6rem, 8.3vw, 2.5rem);
    font-weight: 700;
    line-height: 1.15;
    margin: 0;
  }
  .mobile-title svg {
    width: 1em;
    height: 1em;
    color: var(--electric-yellow);
  }
  .mobile-title strong {
    color: var(--electric-yellow);
    font-weight: inherit;
  }
  .mobile-details {
    display: block;
  }
  .mobile-emergency {
    display: block;
    margin-top: 8px;
    font-size: clamp(0.94rem, 4.8vw, 1.35rem);
    font-weight: 700;
    line-height: 1.25;
    text-wrap: balance;
  }
  .mobile-details p {
    margin: 3px 0 0;
    font-size: clamp(0.88rem, 4vw, 1.1rem);
    line-height: 1.4;
  }
  .mobile-services {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    list-style: none;
    margin: clamp(12px, 8svh - 34px, 22px) 0;
    padding: 0;
  }
  .mobile-services li {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 7px;
    padding: 0 4px;
    font-size: clamp(0.8rem, 3.8vw, 1rem);
    line-height: 1.25;
    text-wrap: balance;
  }
  .mobile-services li + li {
    border-left: 1px solid rgb(255 255 255 / 28%);
  }
  .mobile-services svg {
    color: var(--electric-yellow);
  }
  .mobile-services span {
    max-width: 6.2em;
  }
  .hero-buttons {
    flex-direction: column;
    gap: 10px;
    align-items: center;
  }
  .hero-buttons .btn {
    gap: 10px;
    max-width: 370px;
    min-height: 50px;
    font-size: 1rem;
    border-radius: 10px;
  }
  .hero-buttons svg {
    display: block;
  }
  .hero-buttons a {
    color: #042e50;
    background: var(--electric-yellow);
    border-color: var(--electric-yellow);
  }
  .hero-buttons a:hover {
    background: #ffdc65;
    border-color: #ffdc65;
  }
  .hero-dots-main {
    margin-top: 6px;
    padding-bottom: 14px;
    gap: 9px;
  }
  .hero-nav {
    display: none;
  }
  .btn {
    width: 100%;
    max-width: 280px;
    padding: 14px 20px;
    font-size: 1rem;
    border-radius: 8px;
    font-weight: 600;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
  .offer-main {
    font-size: 1.1rem;
    margin-bottom: 8px;
  }
  .offer-note {
    margin-top: 4px;
  }
  .offer-icons {
    font-size: 0.95rem;
    margin: 12px 0;
    text-align: center;
  }
  .offer-bottom {
    width: 100%;
    display: flex;
    justify-content: center;
  }
  .offer-bottom .btn {
    width: 100%;
    margin-top: 8px;
  }
}
@media (max-width: 519px) and (max-height: 610px) {
  .hero-image-link,
  .hero-right > .hero-slide-image {
    height: clamp(165px, 100svh - 365px, 60vw);
  }
  .hero-title .mobile-title {
    font-size: min(8.3vw, 1.85rem);
  }
  .mobile-emergency {
    font-size: min(4.8vw, 1.06rem);
    margin-top: 5px;
  }
  .mobile-services {
    margin: 10px 0;
  }
  .mobile-services li {
    font-size: min(3.9vw, 0.88rem);
    gap: 4px;
  }
  .hero-buttons .btn {
    min-height: 45px;
    padding-block: 9px;
  }
}
@media (min-width: 520px) and (max-width: 950px) and (max-height: 500px) {
  .hero-content {
    flex-direction: row;
    align-items: center;
    padding-bottom: 48px;
  }
  .hero-right {
    flex: 1;
  }
  .hero-image-link,
  .hero-right > .hero-slide-image {
    height: clamp(190px, 100svh - 130px, 320px);
    mask-image: linear-gradient(to right, black 68%, transparent);
  }
  .hero-left {
    width: 65%;
    padding: 6px 16px 6px 0;
    margin: 0;
  }
  .hero-title .mobile-title {
    font-size: min(5vw, 2.25rem);
  }
  .mobile-emergency {
    margin-top: 3px;
    font-size: min(3vw, 1.1rem);
  }
  .mobile-details p {
    font-size: 1rem;
  }
  .mobile-services {
    margin: clamp(6px, 15svh - 42px, 16px) 0;
  }
  .mobile-services li {
    font-size: 0.875rem;
  }
  .hero-buttons {
    flex-direction: row;
    justify-content: center;
  }
  .hero-buttons .btn {
    min-width: 0;
    min-height: 46px;
    gap: 6px;
    padding: 8px 4px;
    font-size: clamp(0.75rem, 2.1vw, 0.94rem);
  }
}
@media (min-width: 520px) and (max-width: 950px) and (max-height: 350px) {
  .mobile-details p {
    display: none;
  }
  .mobile-services svg {
    width: 22px;
    height: 22px;
  }
  .mobile-services li {
    gap: 2px;
  }
  .hero-buttons svg {
    display: none;
  }
}
@media (max-width: 500px) {
  .hero-content {
    padding-bottom: 54px;
  }
  .hero-offer {
    margin: -30px 12px 0;
    padding: 16px 12px;
    border-radius: 12px;
    width: calc(100% - 24px);
    align-items: center;
  }
  .offer-icons {
    text-align: center;
  }
  .offer-bottom {
    width: 100%;
    display: flex;
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .hero-root {
    padding-top: 4px;
  }
  .hero-offer {
    margin: -25px 8px 0;
    padding: 14px 10px;
    width: calc(100% - 16px);
    align-items: center;
  }
  .offer-main {
    font-size: 1rem;
  }
  .offer-note {
    font-size: 0.8rem;
  }
  .offer-icons {
    font-size: 0.85rem;
    text-align: center;
  }
  .offer-bottom {
    width: 100%;
    display: flex;
    justify-content: center;
  }
  .hero-dots-main {
    margin-top: 4px;
    padding-bottom: 12px;
  }
  .hero-dot {
    width: 9px;
    height: 9px;
    min-width: 9px;
    min-height: 9px;
    max-width: 9px;
    max-height: 9px;
  }
  .hero-nav {
    display: none;
  }
}
</style>



