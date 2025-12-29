async function collectDeviceInfo() {
  return {
    network: {
      online: navigator.onLine,
      connection: navigator.connection?.effectiveType || "unknown"
    },
    device: {
      platform: navigator.platform,
      cores: navigator.hardwareConcurrency,
      memory: navigator.deviceMemory || "unknown"
    },
    screen: {
      width: screen.width,
      height: screen.height,
      pixelRatio: window.devicePixelRatio
    },
    browser: {
      userAgent: navigator.userAgent,
      language: navigator.language,
      cookiesEnabled: navigator.cookieEnabled
    },
    misc: {
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      localTime: new Date().toISOString()
    }
  };
}