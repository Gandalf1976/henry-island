import confetti from 'canvas-confetti';
import { AVATAR_ROSTER } from '../data/avatars';
import { familyStore } from '../state/familyStore';
import { soundAudio } from '../utils/audio';
import { getTodayDateKey } from '../utils/dailyClock';

/**
 * Returns true on 25th December (any year), or when `?christmas=1` is present
 * in the URL for previewing the Christmas Day splash screen.
 */
export function isChristmasDay(): boolean {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('christmas') === '1') return true;
  }
  return getTodayDateKey().endsWith('-12-25');
}

export class ChristmasSplashModal {
  private overlay: HTMLElement | null = null;
  private onCloseCallback?: () => void;
  private keydownHandler?: (e: KeyboardEvent) => void;
  private unsubscribeStore?: () => void;
  private fireworksInterval: number | null = null;

  constructor(onClose?: () => void) {
    this.onCloseCallback = onClose;
  }

  public show(): void {
    if (this.overlay) this.close();

    const modal = document.createElement('div');
    modal.id = 'christmas-splash-modal';
    modal.className =
      'fixed inset-0 z-[60] flex items-center justify-center p-4 bg-gradient-to-b from-red-950/95 via-slate-950/95 to-emerald-950/95 backdrop-blur-md animate-fadeIn overflow-y-auto';

    modal.innerHTML = `
      <style>
        @keyframes rudolphGlow {
          0%, 100% { filter: drop-shadow(0 0 6px #ef4444) drop-shadow(0 0 14px #f87171); transform: scale(1); }
          50% { filter: drop-shadow(0 0 14px #ef4444) drop-shadow(0 0 26px #fca5a5); transform: scale(1.12); }
        }
        @keyframes gentleFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes winnerShimmer {
          0%, 100% { box-shadow: 0 0 18px rgba(250, 204, 21, 0.35), inset 0 0 12px rgba(250, 204, 21, 0.15); }
          50% { box-shadow: 0 0 34px rgba(250, 204, 21, 0.75), inset 0 0 20px rgba(250, 204, 21, 0.3); }
        }
        .rudolph-nose {
          transform-box: fill-box;
          transform-origin: center;
          animation: rudolphGlow 1.5s ease-in-out infinite;
        }
        .christmas-float {
          animation: gentleFloat 3s ease-in-out infinite;
        }
        .winner-shimmer {
          animation: winnerShimmer 2s ease-in-out infinite;
        }
      </style>

      <div class="relative w-full max-w-xl bg-gradient-to-b from-red-900/90 via-slate-900/95 to-emerald-950/95 border-4 border-amber-400 rounded-3xl p-5 sm:p-7 text-white shadow-2xl text-center overflow-hidden my-auto">
        <!-- Decorative Festive Corner Twinkles -->
        <div class="pointer-events-none select-none absolute top-3 left-4 text-2xl animate-pulse">✨</div>
        <div class="pointer-events-none select-none absolute top-3 right-4 text-2xl animate-pulse">❄️</div>
        <div class="pointer-events-none select-none absolute bottom-3 left-4 text-2xl animate-pulse">🎄</div>
        <div class="pointer-events-none select-none absolute bottom-3 right-4 text-2xl animate-pulse">🎁</div>

        <!-- Speech Bubble -->
        <div class="relative inline-block bg-white text-slate-900 rounded-3xl px-5 py-3.5 shadow-2xl border-4 border-amber-400 mb-4">
          <div class="text-xs font-extrabold uppercase tracking-widest text-red-600 mb-1">🎅 Santa &amp; 🦌 Rudolph say:</div>
          <h1 class="text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 leading-tight">
            "Happy Christmas Everyone!"
          </h1>
          <!-- Speech Bubble Tail -->
          <div class="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-white border-r-4 border-b-4 border-amber-400 rotate-45"></div>
        </div>

        <!-- Illustrated Santa & Rudolph SVG -->
        <div class="flex justify-center items-end gap-3 sm:gap-5 my-2 christmas-float">
          <!-- Santa Claus -->
          <svg viewBox="0 0 160 165" class="w-28 h-28 sm:w-36 sm:h-36 drop-shadow-xl" aria-label="Santa Claus">
            <path d="M35 160 C35 118, 125 118, 125 160 Z" fill="#dc2626" stroke="#991b1b" stroke-width="3" />
            <rect x="74" y="122" width="12" height="38" fill="#ffffff" />
            <rect x="38" y="142" width="84" height="10" fill="#1e293b" />
            <rect x="72" y="140" width="16" height="14" rx="2" fill="#facc15" stroke="#b45309" stroke-width="2" />
            <circle cx="80" cy="84" r="34" fill="#fed7aa" />
            <circle cx="58" cy="90" r="6" fill="#fb7185" opacity="0.65" />
            <circle cx="102" cy="90" r="6" fill="#fb7185" opacity="0.65" />
            <path d="M46 88 C42 126, 65 138, 80 138 C95 138, 118 126, 114 88 C105 98, 92 102, 80 102 C68 102, 55 98, 46 88 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="2" />
            <path d="M80 94 C70 88, 56 92, 55 100 C64 102, 74 100, 80 96 C86 100, 96 102, 105 100 C104 92, 90 88, 80 94 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
            <path d="M72 103 Q80 112 88 103" fill="#be123c" stroke="#881337" stroke-width="2" stroke-linecap="round" />
            <circle cx="80" cy="88" r="6" fill="#f43f5e" />
            <circle cx="67" cy="77" r="4.5" fill="#0f172a" />
            <circle cx="93" cy="77" r="4.5" fill="#0f172a" />
            <circle cx="68.5" cy="75.5" r="1.6" fill="#ffffff" />
            <circle cx="94.5" cy="75.5" r="1.6" fill="#ffffff" />
            <path d="M44 65 C48 24, 105 16, 128 48 C110 42, 98 48, 114 65 Z" fill="#dc2626" stroke="#991b1b" stroke-width="2.5" />
            <rect x="40" y="57" width="80" height="14" rx="7" fill="#ffffff" stroke="#e2e8f0" stroke-width="2" />
            <circle cx="131" cy="51" r="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="2" />
          </svg>

          <!-- Rudolph the Red-Nosed Reindeer -->
          <svg viewBox="0 0 160 165" class="w-28 h-28 sm:w-36 sm:h-36 drop-shadow-xl" aria-label="Rudolph the Red-Nosed Reindeer">
            <path d="M58 52 L42 22 M48 34 L34 32 M52 40 L60 26" stroke="#78350f" stroke-width="6" stroke-linecap="round" fill="none" />
            <path d="M102 52 L118 22 M112 34 L126 32 M108 40 L100 26" stroke="#78350f" stroke-width="6" stroke-linecap="round" fill="none" />
            <ellipse cx="44" cy="64" rx="14" ry="8" transform="rotate(-25 44 64)" fill="#92400e" />
            <ellipse cx="44" cy="64" rx="8" ry="4" transform="rotate(-25 44 64)" fill="#fde68a" />
            <ellipse cx="116" cy="64" rx="14" ry="8" transform="rotate(25 116 64)" fill="#92400e" />
            <ellipse cx="116" cy="64" rx="8" ry="4" transform="rotate(25 116 64)" fill="#fde68a" />
            <path d="M44 160 C44 122, 116 122, 116 160 Z" fill="#92400e" stroke="#78350f" stroke-width="3" />
            <path d="M52 126 Q80 138 108 126 L108 140 Q80 152 52 140 Z" fill="#16a34a" stroke="#14532d" stroke-width="2" />
            <circle cx="80" cy="144" r="6" fill="#facc15" stroke="#b45309" stroke-width="2" />
            <ellipse cx="80" cy="86" rx="34" ry="36" fill="#b45309" />
            <ellipse cx="80" cy="100" rx="22" ry="16" fill="#fde68a" />
            <path d="M69 106 Q80 115 91 106" fill="none" stroke="#78350f" stroke-width="3" stroke-linecap="round" />
            <circle cx="66" cy="78" r="5" fill="#0f172a" />
            <circle cx="94" cy="78" r="5" fill="#0f172a" />
            <circle cx="67.5" cy="76.2" r="1.8" fill="#ffffff" />
            <circle cx="95.5" cy="76.2" r="1.8" fill="#ffffff" />
            <circle cx="80" cy="94" r="9" fill="#ef4444" class="rudolph-nose" />
            <circle cx="77" cy="91" r="2.8" fill="#fecaca" />
          </svg>
        </div>

        <!-- Final Winner Announcement Banner -->
        <div id="christmas-winner-banner" class="my-4 bg-gradient-to-r from-amber-500/20 via-yellow-400/25 to-amber-500/20 border-2 border-amber-300 rounded-2xl p-4 winner-shimmer">
          <!-- Populated dynamically by renderWinnerBanner() -->
        </div>

        <p class="text-xs sm:text-sm text-amber-100/90 font-semibold max-w-md mx-auto mb-5">
          Ho, Ho, Ho! Wishing the whole Henry family a joyful, magical 25th December on Henry Island! 🌟🎄
        </p>

        <button id="christmas-splash-enter-btn"
          class="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 hover:brightness-110 text-slate-950 font-black text-base sm:text-lg rounded-2xl shadow-xl border-2 border-white/80 transition transform active:scale-95">
          🎄 Enter Henry Island ✨
        </button>
      </div>
    `;

    document.body.appendChild(modal);
    this.overlay = modal;

    this.renderWinnerBanner();
    this.unsubscribeStore = familyStore.subscribe(() => {
      if (this.overlay && this.overlay.isConnected) {
        this.renderWinnerBanner();
      }
    });

    // Launch celebratory sound + fireworks show!
    soundAudio.playVictory();
    this.startFireworks();

    const enterBtn = modal.querySelector('#christmas-splash-enter-btn');
    enterBtn?.addEventListener('click', () => {
      soundAudio.playButtonClick();
      this.close();
    });

    this.keydownHandler = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault();
        this.close();
      }
    };
    window.addEventListener('keydown', this.keydownHandler);
  }

  private renderWinnerBanner(): void {
    const bannerEl = this.overlay?.querySelector('#christmas-winner-banner');
    if (!bannerEl) return;

    const leaderboard = familyStore.getLeaderboard();
    const activeEntries = leaderboard.filter(
      (e) => e.stats.daysPlayed > 0 || e.stats.cumulativeScore > 0
    );
    const winner = activeEntries[0];

    if (winner) {
      const av = AVATAR_ROSTER.find((a) => a.id === winner.player.avatarId) || AVATAR_ROSTER[0];
      const runnersUp = activeEntries.slice(1, 3);
      bannerEl.innerHTML = `
        <div class="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-amber-300 mb-1">
          🎆🏆 Henry Island Final Champion 🏆🎆
        </div>
        <div class="flex items-center justify-center gap-2.5 my-1">
          <span class="w-11 h-11 rounded-2xl flex items-center justify-center text-2xl border-2 border-amber-300 shadow-lg" style="background-color: ${av.color}">
            ${av.emoji}
          </span>
          <span class="text-2xl sm:text-3xl font-black text-amber-200 drop-shadow">
            ${winner.player.name}
          </span>
        </div>
        <div class="text-xs sm:text-sm font-bold text-emerald-300 mt-1">
          Highest Daily Average: <span class="text-white font-black">${winner.stats.averageScore} pts/day</span>
          <span class="text-amber-200/80 font-normal">(${winner.stats.cumulativeScore} pts across ${winner.stats.daysPlayed} day${winner.stats.daysPlayed === 1 ? '' : 's'})</span>
        </div>
        <div class="mt-2 inline-block px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/60 text-amber-200 text-xs font-extrabold">
          🏅 Official Winner of the Christmas Novelty Award! 🎁
        </div>
        ${
          runnersUp.length > 0
            ? `<div class="mt-2.5 pt-2 border-t border-amber-300/25 flex items-center justify-center gap-4 text-[11px] text-sky-200">
                ${runnersUp
                  .map(
                    (r, i) =>
                      `<span>${i === 0 ? '🥈' : '🥉'} <strong class="text-white">${r.player.name}</strong> (${r.stats.averageScore}/day)</span>`
                  )
                  .join('')}
              </div>`
            : ''
        }
      `;
    } else {
      bannerEl.innerHTML = `
        <div class="text-xs font-extrabold uppercase tracking-widest text-amber-300 mb-1">
          🎆🏆 Henry Island Christmas Champion 🏆🎆
        </div>
        <div class="text-sm sm:text-base font-bold text-white">
          The player with the highest daily average wins the Christmas Novelty Award! 🏅🎁
        </div>
      `;
    }
  }

  /** Multi-burst sky fireworks animation while the winner's name is displayed. */
  private startFireworks(): void {
    const palettes = [
      ['#facc15', '#fef08a', '#ffffff'],
      ['#ef4444', '#f97316', '#facc15'],
      ['#22c55e', '#34d399', '#fef08a'],
      ['#38bdf8', '#a855f7', '#f472b6']
    ];

    const fireBurst = (x: number, y: number, paletteIdx: number) => {
      confetti({
        particleCount: 55,
        startVelocity: 32,
        spread: 360,
        ticks: 70,
        gravity: 0.75,
        scalar: 1.05,
        zIndex: 70,
        origin: { x, y },
        colors: palettes[paletteIdx % palettes.length]
      });
    };

    // Opening double salvo flanking the winner's name
    fireBurst(0.25, 0.35, 0);
    fireBurst(0.75, 0.35, 1);

    let burstCount = 0;
    const MAX_BURSTS = 16; // ~9 seconds of fireworks
    this.fireworksInterval = window.setInterval(() => {
      burstCount++;
      const x = 0.18 + Math.random() * 0.64;
      const y = 0.16 + Math.random() * 0.38;
      fireBurst(x, y, burstCount);

      if (burstCount >= MAX_BURSTS && this.fireworksInterval !== null) {
        clearInterval(this.fireworksInterval);
        this.fireworksInterval = null;
      }
    }, 550);
  }

  public close(): void {
    if (this.fireworksInterval !== null) {
      clearInterval(this.fireworksInterval);
      this.fireworksInterval = null;
    }
    if (this.unsubscribeStore) {
      this.unsubscribeStore();
      this.unsubscribeStore = undefined;
    }
    if (this.keydownHandler) {
      window.removeEventListener('keydown', this.keydownHandler);
      this.keydownHandler = undefined;
    }
    if (this.overlay) {
      this.overlay.remove();
      this.overlay = null;
    }
    if (this.onCloseCallback) {
      this.onCloseCallback();
    }
  }
}
