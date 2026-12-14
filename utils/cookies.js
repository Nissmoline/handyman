import { readPreference, writePreference } from './storage.js'

export const CookieManager = {
  hasConsent() {
    const consent = readPreference('cookie_consent')
    return consent === 'all'
  },

  setConsent() {
    writePreference('cookie_consent', 'all')
    writePreference('cookie_consent_date', new Date().toISOString())
    this.enableAnalytics()
  },

  enableAnalytics() {
    if (window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted',
        ad_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted',
      })
    }

    if (window.dataLayer) {
      window.dataLayer.push({
        event: 'cookie_consent_granted',
      })
    }
  },

  disableAnalytics() {
    if (window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      })
    }
  },

  getConsentDate() {
    return readPreference('cookie_consent_date')
  },

  clearConsent() {
    writePreference('cookie_consent', null)
    writePreference('cookie_consent_date', null)
    this.disableAnalytics()
  },

  shouldShowBanner() {
    return !this.hasConsent()
  },
}

export default CookieManager
