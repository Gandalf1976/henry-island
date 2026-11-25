import { soundAudio } from '../utils/audio';
import { currentAdventDay, ADVENT_START, ADVENT_DAYS } from '../data/advent';

export class GuideModal {
  private container: HTMLElement;
  private onCloseCallback: () => void;
  private activeTab: 'navigation' | 'games' | 'scoring' | 'island' = 'navigation';

  constructor(container: HTMLElement, onClose: () => void) {
    this.container = container;
    this.onCloseCallback = onClose;
    soundAudio.playButtonClick();
    this.render();
  }

  public render(): void {
    this.container.innerHTML = `
      <div class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto animate-fade-in">
        <div class="relative w-full max-w-2xl bg-gradient-to-b from-sky-950 via-slate-900 to-indigo-950 border-4 border-amber-400/80 rounded-3xl shadow-2xl p-5 sm:p-6 text-white flex flex-col max-h-[92vh]">
          
          <!-- Modal Header -->
          <div class="flex items-center justify-between pb-3 border-b border-white/10 shrink-0">
            <div class="flex items-center gap-3">
              <span class="text-3xl">📖</span>
              <div>
                <h3 class="text-xl sm:text-2xl font-black text-amber-300 tracking-tight flex items-center gap-2">
                  <span>How to Play & Island Guide</span>
                </h3>
                <p class="text-xs text-sky-200">Welcome to Henry Island! Here's everything you need to know.</p>
              </div>
            </div>
            <button id="guide-close-btn" class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-bold text-sm transition">
              ✕
            </button>
          </div>

          <!-- Navigation Tabs -->
          <div class="flex items-center gap-1.5 sm:gap-2 my-3 p-1 bg-slate-950/60 rounded-2xl border border-white/10 shrink-0 overflow-x-auto">
            <button id="tab-nav" class="flex-1 py-1.5 px-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 whitespace-nowrap ${
              this.activeTab === 'navigation' ? 'bg-amber-400 text-slate-950 shadow-md font-black' : 'text-slate-300 hover:text-white hover:bg-white/5'
            }">
              <span>🎮</span>
              <span>Controls</span>
            </button>

            <button id="tab-games" class="flex-1 py-1.5 px-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 whitespace-nowrap ${
              this.activeTab === 'games' ? 'bg-amber-400 text-slate-950 shadow-md font-black' : 'text-slate-300 hover:text-white hover:bg-white/5'
            }">
              <span>🕹️</span>
              <span>Games</span>
            </button>

            <button id="tab-scoring" class="flex-1 py-1.5 px-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 whitespace-nowrap ${
              this.activeTab === 'scoring' ? 'bg-amber-400 text-slate-950 shadow-md font-black' : 'text-slate-300 hover:text-white hover:bg-white/5'
            }">
              <span>🏆</span>
              <span>Scoring</span>
            </button>

            <button id="tab-island" class="flex-1 py-1.5 px-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 whitespace-nowrap ${
              this.activeTab === 'island' ? 'bg-amber-400 text-slate-950 shadow-md font-black' : 'text-slate-300 hover:text-white hover:bg-white/5'
            }">
              <span>🏝️</span>
              <span>Island Sights</span>
            </button>
          </div>

          <!-- Tab Content Body -->
          <div class="flex-1 overflow-y-auto pr-1 text-sm space-y-4">
            ${this.renderTabContent()}
          </div>

          <!-- Footer Action -->
          <div class="pt-3 border-t border-white/10 mt-3 flex items-center justify-between text-xs text-sky-300 shrink-0">
            <span>🎄 Have fun exploring the island!</span>
            <button id="guide-done-btn" class="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-950 font-black text-xs shadow-lg transition">
              Got It, Let's Play! ✨
            </button>
          </div>

        </div>
      </div>
    `;

    this.wireEvents();
  }

  private adventSummary(): string {
    const adventDay = currentAdventDay();
    return adventDay > 0
      ? `For ${ADVENT_DAYS} days, one gift box opens each day! Today is <strong>Day ${adventDay}</strong>. Open it from the <strong>Advent</strong> button (or the glowing gift wall in the south meadow, in front of Santas village) to reveal the surprise: Santa's letters, new wardrobe looks, bonus points, golden treasures, family challenges, special game variants & a big finale. Each box opens once per person — and only the <strong>first</strong> to grab a golden treasure or finish a challenge wins!`
      : `Opens on <strong>${ADVENT_START}</strong>: ${ADVENT_DAYS} days of daily gift boxes — Santa's letters, wardrobe looks, bonus points, golden treasures, family challenges, game variants and a sleigh finale!`;
  }

