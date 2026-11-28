import { AdPlacement, NATIVE_ADS_CATALOG, NativeAd } from '../data/adsData';

const ADS_INVENTORY_KEY = 'naricare_ads_inventory_v1';
const METRICS_STORAGE_KEY = 'naricare_ad_metrics_v1';

export interface AdMetric {
  impressions: number;
  clicks: number;
}

export interface ManagedAd extends NativeAd {
  status: 'active' | 'paused';
  createdAt: string;
}

type Listener = () => void;

class AdService {
  private listeners: Set<Listener> = new Set();

  private notify() {
    this.listeners.forEach((fn) => fn());
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getAds(): ManagedAd[] {
    try {
      const raw = localStorage.getItem(ADS_INVENTORY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ManagedAd[];
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Fallback to default catalog
    }

    const seeded: ManagedAd[] = NATIVE_ADS_CATALOG.map((ad) => ({
      ...ad,
      status: ad.status || 'active',
      createdAt: ad.createdAt || new Date().toISOString(),
    }));
    this.saveAds(seeded);
    return seeded;
  }

  private saveAds(ads: ManagedAd[]) {
    try {
      localStorage.setItem(ADS_INVENTORY_KEY, JSON.stringify(ads));
    } catch {
      // Ignore storage errors
    }
    this.notify();
  }

  public getActiveAdForPlacement(placement: AdPlacement): ManagedAd | undefined {
    const ads = this.getAds();
    return ads.find((ad) => ad.placement === placement && ad.status === 'active');
  }

  public addAd(newAd: Omit<ManagedAd, 'id' | 'createdAt'>): ManagedAd {
    const ads = this.getAds();
    const created: ManagedAd = {
      ...newAd,
      id: `ad-${newAd.placement}-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    // Prepend so newly published ad takes priority for its placement
    this.saveAds([created, ...ads]);
    return created;
  }

  public updateAd(id: string, patch: Partial<ManagedAd>) {
    const ads = this.getAds();
    const updated = ads.map((ad) => (ad.id === id ? { ...ad, ...patch } : ad));
    this.saveAds(updated);
  }

  public toggleAdStatus(id: string) {
    const ads = this.getAds();
    const updated = ads.map((ad) =>
      ad.id === id
        ? { ...ad, status: ad.status === 'active' ? ('paused' as const) : ('active' as const) }
        : ad
    );
    this.saveAds(updated);
  }

  public deleteAd(id: string) {
    const ads = this.getAds().filter((ad) => ad.id !== id);
    this.saveAds(ads);
  }

  public resetDefaultAds() {
    const seeded: ManagedAd[] = NATIVE_ADS_CATALOG.map((ad) => ({
      ...ad,
      status: 'active',
      createdAt: new Date().toISOString(),
    }));
    this.saveAds(seeded);
  }

  public getMetrics(): Record<string, AdMetric> {
    try {
      const raw = localStorage.getItem(METRICS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  public recordEvent(adId: string, type: 'impressions' | 'clicks') {
    try {
      const metrics = this.getMetrics();
      if (!metrics[adId]) {
        metrics[adId] = { impressions: 0, clicks: 0 };
      }
      metrics[adId][type] += 1;
      localStorage.setItem(METRICS_STORAGE_KEY, JSON.stringify(metrics));
      this.notify();
    } catch {
      // Ignore storage errors
    }
  }

  public resetMetrics() {
    try {
      localStorage.removeItem(METRICS_STORAGE_KEY);
    } catch {
      // Ignore
    }
    this.notify();
  }
}

export const adService = new AdService();
