import React, { useState, useEffect } from 'react';
import { ExternalLink, HelpCircle, X, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { AdPlacement, NativeAd } from '../../data/adsData';
import { adService, ManagedAd } from '../../services/adService';

interface NativeAdCardProps {
  placement?: AdPlacement;
  previewAd?: NativeAd;
  className?: string;
}

const DISMISSED_STORAGE_KEY = 'naricare_dismissed_ads_session';

function getDismissedAds(): string[] {
  try {
    const raw = sessionStorage.getItem(DISMISSED_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function persistDismissedAd(adId: string) {
  try {
    const current = getDismissedAds();
    if (!current.includes(adId)) {
      sessionStorage.setItem(DISMISSED_STORAGE_KEY, JSON.stringify([...current, adId]));
    }
  } catch {
    // Ignore storage errors gracefully
  }
}

const ACCENT_MAP: Record<
  NativeAd['accentColor'],
  {
    border: string;
    badge: string;
    iconBg: string;
    cta: string;
  }
> = {
  rose: {
    border: 'border-rose-200/60 hover:border-rose-300/80',
    badge: 'bg-rose-50/90 text-rose-700 border-rose-200/70',
    iconBg: 'bg-rose-50 border-rose-100',
    cta: 'text-rose-700 bg-rose-50 hover:bg-rose-100 border-rose-200/70',
  },
  teal: {
    border: 'border-teal-200/60 hover:border-teal-300/80',
    badge: 'bg-teal-50/90 text-teal-700 border-teal-200/70',
    iconBg: 'bg-teal-50 border-teal-100',
    cta: 'text-teal-700 bg-teal-50 hover:bg-teal-100 border-teal-200/70',
  },
  purple: {
    border: 'border-purple-200/60 hover:border-purple-300/80',
    badge: 'bg-purple-50/90 text-purple-700 border-purple-200/70',
    iconBg: 'bg-purple-50 border-purple-100',
    cta: 'text-purple-700 bg-purple-50 hover:bg-purple-100 border-purple-200/70',
  },
  amber: {
    border: 'border-amber-200/60 hover:border-amber-300/80',
    badge: 'bg-amber-50/90 text-amber-800 border-amber-200/70',
    iconBg: 'bg-amber-50 border-amber-100',
    cta: 'text-amber-800 bg-amber-50 hover:bg-amber-100 border-amber-200/70',
  },
  indigo: {
    border: 'border-indigo-200/60 hover:border-indigo-300/80',
    badge: 'bg-indigo-50/90 text-indigo-700 border-indigo-200/70',
    iconBg: 'bg-indigo-50 border-indigo-100',
    cta: 'text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border-indigo-200/70',
  },
};

/**
 * ChatGPT-inspired non-intrusive inline sponsored card.
 * Lives naturally inside the page scroll flow — never a popup, modal, or sticky overlay.
 * Syncs live with Admin Dashboard changes via adService.
 */
export const NativeAdCard: React.FC<NativeAdCardProps> = ({
  placement,
  previewAd,
  className = '',
}) => {
  const { language } = useLanguage();

  const [liveAd, setLiveAd] = useState<ManagedAd | undefined>(() =>
    placement ? adService.getActiveAdForPlacement(placement) : undefined
  );
  const [dismissedIds, setDismissedIds] = useState<string[]>(() => getDismissedAds());
  const [showWhyInfo, setShowWhyInfo] = useState(false);

  useEffect(() => {
    if (previewAd || !placement) return;
    setLiveAd(adService.getActiveAdForPlacement(placement));
    const unsubscribe = adService.subscribe(() => {
      setLiveAd(adService.getActiveAdForPlacement(placement));
    });
    return unsubscribe;
  }, [placement, previewAd]);

  const ad = previewAd || liveAd;
  const isDismissed = !previewAd && (!ad || dismissedIds.includes(ad.id));

  useEffect(() => {
    if (!previewAd && ad && !isDismissed) {
      adService.recordEvent(ad.id, 'impressions');
    }
    // Only record impression when the rendered ad ID changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ad?.id, isDismissed, previewAd]);

  if (!ad || isDismissed) {
    return null;
  }

  const accent = ACCENT_MAP[ad.accentColor] || ACCENT_MAP.rose;

  const handleDismiss = () => {
    if (previewAd) return;
    persistDismissedAd(ad.id);
    setDismissedIds(getDismissedAds());
  };

  const handleCtaClick = () => {
    if (previewAd) return;
    adService.recordEvent(ad.id, 'clicks');
  };

  return (
    <aside
      aria-label={language === 'bn' ? 'স্পন্সরড পরামর্শ' : 'Sponsored suggestion'}
      className={`w-full rounded-2xl bg-white/75 backdrop-blur-sm border ${accent.border} px-4 py-3.5 sm:px-5 sm:py-4 transition-all shadow-2xs ${className}`}
    >
      {/* Top Disclosure Row (ChatGPT-style low-key header) */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100/90 px-2 py-0.5 rounded-md border border-slate-200/70">
            {language === 'bn' ? 'স্পন্সরড' : 'Sponsored'}
          </span>
          <span className="text-[11px] font-medium text-slate-400">
            {ad.sponsorName} · {ad.sponsorDomain}
          </span>
          <span
            className={`hidden sm:inline-block text-[10px] font-semibold px-2 py-0.5 rounded-md border ${accent.badge}`}
          >
            {language === 'bn' ? ad.badgeBn : ad.badgeEn}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setShowWhyInfo((prev) => !prev)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100/80 transition-colors cursor-pointer"
            title={language === 'bn' ? 'কেন এই বিজ্ঞাপন দেখছেন?' : 'Why am I seeing this?'}
            aria-label={language === 'bn' ? 'কেন এই বিজ্ঞাপন দেখছেন?' : 'Why am I seeing this?'}
          >
            <HelpCircle className="w-3.5 h-3.5" />
          </button>
          {!previewAd && (
            <button
              type="button"
              onClick={handleDismiss}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100/80 transition-colors cursor-pointer"
              title={language === 'bn' ? 'লুকান' : 'Hide this ad'}
              aria-label={language === 'bn' ? 'লুকান' : 'Hide this ad'}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Content Row: Icon + Copy + Compact CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div
            className={`w-10 h-10 rounded-xl border ${accent.iconBg} flex items-center justify-center text-xl shrink-0 select-none`}
          >
            {ad.emoji}
          </div>
          <div className="space-y-0.5 min-w-0">
            <h4 className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">
              {language === 'bn' ? ad.titleBn : ad.titleEn}
            </h4>
            <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed line-clamp-2">
              {language === 'bn' ? ad.descriptionBn : ad.descriptionEn}
            </p>
          </div>
        </div>

        <a
          href={ad.ctaUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleCtaClick}
          className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors shrink-0 self-start sm:self-center ${accent.cta}`}
        >
          <span>{language === 'bn' ? ad.ctaLabelBn : ad.ctaLabelEn}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Expandable Privacy & Context Transparency Note */}
      {showWhyInfo && (
        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-start gap-2 text-[11px] text-slate-500 animate-in fade-in duration-150">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            {language === 'bn' ? ad.contextReasonBn : ad.contextReasonEn}
          </p>
        </div>
      )}
    </aside>
  );
};