  private renderTabContent(): string {
    if (this.activeTab === 'navigation') {
      return `
        <!-- Section 1: Controls -->
        <div class="space-y-3">
          <div class="bg-white/5 border border-white/10 rounded-2xl p-3.5">
            <h4 class="font-black text-amber-300 text-sm flex items-center gap-2 mb-2">
              <span>💻</span>
              <span>Desktop & Laptop Controls</span>
            </h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div class="flex items-center gap-2 bg-slate-900/60 p-2 rounded-xl border border-white/5">
                <span class="px-2 py-1 bg-amber-400 text-slate-950 font-black rounded-lg text-[10px]">W A S D / ↑ ← ↓ →</span>
                <span>Walk around the island</span>
              </div>
              <div class="flex items-center gap-2 bg-slate-900/60 p-2 rounded-xl border border-white/5">
                <span class="px-2 py-1 bg-amber-400 text-slate-950 font-black rounded-lg text-[10px]">Space / Enter</span>
                <span>Enter game or talk</span>
              </div>
              <div class="flex items-center gap-2 bg-slate-900/60 p-2 rounded-xl border border-white/5">
                <span class="px-2 py-1 bg-sky-400 text-slate-950 font-black rounded-lg text-[10px]">Mouse Wheel</span>
                <span>Smooth zoom in / out</span>
              </div>
              <div class="flex items-center gap-2 bg-slate-900/60 p-2 rounded-xl border border-white/5">
                <span class="px-2 py-1 bg-sky-400 text-slate-950 font-black rounded-lg text-[10px]">+ / − Buttons</span>
                <span>One-tap zoom controls</span>
              </div>
            </div>
          </div>

          <div class="bg-white/5 border border-white/10 rounded-2xl p-3.5">
            <h4 class="font-black text-amber-300 text-sm flex items-center gap-2 mb-2">
              <span>📱</span>
              <span>Mobile & Tablet Controls</span>
            </h4>
            <div class="space-y-2 text-xs">
              <div class="flex items-center gap-2 bg-slate-900/60 p-2 rounded-xl border border-white/5">
                <span class="text-base">🕹️</span>
                <span><strong>Virtual Joystick</strong>: Appears on the bottom-left on touch devices. Drag to walk in any direction.</span>
              </div>
              <div class="flex items-center gap-2 bg-slate-900/60 p-2 rounded-xl border border-white/5">
                <span class="text-base">👆</span>
                <span><strong>Tap to Interact</strong>: Walk near any building or sign and tap the golden action prompt that pops up.</span>
              </div>
              <div class="flex items-center gap-2 bg-slate-900/60 p-2 rounded-xl border border-white/5">
                <span class="text-base">🤏</span>
                <span><strong>Pinch to Zoom</strong>: Pinch with two fingers to easily adjust your view of the island.</span>
              </div>
            </div>
          </div>

          <div class="bg-white/5 border border-white/10 rounded-2xl p-3.5">
            <h4 class="font-black text-amber-300 text-sm flex items-center gap-2 mb-2">
              <span>🚀</span>
              <span>Fast-Travel Quick Dock</span>
            </h4>
            <p class="text-xs text-sky-200 mb-2">Want to jump right into the action? Use the travel dock at the bottom of the screen to instantly teleport to any location:</p>
            <div class="flex flex-wrap gap-1.5 text-[11px] font-bold">
              <span class="px-2 py-1 rounded-lg bg-emerald-900/80 border border-emerald-500 text-emerald-200">🟩 Wordle</span>
              <span class="px-2 py-1 rounded-lg bg-amber-800/80 border border-amber-500 text-amber-200">🪜 Ladder</span>
              <span class="px-2 py-1 rounded-lg bg-rose-950/80 border border-rose-400 text-rose-200">🎯 Target 24</span>
              <span class="px-2 py-1 rounded-lg bg-amber-700/80 border border-amber-400 text-amber-100">⛄ Podium</span>
              <span class="px-2 py-1 rounded-lg bg-amber-900/80 border border-amber-600 text-amber-200">📌 Board</span>
              <span class="px-2 py-1 rounded-lg bg-sky-800/80 border border-sky-400 text-sky-200">🪷 Lake</span>
              <span class="px-2 py-1 rounded-lg bg-indigo-900/80 border border-indigo-500 text-indigo-200">🧠 Quiz</span>
              <span class="px-2 py-1 rounded-lg bg-teal-900/80 border border-teal-500 text-teal-200">🧝 Elves</span>
              <span class="px-2 py-1 rounded-lg bg-rose-900/80 border border-rose-500 text-rose-200">🔥 Hearth</span>
            </div>
          </div>

          <div class="bg-white/5 border border-white/10 rounded-2xl p-3.5">
            <h4 class="font-black text-amber-300 text-sm flex items-center gap-2 mb-1.5">
              <span>👤</span>
              <span>Your Avatar & Daily Status</span>
            </h4>
            <p class="text-xs text-slate-300">
              When you first visit on your phone or computer, select who you are. The site remembers you on that device.
              Click your <strong>Avatar Button</strong> in the top-right header at any time to see which games you've completed today, what is left to play, and your current Snowman preview!
            </p>
          </div>
        </div>
      `;
    }

    if (this.activeTab === 'games') {
      return `
        <!-- Section 2: Mini Games -->
        <div class="space-y-3">
          <div class="p-3 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-200">
            ⭐ <strong>Daily Rule</strong>: Each player can play each mini-game <strong>only once per day</strong>! Once completed, a red <strong>CLOSED</strong> sign appears showing your score until midnight.
          </div>

          <!-- Game 1: Wordle -->
          <div class="bg-white/5 border border-white/10 rounded-2xl p-3.5">
            <div class="flex items-center justify-between mb-1">
              <h4 class="font-black text-emerald-300 text-sm flex items-center gap-1.5">
                <span>🟩</span>
                <span>Henry-Wordle</span>
              </h4>
              <span class="text-[11px] px-2 py-0.5 rounded-full bg-emerald-900/60 border border-emerald-500 text-emerald-200 font-bold">Wordle Lodge (North)</span>
            </div>
            <p class="text-xs text-slate-300 mb-2">Guess the daily secret 5-letter holiday word in 6 attempts or fewer!</p>
            <div class="grid grid-cols-3 gap-1.5 text-[11px] text-center">
              <div class="p-1.5 rounded-xl bg-emerald-950/80 border border-emerald-500/60">
                <span class="block font-black text-emerald-400">🟩 Green</span>
                <span class="text-slate-300 text-[10px]">Right letter, right spot</span>
              </div>
              <div class="p-1.5 rounded-xl bg-amber-950/80 border border-amber-500/60">
                <span class="block font-black text-amber-400">🟨 Yellow</span>
                <span class="text-slate-300 text-[10px]">Right letter, wrong spot</span>
              </div>
              <div class="p-1.5 rounded-xl bg-slate-900/80 border border-slate-700">
                <span class="block font-black text-slate-400">⬛ Gray</span>
                <span class="text-slate-300 text-[10px]">Not in the word</span>
              </div>
            </div>
            <p class="text-[11px] text-emerald-200 mt-2 font-bold">Points by guess: 1st 20 • 2nd 18 • 3rd 15 • 4th 12 • 5th 10 • 6th 5</p>
          </div>

          <!-- Game 2: Word Ladder -->
          <div class="bg-white/5 border border-white/10 rounded-2xl p-3.5">
            <div class="flex items-center justify-between mb-1">
              <h4 class="font-black text-amber-300 text-sm flex items-center gap-1.5">
                <span>🪜</span>
                <span>Henry Word Ladder</span>
              </h4>
              <span class="text-[11px] px-2 py-0.5 rounded-full bg-amber-900/60 border border-amber-500 text-amber-200 font-bold">Mountain Lodge (SE)</span>
            </div>
            <p class="text-xs text-slate-300 mb-1.5">Transform a starting 4-letter word into the target word (e.g. <code>COLD ➔ WARM</code>).</p>
            <ul class="list-disc list-inside text-xs text-slate-300 space-y-1">
              <li>Change <strong>exactly one letter</strong> at a time.</li>
              <li>Every intermediate word must be a real 4-letter English word in our 5,000+ word dictionary.</li>
              <li>Complete it in 3 to 6 steps!</li>
            </ul>
          </div>

          <!-- Game 3: Lake -->
          <div class="bg-white/5 border border-white/10 rounded-2xl p-3.5">
            <div class="flex items-center justify-between mb-1">
              <h4 class="font-black text-sky-300 text-sm flex items-center gap-1.5">
                <span>🪷</span>
                <span>Henry-Lake</span>
              </h4>
              <span class="text-[11px] px-2 py-0.5 rounded-full bg-sky-900/60 border border-sky-400 text-sky-200 font-bold">Sparkling Lake (East)</span>
            </div>
            <p class="text-xs text-slate-300 mb-1.5">You are given 9 scrambled letter tiles on a 120-second timer!</p>
            <ul class="list-disc list-inside text-xs text-slate-300 space-y-1">
              <li>Make as many valid English words (3+ letters) as you can before the clock runs out.</li>
              <li>Each found word lands on a floating lilypad across the lake.</li>
              <li>Tiered scoring awards up to <strong>10 points</strong> for 15+ words, plus a <strong>+5 point bonus</strong> for finding the 9-letter root word!</li>
            </ul>
          </div>

          <!-- Game 4: Quiz -->
          <div class="bg-white/5 border border-white/10 rounded-2xl p-3.5">
            <div class="flex items-center justify-between mb-1">
              <h4 class="font-black text-indigo-300 text-sm flex items-center gap-1.5">
                <span>🧠</span>
                <span>Henry-Quiz</span>
              </h4>
              <span class="text-[11px] px-2 py-0.5 rounded-full bg-indigo-900/60 border border-indigo-500 text-indigo-200 font-bold">Quiz Lodge (West)</span>
            </div>
            <p class="text-xs text-slate-300 mb-1.5">15 rapid-fire multiple-choice questions on a 90-second timer.</p>
            <p class="text-xs text-slate-300">Covers Geography, Science & Nature, Entertainment, Sport, General Knowledge, and Music!</p>
            <p class="text-xs text-slate-400 mt-1">Fresh 15 every day from a 1,350+ question bank — no question repeats for 90 days.</p>
          </div>

          <!-- Game 5: Target 24 -->
          <div class="bg-white/5 border border-white/10 rounded-2xl p-3.5">
            <div class="flex items-center justify-between mb-1">
              <h4 class="font-black text-rose-300 text-sm flex items-center gap-1.5">
                <span>🎯</span>
                <span>Henry Target 24</span>
              </h4>
              <span class="text-[11px] px-2 py-0.5 rounded-full bg-rose-950/60 border border-rose-400 text-rose-200 font-bold">Math Chalet (SW)</span>
            </div>
            <p class="text-xs text-slate-300 mb-1.5">Complete 3 Target puzzles each day before the game closes! You get 5 numbers (1–10) and a random target (3–99). Use operations (+, −, ×, ÷, parentheses) to make exactly the target number.</p>
            <ul class="list-disc list-inside text-xs text-slate-300 space-y-1">
              <li>You have <strong>90 seconds</strong> per puzzle to formulate your math expression (using at least one operator).</li>
              <li>Each exact hit on the target number scores <strong>4 points</strong>.</li>
              <li>Solve all 3 puzzles correctly to earn <strong>15 points</strong>!</li>
              <li><strong>Bonus:</strong> earn <strong>+2 bonus points</strong> per puzzle (up to +6 pts) if you use all 5 numbers to make the total!</li>
            </ul>
          </div>

          <!-- Bonus: Scavenger Hunt & Sailboat Water Exploration -->
          <div class="bg-white/5 border border-white/10 rounded-2xl p-3.5">
            <div class="flex items-center justify-between mb-1">
              <h4 class="font-black text-teal-300 text-sm flex items-center gap-1.5">
                <span>🧭</span>
                <span>Daily Scavenger Hunt & ⛵ Sailboat Exploration</span>
              </h4>
              <span class="text-[11px] px-2 py-0.5 rounded-full bg-teal-900/60 border border-teal-500 text-teal-200 font-bold">Entire Map & Waters</span>
            </div>
            <p class="text-xs text-slate-300 mb-2">
              5 special holiday items are hidden across the entire map (🔔 Bell, 🍪 Cookie, 🎁 Gift, 🧣 Scarf, ⭐ Star) at random locations — the layout is re-scattered every time you open the island! They can appear on land, floating in Henry Lake, or drifting out in the open ocean (mind the snowy ice boundary — that's the edge of the map). Walk or sail near them to collect them. Find all 5 for <strong>+2 bonus points</strong>!
            </p>
            <div class="bg-sky-950/40 border border-sky-500/30 rounded-xl p-2.5 text-xs text-sky-200 space-y-1">
              <div class="font-bold text-sky-300 flex items-center gap-1">
                <span>⛵</span>
                <span>How to Sail:</span>
              </div>
              <ul class="list-disc list-inside space-y-0.5 text-[11px] text-slate-300">
                <li><strong>Henry Lake:</strong> Walk into the water off the wooden dock by the Henry Lake sign to transform into a sailboat and cruise around the lake. Return to the dock sign to step back onto the island as your avatar.</li>
                <li><strong>Open Ocean:</strong> Walk off any beach into the water to board a sailboat and explore the sea around the island. Steer back onto land at any point along the coast to return to your avatar!</li>
              </ul>
            </div>
          </div>

          <!-- Dad Reset -->
          <div class="bg-red-950/40 border border-red-500/40 rounded-2xl p-3">
            <h4 class="font-black text-red-300 text-xs flex items-center gap-1.5 mb-1">
              <span>🔄</span>
              <span>Dad's Special Reset Button</span>
            </h4>
            <p class="text-xs text-slate-300">
              If Dad is logged in, a red <strong>"Reset Day"</strong> button appears in the top bar. Dad can reset today's puzzles to test or replay them (returning his score for the day to 0).
            </p>
          </div>
        </div>
      `;
    }

    if (this.activeTab === 'scoring') {
      return `
        <!-- Section 3: Scoring System -->
        <div class="space-y-3">
          <div class="bg-white/5 border border-white/10 rounded-2xl p-3.5">
            <h4 class="font-black text-amber-300 text-sm mb-2 flex items-center gap-2">
              <span>📊</span>
              <span>Point Breakdown per Game</span>
            </h4>
            <div class="space-y-2 text-xs">
              <div class="p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
                <strong class="text-emerald-300 block mb-1">🟩 Henry-Wordle (Up to 20 pts)</strong>
                <div class="grid grid-cols-3 sm:grid-cols-6 gap-1 text-center font-bold text-[10px]">
                  <span class="bg-emerald-950 border border-emerald-500/50 p-1 rounded">1st try: 20 pts</span>
                  <span class="bg-emerald-950 border border-emerald-500/50 p-1 rounded">2nd try: 18 pts</span>
                  <span class="bg-emerald-950 border border-emerald-500/50 p-1 rounded">3rd try: 15 pts</span>
                  <span class="bg-emerald-950 border border-emerald-500/50 p-1 rounded">4th try: 12 pts</span>
                  <span class="bg-emerald-950 border border-emerald-500/50 p-1 rounded">5th try: 10 pts</span>
                  <span class="bg-emerald-950 border border-emerald-500/50 p-1 rounded">6th try: 5 pts</span>
                </div>
              </div>

              <div class="p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
                <strong class="text-amber-300 block mb-1">🪜 Henry Word Ladder (Up to 15 pts)</strong>
                <div class="grid grid-cols-3 gap-1 text-center font-bold text-[10px]">
                  <span class="bg-amber-950 border border-amber-500/50 p-1 rounded">3–4 steps: 15 pts</span>
                  <span class="bg-amber-950 border border-amber-500/50 p-1 rounded">5 steps: 10 pts</span>
                  <span class="bg-amber-950 border border-amber-500/50 p-1 rounded">6+ steps: 5 pts</span>
                </div>
              </div>

              <div class="p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
                <strong class="text-sky-300 block mb-1">🪷 Henry-Lake (120s timer)</strong>
                <div class="grid grid-cols-2 sm:grid-cols-5 gap-1 text-center font-bold text-[10px] mb-1.5">
                  <span class="bg-sky-950 border border-sky-500/50 p-1 rounded">15+ words: 10 pts</span>
                  <span class="bg-sky-950 border border-sky-500/50 p-1 rounded">12–14 words: 7 pts</span>
                  <span class="bg-sky-950 border border-sky-500/50 p-1 rounded">10–12 words: 5 pts</span>
                  <span class="bg-sky-950 border border-sky-500/50 p-1 rounded">5–9 words: 3 pts</span>
                  <span class="bg-slate-900 border border-slate-700 p-1 rounded">&lt;5 words: 0 pts</span>
                </div>
                <p class="text-amber-300 font-bold text-[11px]">⭐ +5 Bonus Points for finding the secret 9-letter root word!</p>
              </div>

              <div class="p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
                <strong class="text-indigo-300 block mb-1">🧠 Henry-Quiz (90s timer)</strong>
                <p class="text-slate-300 text-[11px]"><strong>1 point</strong> per correct answer (15 questions = up to <strong>15 points</strong>).</p>
              </div>

              <div class="p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
                <strong class="text-rose-300 block mb-1">🎯 Henry Target 24 (3 Puzzles per day)</strong>
                <div class="grid grid-cols-3 gap-1 text-center font-bold text-[10px]">
                  <span class="bg-rose-950 border border-rose-500/50 p-1 rounded">Each hit: 4 pts</span>
                  <span class="bg-emerald-950 border border-emerald-500/50 p-1 rounded">All 3: 15 pts</span>
                  <span class="bg-amber-950 border border-amber-500/50 p-1 rounded">All 5 nums: +2/game</span>
                </div>
              </div>

              <div class="p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
                <strong class="text-teal-300 block mb-1">🧭 Scavenger Hunt</strong>
                <p class="text-slate-300 text-[11px]">Find all 5 hidden holiday items across the whole map (island, lake & ocean) = <strong>+2 bonus points</strong>!</p>
              </div>

              <div class="p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
                <strong class="text-sky-300 block mb-1">🏁 Boat Race (repeatable)</strong>
                <p class="text-slate-300 text-[11px]">Start at the <strong>Race Dock</strong> on the south-east beach: walk out the wooden pier, board the boat at the tip, and cross the <strong>GO line</strong> to launch. Race through 10 numbered gates in order — a <strong>green arrow</strong> always points at your next gate. Fastest time of the day: <strong>15 pts</strong> • 2nd 12 • 3rd 10 • 4th 8 • 5th 5 • 6th 3. The race ends at <strong>21:00 GMT</strong> — live re-ranking until then, at 21:00 the points lock to your position and are added to your daily score!</p>
                <p class="text-green-300 text-[11px] mt-1">⚡ <strong>Accelerator:</strong> hold your direction and the engine builds up to <strong>3× speed</strong> (1 second to full). Change direction and it drops back to base speed — smooth and precise around the gates wins the race!</p>
              </div>
              <div class="p-2.5 rounded-xl bg-rose-950/40 border border-rose-500/40">
                <strong class="text-rose-300 block mb-1">🎁 Advent Calendar</strong>
                <p class="text-slate-300 text-[11px]">${this.adventSummary()}</p>
              </div>
            </div>
          </div>

          <!-- Formula -->
          <div class="bg-amber-500/10 border border-amber-400/30 rounded-2xl p-3.5">
            <h4 class="font-black text-amber-300 text-sm mb-1.5 flex items-center gap-1.5">
              <span>🧮</span>
              <span>How the Leaderboard is Calculated</span>
            </h4>
            <p class="text-xs text-slate-200 mb-2">
              To keep the competition 100% fair even if family members start on different days or miss a day due to holiday travel, the leaderboard ranks players by their <strong>Average Score</strong>:
            </p>
            <div class="bg-slate-950/80 p-2.5 rounded-xl border border-white/10 text-center font-black text-amber-300 text-xs sm:text-sm">
              Average Score = Total Points Earned ÷ Days Played
            </div>
          </div>

          <!-- 3D Snowman Representation -->
          <div class="bg-white/5 border border-white/10 rounded-2xl p-3.5">
            <h4 class="font-black text-amber-300 text-sm mb-1.5 flex items-center gap-1.5">
              <span>⛄</span>
              <span>The Snowman Podium</span>
            </h4>
            <p class="text-xs text-slate-300 mb-2">
              In the middle of the island stands the grand <strong>Snowman Podium</strong>!
            </p>
            <ul class="list-disc list-inside text-xs text-slate-300 space-y-1">
              <li>Each player's score is visually sculpted as a <strong>3D Snowman</strong>.</li>
              <li><strong>Larger snowman = higher score!</strong> The snowman grows as your average score climbs.</li>
              <li>The top 3 leaders stand on the Gold 🥇, Silver 🥈, and Bronze 🥉 pedestals.</li>
              <li>1st place earns a glittering golden crown!</li>
            </ul>
          </div>
        </div>
      `;
    }

    // Island Sights
    return `
      <!-- Section 4: Island Sights -->
      <div class="space-y-3">
        <div class="bg-white/5 border border-white/10 rounded-2xl p-3.5">
          <h4 class="font-black text-teal-300 text-sm mb-1 flex items-center gap-2">
            <span>🧝</span>
            <span>Santa's Elves Workshop (North-East)</span>
          </h4>
          <p class="text-xs text-slate-300 mb-1.5">
            Explore the elves' cozy alpine log workshop with glowing windows and outdoor workbenches.
          </p>
          <p class="text-xs text-slate-300">
            Watch the elves swinging their hammers crafting a holiday wooden toy train and wrapping presents! Walk up to talk to them.
          </p>
        </div>

        <div class="bg-white/5 border border-white/10 rounded-2xl p-3.5">
          <h4 class="font-black text-rose-300 text-sm mb-1 flex items-center gap-2">
            <span>🔥</span>
            <span>Cozy Hearth Campfire Retreat (North-West)</span>
          </h4>
          <p class="text-xs text-slate-300 mb-1.5">
            A rustic pine cabin tucked away in the snowy forest with an outdoor stone campfire pit.
          </p>
          <p class="text-xs text-slate-300">
            Split-log benches, glowing fire embers, and roasting marshmallows. Stand by the fire to warm up in the snow!
          </p>
        </div>

        <div class="bg-white/5 border border-white/10 rounded-2xl p-3.5">
          <h4 class="font-black text-sky-300 text-sm mb-1 flex items-center gap-2">
            <span>🐧</span>
            <span>6 Wandering Penguins</span>
          </h4>
          <p class="text-xs text-slate-300">
            Keep an eye out for 6 playful penguins waddling along the cobblestone paths and plaza! They waddle, hop, flap their flippers, and pause to take in the festive island view.
          </p>
        </div>

        <div class="bg-white/5 border border-white/10 rounded-2xl p-3.5">
          <h4 class="font-black text-red-300 text-sm mb-1 flex items-center gap-2">
            <span>🎅</span>
            <span>Santa & Sleigh with Reindeer (South)</span>
          </h4>
          <p class="text-xs text-slate-300">
            Santa is parked in his festive crimson-and-gold sleigh piled high with wrapped presents, accompanied by joyful children and reindeer led by Rudolph! Walk up to hear Santa wave his golden bell and cheer "HO, HO, HO!" with his floating speech bubble.
          </p>
        </div>

        <div class="bg-white/5 border border-white/10 rounded-2xl p-3.5">
          <h4 class="font-black text-amber-300 text-sm mb-1 flex items-center gap-2">
            <span>💬</span>
            <span>Family Bulletin Board</span>
          </h4>
          <p class="text-xs text-slate-300">
            Post holiday notes, banter, and cheers to each other! Anything posted appears in real time for everyone on the island.
          </p>
        </div>
      </div>
    `;
  }

  private wireEvents(): void {
    const closeBtn = document.getElementById('guide-close-btn');
    closeBtn?.addEventListener('click', () => {
      soundAudio.playButtonClick();
      this.onCloseCallback();
    });

    const doneBtn = document.getElementById('guide-done-btn');
    doneBtn?.addEventListener('click', () => {
      soundAudio.playButtonClick();
      this.onCloseCallback();
    });

    const setupTab = (id: string, tab: 'navigation' | 'games' | 'scoring' | 'island') => {
      document.getElementById(id)?.addEventListener('click', () => {
        soundAudio.playButtonClick();
        this.activeTab = tab;
        this.render();
      });
    };

    setupTab('tab-nav', 'navigation');
    setupTab('tab-games', 'games');
    setupTab('tab-scoring', 'scoring');
    setupTab('tab-island', 'island');
  }
}
