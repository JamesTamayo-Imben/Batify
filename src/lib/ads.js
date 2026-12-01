// AdSense ad-unit IDs (create display units in AdSense, put the IDs in .env.local).
export const SLOTS = {
  home: import.meta.env.VITE_ADSENSE_SLOT_HOME || '',
  create: import.meta.env.VITE_ADSENSE_SLOT_CREATE || '',
  public: import.meta.env.VITE_ADSENSE_SLOT_PUBLIC || '',
}

export const AADS_ZONES = {
  home: import.meta.env.VITE_AADS_ZONE_HOME || '',
  create: import.meta.env.VITE_AADS_ZONE_CREATE || '',
  public: import.meta.env.VITE_AADS_ZONE_PUBLIC || '',
  editEntry: import.meta.env.VITE_AADS_ZONE_EDIT || '',
  history: import.meta.env.VITE_AADS_ZONE_HISTORY || '',
}
