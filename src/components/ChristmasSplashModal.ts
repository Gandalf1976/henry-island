import confetti from 'canvas-confetti';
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
        .rudolph-nose {
          transform-box: fill-box;
          transform-origin: center;
          animation: rudolphGlow 1.5s ease-in-out infinite;
        }
        .christmas-float {
          animation: gentleFloat 3s ease-in-out infinite;
        }
      </style>

      <div class="relative w-full max-w-xl bg-gradient-to-b from-red-900/90 via-slate-900/95 to-emerald-950/95 border-4 border-amber-400 rounded-3xl p-6 sm:p-8 text-white shadow-2xl text-center overflow-hidden">
        <!-- Decorative Festive Corner Twinkles -->
        <div class="pointer-events-none select-none absolute top-3 left-4 text-2xl animate-pulse">✨</div>
        <div class="pointer-events-none select-none absolute top-3 right-4 text-2xl animate-pulse">❄️</div>
        <div class="pointer-events-none select-none absolute bottom-3 left-4 text-2xl animate-pulse">🎄</div>
        <div class="pointer-events-none select-none absolute bottom-3 right-4 text-2xl animate-pulse">🎁</div>

        <!-- Speech Bubble -->
        <div class="relative inline-block bg-white text-slate-900 rounded-3xl px-6 py-4 shadow-2xl border-4 border-amber-400 mb-5">
          <div class="text-xs font-extrabold uppercase tracking-widest text-red-600 mb-1">🎅 Santa &amp; 🦌 Rudolph say:</div>
          <h1 class="text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 leading-tight">
            "Happy Christmas Everyone!"
          </h1>
          <!-- Speech Bubble Tail -->
          <div class="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-white border-r-4 border-b-4 border-amber-400 rotate-45"></div>
        </div>

        <!-- Illustrated Santa & Rudolph SVG -->
        <div class="flex justify-center items-end gap-4 sm:gap-6 my-3 christmas-float">
          <!-- Santa Claus -->
          <svg viewBox="0 0 160 165" class="w-36 h-36 sm:w-44 sm:h-44 drop-shadow-xl" aria-label="Santa Claus">
            <!-- Red Coat -->
            <path d="M35 160 C35 118, 125 118, 125 160 Z" fill="#dc2626" stroke="#991b1b" stroke-width="3" />
            <!-- White Fur Trim & Belt -->
            <rect x="74" y="122" width="12" height="38" fill="#ffffff" />
            <rect x="38" y="142" width="84" height="10" fill="#1e293b" />
            <rect x="72" y="140" width="16" height="14" rx="2" fill="#facc15" stroke="#b45309" stroke-width="2" />
            <!-- Head -->
            <circle cx="80" cy="84" r="34" fill="#fed7aa" />
            <!-- Rosy Cheeks -->
            <circle cx="58" cy="90" r="6" fill="#fb7185" opacity="0.65" />
            <circle cx="102" cy="90" r="6" fill="#fb7185" opacity="0.65" />
            <!-- Fluffy Beard -->
            <path d="M46 88 C42 126, 65 138, 80 138 C95 138, 118 126, 114 88 C105 98, 92 102, 80 102 C68 102, 55 98, 46 88 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="2" />
            <!-- Mustache -->
            <path d="M80 94 C70 88, 56 92, 55 100 C64 102, 74 100, 80 96 C86 100, 96 102, 105 100 C104 92, 90 88, 80 94 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
            <!-- Happy Smile -->
            <path d="M72 103 Q80 112 88 103" fill="#be123c" stroke="#881337" stroke-width="2" stroke-linecap="round" />
            <!-- Nose -->
            <circle cx="80" cy="88" r="6" fill="#f43f5e" />
            <!-- Sparkling Eyes -->
            <circle cx="67" cy="77" r="4.5" fill="#0f172a" />
            <circle cx="93" cy="77" r="4.5" fill="#0f172a" />
            <circle cx="68.5" cy="75.5" r="1.6" fill="#ffffff" />
            <circle cx="94.5" cy="75.5" r="1.6" fill="#ffffff" />
            <!-- Santa Hat -->
            <path d="M44 65 C48 24, 105 16, 128 48 C110 42, 98 48, 114 65 Z" fill="#dc2626" stroke="#991b1b" stroke-width="2.5" />
            <rect x="40" y="57" width="80" height="14" rx="7" fill="#ffffff" stroke="#e2e8f0" stroke-width="2" />
            <circle cx="131" cy="51" r="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="2" />
          </svg>

          <!-- Rudolph the Red-Nosed Reindeer -->
          <svg viewBox="0 0 160 165" class="w-36 h-36 sm:w-44 sm:h-44 drop-shadow-xl" aria-label="Rudolph the Red-Nosed Reindeer">
            <!-- Antlers -->
            <path d="M58 52 L42 22 M48 34 L34 32 M52 40 L60 26" stroke="#78350f" stroke-width="6" stroke-linecap="round" fill="none" />
            <path d="M102 52 L118 22 M112 34 L126 32 M108 40 L100 26" stroke="#78350f" stroke-width="6" stroke-linecap="round" fill="none" />
            <!-- Ears -->
            <ellipse cx="44" cy="64" rx="14" ry="8" transform="rotate(-25 44 64)" fill="#92400e" />
            <ellipse cx="44" cy="64" rx="8" ry="4" transform="rotate(-25 44 64)" fill="#fde68a" />
            <ellipse cx="116" cy="64" rx="14" ry="8" transform="rotate(25 116 64)" fill="#92400e" />
            <ellipse cx="116" cy="64" rx="8" ry="4" transform="rotate(25 116 64)" fill="#fde68a" />
            <!-- Body & Festive Scarf -->
            <path d="M44 160 C44 122, 116 122, 116 160 Z" fill="#92400e" stroke="#78350f" stroke-width="3" />
            <path d="M52 126 Q80 138 108 126 L108 140 Q80 152 52 140 Z" fill="#16a34a" stroke="#14532d" stroke-width="2" />
            <circle cx="80" cy="144" r="6" fill="#facc15" stroke="#b45309" stroke-width="2" />
            <!-- Head -->
            <ellipse cx="80" cy="86" rx="34" ry="36" fill="#b45309" />
            <!-- Snout -->
            <ellipse cx="80" cy="100" rx="22" ry="16" fill="#fde68a" />
            <!-- Happy Smile -->
            <path d="M69 106 Q80 115 91 106" fill="none" stroke="#78350f" stroke-width="3" stroke-linecap="round" />
            <!-- Sparkling Eyes -->
            <circle cx="66" cy="78" r="5" fill="#0f172a" />
            <circle cx="94" cy="78" r="5" fill="#0f172a" />
            <circle cx="67.5" cy="76.2" r="1.8" fill="#ffffff" />
            <circle cx="95.5" cy="76.2" r="1.8" fill="#ffffff" />
            <!-- Glowing Red Nose -->
            <circle cx="80" cy="94" r="9" fill="#ef4444" class="rudolph-nose" />
            <circle cx="77" cy="91" r="2.8" fill="#fecaca" />
          </svg>
        </div>

        <p class="text-sm sm:text-base text-amber-100/95 font-semibold max-w-md mx-auto mb-6">
          Ho, Ho, Ho! Wishing the whole Henry family a joyful, magical 25th December on Henry Island! 🌟🎄
        </p>

        <button id="christmas-splash-enter-btn"
          class="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 hover:brightness-110 text-slate-950 font-black text-base sm:text-lg rounded-2xl shadow-xl border-2 border-white/80 transition transform active:scale-95">
          🎄 Enter Henry Island ✨
        </button>
      </div>
    `;

    document.body.appendChild(modal);
    this.overlay = modal;

    // Festive celebration audio + red/green/gold confetti burst
    soundAudio.playVictory();
    confetti({
      particleCount: 110,
      spread: 85,
      origin: { y: 0.55 },
      colors: ['#ef4444', '#22c55e', '#facc15', '#ffffff']
    });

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

  public close(): void {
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
