import { AVATAR_ROSTER } from '../data/avatars';
import { familyStore } from '../state/familyStore';
import { liveSyncManager } from '../utils/liveSync';
import { playSound } from '../utils/audio';

export class DevicePlayerSelectModal {
  private overlay: HTMLElement | null = null;
  private onSelectCallback?: () => void;
  private unsubscribe?: () => void;
  private selectedAvatarId: string = AVATAR_ROSTER[Math.floor(Math.random() * AVATAR_ROSTER.length)].id;
  private searchQuery: string = '';

  constructor(onSelect?: () => void) {
    this.onSelectCallback = onSelect;
  }

  public show(forceOpen = false): void {
    // If already locked to a device player and not forced, don't show
    if (!forceOpen && familyStore.isDeviceLocked()) {
      return;
    }

    if (this.overlay) {
      this.close();
    }

    const modal = document.createElement('div');
    modal.id = 'device-player-modal';
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn';

    modal.innerHTML = `
      <div class="bg-gradient-to-b from-slate-900 to-indigo-950 border-2 border-amber-400/60 rounded-3xl p-5 sm:p-7 max-w-xl w-full text-white shadow-2xl relative max-h-[92vh] flex flex-col">
        ${forceOpen ? `
          <button id="close-select-btn" class="absolute top-4 right-4 text-slate-400 hover:text-white p-2 text-xl">✕</button>
        ` : ''}

        <div class="text-center mb-4">
          <div class="inline-block text-4xl sm:text-5xl mb-1 animate-bounce">🏝️</div>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-amber-300 tracking-wide">Welcome to Henry Island!</h2>
          <p class="text-xs sm:text-sm text-slate-300 mt-1">
            Sign up with your name below, or tap your profile if you've already joined.
          </p>
        </div>

        <!-- Quick Sign-Up Card (always visible at top for new players) -->
        <div class="bg-emerald-950/40 border border-emerald-400/40 rounded-2xl p-3.5 sm:p-4 mb-4">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs sm:text-sm font-extrabold text-emerald-300 uppercase tracking-wider">✨ New Player? Join Here</span>
            <span class="text-[11px] text-slate-400">Saved to this device</span>
          </div>

          <div class="flex flex-col sm:flex-row gap-2 mb-2.5">
            <input id="new-player-input" type="text" placeholder="Enter your name (e.g. Sarah)..." maxlength="20" autocomplete="off"
              class="flex-1 bg-slate-900/90 border border-slate-600 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-amber-400" />
            <button id="add-player-btn"
              class="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black px-5 py-2.5 rounded-xl text-sm transition-all shadow-md whitespace-nowrap">
              Join & Play →
            </button>
          </div>

          <div class="flex items-center gap-1.5 flex-wrap" id="signup-avatar-picker">
            <span class="text-[11px] text-slate-300 mr-1 font-semibold">Avatar:</span>
            ${AVATAR_ROSTER.map(a => `
              <button type="button" data-avatar-id="${a.id}" title="${a.name}"
                class="signup-avatar-btn w-9 h-9 rounded-xl flex items-center justify-center text-lg border-2 transition-all ${
                  a.id === this.selectedAvatarId
                    ? 'border-amber-400 scale-110 shadow-md'
                    : 'border-white/15 opacity-75 hover:opacity-100 hover:border-white/40'
                }" style="background-color: ${a.color}">
                ${a.emoji}
              </button>
            `).join('')}
          </div>
          <p id="signup-error-msg" class="text-xs text-rose-400 font-semibold mt-1.5 hidden"></p>
        </div>

        <!-- Existing Roster Header + Search (for 15+ players) -->
        <div class="flex items-center justify-between gap-2 mb-2">
          <span class="text-xs font-bold text-amber-200/90 uppercase tracking-wider">
            Or Pick Existing Profile (<span id="roster-count">0</span>)
          </span>
          <input id="roster-search-input" type="text" placeholder="🔍 Find name..." autocomplete="off"
            class="hidden bg-slate-800/90 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 w-36 sm:w-44" />
        </div>

        <div class="flex-1 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-2 pr-1" id="player-roster-list">
          <!-- Populated by renderRosterList -->
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    this.overlay = modal;

    // Avatar picker listeners
    modal.querySelectorAll('.signup-avatar-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const avId = btn.getAttribute('data-avatar-id');
        if (!avId) return;
        this.selectedAvatarId = avId;
        playSound('buttonClick');
        modal.querySelectorAll('.signup-avatar-btn').forEach(b => {
          const isSel = b.getAttribute('data-avatar-id') === avId;
          b.className = `signup-avatar-btn w-9 h-9 rounded-xl flex items-center justify-center text-lg border-2 transition-all ${
            isSel
              ? 'border-amber-400 scale-110 shadow-md'
              : 'border-white/15 opacity-75 hover:opacity-100 hover:border-white/40'
          }`;
        });
      });
    });

    // Search filter listener
    const searchInput = modal.querySelector('#roster-search-input') as HTMLInputElement;
    searchInput?.addEventListener('input', () => {
      this.searchQuery = searchInput.value.trim().toLowerCase();
      this.renderRosterList();
    });

    // Render roster and re-render dynamically if remote sync updates players
    this.renderRosterList();
    this.unsubscribe = familyStore.subscribe(() => {
      if (this.overlay && this.overlay.isConnected) {
        this.renderRosterList();
      }
    });

    const addBtn = modal.querySelector('#add-player-btn');
    const newNameInput = modal.querySelector('#new-player-input') as HTMLInputElement;
    const errorEl = modal.querySelector('#signup-error-msg');

    const handleAdd = () => {
      const name = newNameInput?.value.trim();
      if (!name) {
        if (errorEl) {
          errorEl.textContent = 'Please enter your name first!';
          errorEl.classList.remove('hidden');
        }
        newNameInput?.focus();
        return;
      }
      if (errorEl) errorEl.classList.add('hidden');

      // If player already exists with this name (case-insensitive), select them instead of duplicating
      const existing = familyStore.getPlayers().find(p => p.name.trim().toLowerCase() === name.toLowerCase());
      if (existing) {
        familyStore.lockDeviceToPlayer(existing.id);
        playSound('victory');
        this.close();
        return;
      }

      // Otherwise create new player with selected avatar and lock
      const newPlayer = familyStore.addPlayer(name, this.selectedAvatarId);
      familyStore.lockDeviceToPlayer(newPlayer.id);
      liveSyncManager.broadcastState('player_update', `🌟 ${name} joined Henry Island!`);
      playSound('victory');
      this.close();
    };

    addBtn?.addEventListener('click', handleAdd);
    newNameInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleAdd();
    });

    const closeBtn = modal.querySelector('#close-select-btn');
    closeBtn?.addEventListener('click', () => this.close());
  }

  private renderRosterList(): void {
    if (!this.overlay) return;
    const rosterListEl = this.overlay.querySelector('#player-roster-list');
    const countEl = this.overlay.querySelector('#roster-count');
    const searchInput = this.overlay.querySelector('#roster-search-input');
    if (!rosterListEl) return;

    const allPlayers = familyStore.getPlayers();
    if (countEl) countEl.textContent = String(allPlayers.length);
    if (searchInput) {
      if (allPlayers.length > 6) {
        searchInput.classList.remove('hidden');
      } else {
        searchInput.classList.add('hidden');
      }
    }

    const activeId = familyStore.getActivePlayer().id;
    const filtered = this.searchQuery
      ? allPlayers.filter(p => p.name.toLowerCase().includes(this.searchQuery))
      : allPlayers;

    if (filtered.length === 0) {
      rosterListEl.innerHTML = `
        <div class="col-span-full text-center text-xs text-slate-400 py-4">
          No matching player found — enter your name above to join!
        </div>
      `;
      return;
    }

    rosterListEl.innerHTML = filtered.map(p => {
      const avatar = AVATAR_ROSTER.find(a => a.id === p.avatarId) || AVATAR_ROSTER[0];
      const stats = familyStore.getPlayerScoreStats(p);
      const isCurrent = p.id === activeId;

      return `
        <button data-player-id="${p.id}" class="player-pick-card w-full flex items-center justify-between p-2.5 sm:p-3 rounded-2xl border-2 transition-all duration-200 text-left ${
          isCurrent
            ? 'border-amber-400 bg-amber-500/20 shadow-lg shadow-amber-500/10'
            : 'border-slate-700/80 bg-slate-800/60 hover:border-slate-500 hover:bg-slate-800'
        }">
          <div class="flex items-center space-x-2.5 min-w-0">
            <div class="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-xl border border-white/20 shadow-inner" style="background-color: ${avatar.color}">
              ${avatar.emoji}
            </div>
            <div class="min-w-0">
              <div class="font-bold text-sm text-white truncate flex items-center gap-1.5">
                <span class="truncate">${p.name}</span>
                ${isCurrent ? '<span class="text-[9px] bg-amber-400 text-slate-950 font-black px-1.5 py-0.5 rounded-full uppercase shrink-0">You</span>' : ''}
              </div>
              <div class="text-[11px] text-slate-400 truncate">
                Avg: <span class="text-emerald-400 font-bold">${stats.averageScore}</span> • Total: ${stats.cumulativeScore} pts
              </div>
            </div>
          </div>
          <div class="text-[11px] font-bold px-2.5 py-1 rounded-xl bg-white/10 hover:bg-amber-400 hover:text-slate-950 transition-colors shrink-0 ml-2">
            Play →
          </div>
        </button>
      `;
    }).join('');

    // Reattach card click listeners
    rosterListEl.querySelectorAll('.player-pick-card').forEach(card => {
      card.addEventListener('click', () => {
        const pId = card.getAttribute('data-player-id');
        if (pId) {
          familyStore.lockDeviceToPlayer(pId);
          playSound('victory');
          this.close();
        }
      });
    });
  }

  public close(): void {
    if (this.unsubscribe) {
      this.unsubscribe();
      this.unsubscribe = undefined;
    }
    if (this.overlay) {
      this.overlay.remove();
      this.overlay = null;
    }
    if (this.onSelectCallback) {
      this.onSelectCallback();
    }
  }
}
