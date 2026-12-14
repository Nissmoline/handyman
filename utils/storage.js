// Some private browsing settings deny even reading window.localStorage.
export const readPreference = (key) => {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

export const writePreference = (key, value) => {
  try {
    if (value === null) window.localStorage.removeItem(key)
    else window.localStorage.setItem(key, value)
  } catch {
    // Keep the active page usable without persisting the preference.
  }
}
