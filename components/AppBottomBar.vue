  
  <script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Phone as LucidePhone, MessageSquare as LucideMessageSquare } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  popupOpen: {
    type: Boolean,
    default: false,
  },
  menuOpen: {
    type: Boolean,
    default: false,
  },
})

const { t } = useI18n()

const telLink = 'tel:+306973858321'
const emit = defineEmits(['contact'])

const openAppointment = () => {
  emit('contact')
}

const isFooterVisible = ref(false)
let footerObserver = null

onMounted(() => {
  const footer = document.querySelector('footer')
  if (!footer) return
  footerObserver = new window.IntersectionObserver(
    ([entry]) => {
      isFooterVisible.value = entry.isIntersecting
    },
    { threshold: 0.1 }
  )
  footerObserver.observe(footer)
})

onBeforeUnmount(() => {
  footerObserver?.disconnect()
})
</script>

<template>
  <nav
    v-if="!props.popupOpen && !props.menuOpen"
    class="bottom-bar"
    :style="{ transform: isFooterVisible ? 'translateY(100%)' : 'translateY(0)' }"
  >
    <a :href="telLink" class="bar-btn" :aria-label="t('header.aria.call')">
      <span class="bar-btn__icon">
        <LucidePhone :size="28" />
      </span>
    </a>
    <button class="bar-btn" @click="openAppointment" :aria-label="t('common.buttons.requestAppointment')">
      <span class="bar-btn__icon">
        <LucideMessageSquare :size="28" />
      </span>
    </button>
  </nav>
</template>

  
  <style>
  .bottom-bar {
    position: fixed; 
    bottom: 0; 
    left: 0; 
    right: 0;
    display: flex; 
    justify-content: space-around; 
    align-items: center;
    background: var(--theme-soft, linear-gradient(135deg, #ffffff 0%, #f8fafc 100%));
    border-top: 1px solid rgba(0, 0, 0, 0.08); 
    z-index: 10000;
    height: 60px; 
    box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.1);
    animation: slide-up 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    transition: transform 0.3s ease;
    backdrop-filter: blur(10px);
  }
  
  .bar-btn {
    flex: 1; 
    display: flex; 
    justify-content: center; 
    align-items: center;
    background: none; 
    border: none; 
    height: 100%;
    font-size: 1.5rem; 
    color: var(--theme-link, #1179bf);
    transition: all 0.2s ease;
    position: relative;
    overflow: hidden;
  }

  .bar-btn svg {
    position: relative;
    z-index: 2;
  }

  .bar-btn__icon {
    position: relative;
    z-index: 2;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    animation: bottom-bar-bounce 3s ease-in-out infinite;
    transform-origin: center bottom;
  }
  
  .bar-btn::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    background: rgba(17, 121, 191, 0.1);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    transition: width 0.3s ease, height 0.3s ease;
    z-index: 0;
  }

  .bar-btn:nth-child(2) .bar-btn__icon {
    animation-delay: 0.15s;
  }
  
  .bar-btn:hover::before,
  .bar-btn:active::before {
    width: 60px;
    height: 60px;
  }
  
  .bar-btn:hover {
    color: var(--theme-link, #0c5a8a);
    transform: scale(1.05);
  }
  
  .bar-btn:active { 
    background: rgba(17, 121, 191, 0.1); 
    transform: scale(0.95);
  }
  
  @media (min-width: 1025px) {
    .bottom-bar { display: none; }
  }
  
  @media (max-width: 768px) {
    .bottom-bar {
      height: 65px;
      padding: 0 16px;
    }
    
    .bar-btn {
      font-size: 1.4rem;
      min-height: 44px;
    }
  }
  
  @media (max-width: 480px) {
    .bottom-bar {
      height: 60px;
      padding: 0 12px;
    }
    
    .bar-btn {
      font-size: 1.3rem;
    }
  }
  
  @keyframes slide-up { 
    from { 
      transform: translateY(100%); 
      opacity: 0;
    } 
    to { 
      transform: translateY(0); 
      opacity: 1;
    } 
  }

  @keyframes bottom-bar-bounce {
    0%,
    16%,
    100% {
      transform: translateY(0);
    }

    5% {
      transform: translateY(-8px);
    }

    10% {
      transform: translateY(-2px);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .bar-btn__icon {
      animation: none;
    }
  }
  </style>
  
