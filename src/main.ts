enum GameState {
  START = 'START',
  PLAYING = 'PLAYING',
  PAUSED = 'PAUSED',
  GAME_OVER = 'GAME_OVER'
}

type DecorationType =
  | 'orb'
  | 'star'
  | 'paper'
  | 'window'
  | 'tree'
  | 'snow'
  | 'emoji'
  | 'lantern'
  | 'mist'
  | 'note';

interface Palette {
  skyTop: string;
  skyBottom: string;
  haze: string;
  platform: string;
  accent: string;
}

interface LevelDefinition {
  id: number;
  title: string;
  subtitle: string;
  length: number;
  palette: Palette;
  decorationType: DecorationType;
  mood: 'warm' | 'quiet' | 'cozy' | 'night' | 'surreal' | 'festive' | 'nature' | 'playful';
}

interface TerrainNode {
  x: number;
  yRatio: number;
}

interface Decoration {
  x: number;
  yRatio: number;
  size: number;
  parallax: number;
  alpha: number;
  color: string;
}

interface Collectible {
  x: number;
  yRatio: number;
  radius: number;
  kind: 'heart' | 'lavender';
  collected: boolean;
}

interface ChallengePlatform {
  x: number;
  yRatio: number;
  width: number;
}

interface GapSegment {
  x: number;
  width: number;
}

interface MovingPlatform {
  baseX: number;
  yRatio: number;
  width: number;
  range: number;
  speed: number;
  phase: number;
}

interface BouncePad {
  x: number;
  yRatio: number;
  width: number;
  power: number;
}

interface LevelRuntime {
  terrain: TerrainNode[];
  platforms: ChallengePlatform[];
  gaps: GapSegment[];
  movingPlatforms: MovingPlatform[];
  bouncePads: BouncePad[];
  decorations: Decoration[];
  collectibles: Collectible[];
  entryPipeX: number;
  exitPipeX: number;
}

interface Player {
  x: number;
  y: number;
  width: number;
  height: number;
  vx: number;
  vy: number;
  onGround: boolean;
  hasLavender: boolean;
}

interface GameSettings {
  music: boolean;
  sfx: boolean;
  haptics: boolean;
}

interface PipeTravelState {
  phase: 'descending' | 'ascending';
  targetLevelIndex: number;
  isFinal: boolean;
}

const LEVELS: LevelDefinition[] = [
  {
    id: 0,
    title: 'Outside at Night',
    subtitle: 'One step inside, and the memories begin.',
    length: 1800,
    decorationType: 'star',
    mood: 'night',
    palette: {
      skyTop: '#10142f',
      skyBottom: '#273d72',
      haze: 'rgba(160, 195, 255, 0.2)',
      platform: '#3f9b4a',
      accent: '#d9e8ff'
    }
  },
  {
    id: 3,
    title: "Mike's Chicken",
    subtitle: 'Warm lights, late laughter, and cozy noise.',
    length: 2150,
    decorationType: 'window',
    mood: 'cozy',
    palette: {
      skyTop: '#25170f',
      skyBottom: '#4a2f19',
      haze: 'rgba(255,157,87,0.2)',
      platform: '#6b3a1f',
      accent: '#ffca55'
    }
  },
  {
    id: 4,
    title: 'Bagels by the Lake',
    subtitle: 'Night water, stars, and calm breath.',
    length: 2100,
    decorationType: 'star',
    mood: 'night',
    palette: {
      skyTop: '#1d2245',
      skyBottom: '#283b71',
      haze: 'rgba(146,194,255,0.24)',
      platform: '#2d3b69',
      accent: '#d7ebff'
    }
  },
  {
    id: 5,
    title: 'Split Fiction',
    subtitle: 'Surreal pieces shifting around you.',
    length: 2200,
    decorationType: 'paper',
    mood: 'surreal',
    palette: {
      skyTop: '#5f5a52',
      skyBottom: '#9a9287',
      haze: 'rgba(244, 239, 231, 0.18)',
      platform: '#8a7862',
      accent: '#f1e7d2'
    }
  },
  {
    id: 6,
    title: 'Jazz Bar and Arboretum',
    subtitle: 'From smoky jazz to lavender in bloom.',
    length: 2250,
    decorationType: 'note',
    mood: 'cozy',
    palette: {
      skyTop: '#120f1c',
      skyBottom: '#3e2c59',
      haze: 'rgba(180,127,255,0.2)',
      platform: '#3a2e4f',
      accent: '#be9eff'
    }
  },
  {
    id: 7,
    title: 'The Poster in the Trunk',
    subtitle: 'A small brave moment that changed everything.',
    length: 2150,
    decorationType: 'orb',
    mood: 'warm',
    palette: {
      skyTop: '#3a2a35',
      skyBottom: '#7f5266',
      haze: 'rgba(247,196,211,0.22)',
      platform: '#5a3d4e',
      accent: '#ffd0e6'
    }
  },
  {
    id: 8,
    title: 'Christmas',
    subtitle: 'Snow and warm holiday lights.',
    length: 2150,
    decorationType: 'snow',
    mood: 'festive',
    palette: {
      skyTop: '#172739',
      skyBottom: '#2f4f70',
      haze: 'rgba(240,255,255,0.2)',
      platform: '#45607e',
      accent: '#ffd766'
    }
  },
  {
    id: 9,
    title: 'Olympic National Park',
    subtitle: 'Forest air, mist, and mountains.',
    length: 2300,
    decorationType: 'tree',
    mood: 'nature',
    palette: {
      skyTop: '#35504d',
      skyBottom: '#5e8874',
      haze: 'rgba(191,242,220,0.2)',
      platform: '#2f5b4c',
      accent: '#cbf6d9'
    }
  },
  {
    id: 10,
    title: 'It Takes Two',
    subtitle: 'Whimsical teamwork and wonder.',
    length: 2350,
    decorationType: 'orb',
    mood: 'playful',
    palette: {
      skyTop: '#30467e',
      skyBottom: '#f38ccf',
      haze: 'rgba(255,224,245,0.25)',
      platform: '#5d4ac0',
      accent: '#fef08a'
    }
  },
  {
    id: 11,
    title: 'Pig Nose Emoji World',
    subtitle: 'Playful ending before the big question.',
    length: 2050,
    decorationType: 'emoji',
    mood: 'playful',
    palette: {
      skyTop: '#f595c7',
      skyBottom: '#ffdd8e',
      haze: 'rgba(255,218,244,0.3)',
      platform: '#f25f8b',
      accent: '#7a2f60'
    }
  },
  {
    id: 12,
    title: 'Finale',
    subtitle: 'One last walk before the question.',
    length: 1900,
    decorationType: 'star',
    mood: 'warm',
    palette: {
      skyTop: '#2b1038',
      skyBottom: '#8a2d4f',
      haze: 'rgba(255, 201, 214, 0.22)',
      platform: '#6d2f54',
      accent: '#ffe6a8'
    }
  }
];

const LEVEL_BACKGROUND_PATHS: string[] = [
  './assets/backgrounds/level-00-outside-at-night.png',
  './assets/backgrounds/level-03-mikes-chicken.png',
  './assets/backgrounds/level-04-bagels-by-the-lake.png',
  './assets/backgrounds/level-05-split-fiction.png',
  './assets/backgrounds/level-06-jazz-bar-to-arboretum.png',
  './assets/backgrounds/level-07-poster-in-the-trunk.png',
  './assets/backgrounds/level-08-christmas.png',
  './assets/backgrounds/level-09-olympic-national-park.png',
  './assets/backgrounds/level-10-it-takes-two-inspired.png',
  './assets/backgrounds/level-11-pig-nose-emoji-world.png'
];

const COLLECTIBLE_IMAGE_PATHS: Record<Collectible['kind'], string> = {
  heart: './assets/collectibles/red-heart.png',
  lavender: './assets/collectibles/lavender-flower.png'
};

const PLAYER_SPRITE_PATH = './assets/player/main-princess-side.png';

const BACKGROUND_PARALLAX = 0.26;
const PIPE_BASE_WIDTH_RATIO = 0.1;
const PIPE_MIN_WIDTH = 74;
const PIPE_MAX_WIDTH = 112;
const PIPE_HEIGHT_SCALE = 1.28;
const PIPE_DESCEND_SPEED_RATIO = 0.2;
const PIPE_ASCEND_SPEED_RATIO = 0.26;
const BACKGROUND_MUSIC_PATH = './assets/audio/sky-above-our-little-town.mp3';

class InputManager {
  private held = new Set<string>();
  private touchLeft = false;
  private touchRight = false;
  private touchJump = false;

  constructor() {
    window.addEventListener('keydown', (event) => {
      this.held.add(event.code);
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(event.code)) {
        event.preventDefault();
      }
    });

    window.addEventListener('keyup', (event) => {
      this.held.delete(event.code);
    });

    this.bindTouch('leftBtn', (down) => {
      this.touchLeft = down;
    });
    this.bindTouch('rightBtn', (down) => {
      this.touchRight = down;
    });
    this.bindTouch('jumpBtn', (down) => {
      this.touchJump = down;
    });
  }

  private bindTouch(elementId: string, handler: (down: boolean) => void): void {
    const element = document.getElementById(elementId);
    if (!element) {
      return;
    }

    const onDown = (event: Event) => {
      event.preventDefault();
      handler(true);
    };

    const onUp = (event: Event) => {
      event.preventDefault();
      handler(false);
    };

    element.addEventListener('touchstart', onDown, { passive: false });
    element.addEventListener('touchend', onUp, { passive: false });
    element.addEventListener('touchcancel', onUp, { passive: false });
    element.addEventListener('mousedown', onDown);
    element.addEventListener('mouseup', onUp);
    element.addEventListener('mouseleave', onUp);
  }

  horizontal(): number {
    const left =
      this.touchLeft || this.held.has('ArrowLeft') || this.held.has('KeyA') || this.held.has('KeyJ');
    const right =
      this.touchRight || this.held.has('ArrowRight') || this.held.has('KeyD') || this.held.has('KeyL');

    if (left === right) {
      return 0;
    }
    return left ? -1 : 1;
  }

  wantsJump(): boolean {
    return (
      this.touchJump ||
      this.held.has('Space') ||
      this.held.has('ArrowUp') ||
      this.held.has('KeyW') ||
      this.held.has('KeyI')
    );
  }

  isDown(code: string): boolean {
    return this.held.has(code);
  }
}

class SettingsStore {
  private static readonly KEY = 'dudeah.settings.v1';

  static load(): GameSettings {
    const defaults: GameSettings = { music: true, sfx: true, haptics: false };
    const raw = localStorage.getItem(this.KEY);
    if (!raw) {
      return defaults;
    }

    try {
      const parsed = JSON.parse(raw) as Partial<GameSettings>;
      return {
        music: parsed.music ?? defaults.music,
        sfx: parsed.sfx ?? defaults.sfx,
        haptics: parsed.haptics ?? defaults.haptics
      };
    } catch {
      return defaults;
    }
  }

  static save(settings: GameSettings): void {
    localStorage.setItem(this.KEY, JSON.stringify(settings));
  }
}

class AudioEngine {
  private readonly bgm: HTMLAudioElement;

  constructor() {
    this.bgm = new Audio(BACKGROUND_MUSIC_PATH);
    this.bgm.loop = true;
    this.bgm.preload = 'auto';
    this.bgm.volume = 0.72;
  }

  setAmbient(levelIndex: number, enabled: boolean): void {
    void levelIndex;
    if (!enabled) {
      this.bgm.pause();
      return;
    }
    const playPromise = this.bgm.play();
    if (playPromise) {
      void playPromise.catch(() => {
        console.log('[Audio]', 'Background track play blocked until user interaction');
      });
    }
  }

  beep(kind: 'jump' | 'collect', enabled: boolean): void {
    void kind;
    void enabled;
  }
}

class ValentinePlatformer {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly input = new InputManager();
  private readonly audio = new AudioEngine();

  private readonly ui = document.getElementById('ui') as HTMLDivElement;
  private readonly levelName = document.getElementById('levelName') as HTMLElement;
  private readonly hudInfo = document.getElementById('hudInfo') as HTMLElement;

  private readonly startScreen = document.getElementById('startScreen') as HTMLElement;
  private readonly pauseScreen = document.getElementById('pauseScreen') as HTMLElement;
  private readonly finalScreen = document.getElementById('finalScreen') as HTMLElement;
  private readonly finalText = document.getElementById('finalText') as HTMLElement;
  private readonly settingsPanel = document.getElementById('settingsPanel') as HTMLElement;

  private readonly musicToggle = document.getElementById('musicToggle') as HTMLInputElement;
  private readonly sfxToggle = document.getElementById('sfxToggle') as HTMLInputElement;
  private readonly hapticsToggle = document.getElementById('hapticsToggle') as HTMLInputElement;

  private settings: GameSettings = SettingsStore.load();
  private state: GameState = GameState.START;
  private width = window.innerWidth;
  private height = window.innerHeight;
  private cameraX = 0;
  private currentLevelIndex = 0;
  private runtimes: LevelRuntime[] = [];

  private memoryHearts = 0;
  private transitioning = false;
  private transitionDirection: 'out' | 'in' = 'out';
  private transitionAlpha = 0;
  private transitionTargetIndex = 0;
  private transitionLabel = '';
  private elapsedTime = 0;
  private readonly backgroundImages: Array<HTMLImageElement | null> = Array.from(
    { length: LEVELS.length },
    () => null
  );
  private readonly collectibleImages: Record<Collectible['kind'], HTMLImageElement | null> = {
    heart: null,
    lavender: null
  };
  private playerSprite: HTMLImageElement | null = null;
  private pipeTravel: PipeTravelState | null = null;

  private lastFrame = performance.now();

  private readonly player: Player = {
    x: 130,
    y: 240,
    width: 52,
    height: 68,
    vx: 0,
    vy: 0,
    onGround: false,
    hasLavender: false
  };

  constructor() {
    const canvas = document.getElementById('game');
    if (!(canvas instanceof HTMLCanvasElement)) {
      throw new Error('Canvas #game not found');
    }

    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('2D context unavailable');
    }

    this.canvas = canvas;
    this.ctx = context;

    this.rebuildLevelData();
    this.preloadBackgrounds();
    this.preloadCollectibles();
    this.preloadPlayerSprite();
    this.resize();
    this.bindUI();
    this.applySettingsToUI();

    window.addEventListener('resize', () => {
      this.resize();
    });

    window.addEventListener('keydown', (event) => {
      if (event.code === 'Escape') {
        if (this.state === GameState.PLAYING) {
          this.pause();
        } else if (this.state === GameState.PAUSED) {
          this.resume();
        }
      }
    });

    requestAnimationFrame((time) => this.loop(time));
  }

  private bindUI(): void {
    (document.getElementById('startBtn') as HTMLButtonElement).addEventListener('click', () => {
      this.beginJourney();
    });

    (document.getElementById('resumeBtn') as HTMLButtonElement).addEventListener('click', () => {
      this.resume();
    });

    (document.getElementById('replayBtn') as HTMLButtonElement).addEventListener('click', () => {
      this.beginJourney(true);
    });

    (document.getElementById('pauseBtn') as HTMLButtonElement).addEventListener('click', () => {
      this.pause();
    });

    (document.getElementById('settingsBtn') as HTMLButtonElement).addEventListener('click', () => {
      const visible = this.settingsPanel.style.display === 'block';
      this.settingsPanel.style.display = visible ? 'none' : 'block';
    });

    this.musicToggle.addEventListener('change', () => {
      this.settings.music = this.musicToggle.checked;
      this.audio.setAmbient(this.currentLevelIndex, this.settings.music && this.state === GameState.PLAYING);
      this.persistSettings();
    });

    this.sfxToggle.addEventListener('change', () => {
      this.settings.sfx = this.sfxToggle.checked;
      this.persistSettings();
    });

    this.hapticsToggle.addEventListener('change', () => {
      this.settings.haptics = this.hapticsToggle.checked;
      this.persistSettings();
    });
  }

  private applySettingsToUI(): void {
    this.musicToggle.checked = this.settings.music;
    this.sfxToggle.checked = this.settings.sfx;
    this.hapticsToggle.checked = this.settings.haptics;
  }

  private persistSettings(): void {
    SettingsStore.save(this.settings);
    console.log('[Settings]', 'Updated and saved');
  }

  private beginJourney(isReplay = false): void {
    if (isReplay) {
      this.rebuildLevelData();
    }

    this.state = GameState.PLAYING;
    this.startScreen.style.display = 'none';
    this.pauseScreen.style.display = 'none';
    this.finalScreen.style.display = 'none';
    this.settingsPanel.style.display = 'none';
    this.ui.style.display = 'flex';

    const startLevelIndex = 0;
    this.currentLevelIndex = startLevelIndex;
    this.memoryHearts = 0;
    this.player.hasLavender = false;
    this.pipeTravel = null;
    this.resetPlayer(110);
    this.audio.setAmbient(startLevelIndex, this.settings.music);
    this.beginTransitionLabel(LEVELS[startLevelIndex]?.title ?? 'Memory');
    this.updateHUD();
  }

  private pause(): void {
    if (this.state !== GameState.PLAYING) {
      return;
    }
    this.state = GameState.PAUSED;
    this.pauseScreen.style.display = 'flex';
    this.audio.setAmbient(this.currentLevelIndex, false);
  }

  private resume(): void {
    if (this.state !== GameState.PAUSED) {
      return;
    }
    this.state = GameState.PLAYING;
    this.pauseScreen.style.display = 'none';
    this.audio.setAmbient(this.currentLevelIndex, this.settings.music);
  }

  private finishJourney(): void {
    this.state = GameState.GAME_OVER;
    this.ui.style.display = 'none';
    this.pauseScreen.style.display = 'none';
    this.settingsPanel.style.display = 'none';
    this.finalScreen.style.display = 'flex';
    this.audio.setAmbient(this.currentLevelIndex, false);
    this.finalText.textContent =
      "In all my years of my life did I never think I would find someone as amazing as you to be my valentine. There's no one else I would rather share this memory with. As you see, we've made so many awesome memories, and I know we'll only make more. Happy valentines day Bun <3";
  }

  private resize(): void {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    if (this.runtimes.length > 0) {
      const runtime = this.getCurrentRuntime();
      const feetX = this.player.x + this.player.width * 0.5;
      this.player.y = this.getGroundYAt(runtime.terrain, feetX) - this.player.height;
    }
  }

  private loop(time: number): void {
    const dt = Math.min(0.033, Math.max(0.001, (time - this.lastFrame) / 1000));
    this.lastFrame = time;

    if (this.state === GameState.PLAYING) {
      this.update(dt);
    }

    this.render();
    requestAnimationFrame((next) => this.loop(next));
  }

  private update(dt: number): void {
    this.elapsedTime += dt;
    this.updateTransition(dt);
    if (this.transitioning) {
      return;
    }

    if (this.updatePipeTravel(dt)) {
      const activeLevel = this.getCurrentLevel();
      const cameraTarget = this.player.x - this.width * 0.32;
      this.cameraX = clamp(cameraTarget, 0, activeLevel.length - this.width);
      this.updateHUD();
      return;
    }

    const level = this.getCurrentLevel();
    const runtime = this.getCurrentRuntime();

    const speed = 820;
    const accel = 3000;
    const drag = 0.9;
    const gravity = 1980;
    const jumpPower = 920;

    const horizontalInput = this.input.horizontal();
    this.player.vx += horizontalInput * accel * dt;
    this.player.vx *= drag;
    this.player.vx = clamp(this.player.vx, -speed, speed);

    if (this.input.wantsJump() && this.player.onGround) {
      this.player.vy = -jumpPower;
      this.player.onGround = false;
      this.audio.beep('jump', this.settings.sfx);
    }

    this.player.vy += gravity * dt;

    this.player.x += this.player.vx * dt;
    this.resolveHorizontal(level.length);

    this.player.y += this.player.vy * dt;
    this.resolveVertical(runtime, dt);
    this.applyBouncePads(runtime);

    if (this.player.y > this.height + 400) {
      this.resetPlayer(Math.max(110, this.player.x - 200));
    }

    this.collect(runtime.collectibles);
    this.tryEnterExitPipe(runtime);

    const cameraTarget = this.player.x - this.width * 0.32;
    this.cameraX = clamp(cameraTarget, 0, level.length - this.width);
    this.updateHUD();
  }

  private updateTransition(dt: number): void {
    if (!this.transitioning) {
      return;
    }

    const speed = 1.45;
    if (this.transitionDirection === 'out') {
      this.transitionAlpha = Math.min(1, this.transitionAlpha + speed * dt);
      if (this.transitionAlpha >= 1) {
        this.currentLevelIndex = this.transitionTargetIndex;
        this.resetPlayer(110);
        this.cameraX = 0;
        this.updateHUD();
        this.audio.setAmbient(this.currentLevelIndex, this.settings.music);
        this.transitionDirection = 'in';
      }
    } else {
      this.transitionAlpha = Math.max(0, this.transitionAlpha - speed * dt);
      if (this.transitionAlpha <= 0) {
        this.transitioning = false;
      }
    }
  }

  private resolveHorizontal(levelLength: number): void {
    const minX = 10;
    const maxX = levelLength - this.player.width - 10;
    if (this.player.x < minX) {
      this.player.x = minX;
      this.player.vx = 0;
    } else if (this.player.x > maxX) {
      this.player.x = maxX;
      this.player.vx = 0;
    }
  }

  private resolveVertical(runtime: LevelRuntime, dt: number): void {
    this.player.onGround = false;
    const terrain = runtime.terrain;
    const feetX = this.player.x + this.player.width * 0.5;
    let landingY = this.getGroundYAt(terrain, feetX);
    if (this.isGapAt(runtime.gaps, feetX)) {
      landingY = Number.POSITIVE_INFINITY;
    }
    const playerBottom = this.player.y + this.player.height;
    const prevBottom = playerBottom - this.player.vy * (1 / 60);
    const playerLeft = this.player.x;
    const playerRight = this.player.x + this.player.width;

    for (const platform of runtime.platforms) {
      const py = platform.yRatio * this.height;
      const px = platform.x;
      const pw = platform.width;
      const overlap = playerRight > px + 8 && playerLeft < px + pw - 8;
      const crossing = this.player.vy >= 0 && prevBottom <= py && playerBottom >= py;
      if (overlap && crossing && py < landingY) {
        landingY = py;
      }
    }

    for (const platform of runtime.movingPlatforms) {
      const moving = this.getMovingPlatformState(platform);
      const py = moving.y;
      const px = moving.x;
      const pw = platform.width;
      const overlap = playerRight > px + 8 && playerLeft < px + pw - 8;
      const crossing = this.player.vy >= 0 && prevBottom <= py && playerBottom >= py;
      if (overlap && crossing && py < landingY) {
        landingY = py;
        this.player.x += moving.vx * dt;
      }
    }

    const landed = this.player.vy >= 0 && prevBottom <= landingY && playerBottom >= landingY;
    const nearGround = this.player.vy >= 0 && Math.abs(playerBottom - landingY) <= 7;
    if (landed || nearGround) {
      this.player.y = landingY - this.player.height;
      this.player.vy = 0;
      this.player.onGround = true;
    }
  }

  private applyBouncePads(runtime: LevelRuntime): void {
    if (!this.player.onGround || this.player.vy < -20) {
      return;
    }
    const feetX = this.player.x + this.player.width * 0.5;
    const feetY = this.player.y + this.player.height;
    for (const pad of runtime.bouncePads) {
      const px = pad.x;
      const py = pad.yRatio * this.height;
      if (feetX >= px && feetX <= px + pad.width && Math.abs(feetY - py) <= 14) {
        this.player.vy = -pad.power;
        this.player.onGround = false;
        this.audio.beep('jump', this.settings.sfx);
        if (this.settings.haptics && navigator.vibrate) {
          navigator.vibrate(24);
        }
        return;
      }
    }
  }

  private getMovingPlatformState(platform: MovingPlatform): { x: number; y: number; vx: number } {
    const omega = platform.speed;
    const offset = Math.sin(this.elapsedTime * omega + platform.phase) * platform.range;
    const vx = Math.cos(this.elapsedTime * omega + platform.phase) * platform.range * omega;
    return { x: platform.baseX + offset, y: platform.yRatio * this.height, vx };
  }

  private isGapAt(gaps: GapSegment[], x: number): boolean {
    for (const gap of gaps) {
      if (x >= gap.x && x <= gap.x + gap.width) {
        return true;
      }
    }
    return false;
  }

  private collect(collectibles: Collectible[]): void {
    for (const item of collectibles) {
      if (item.collected) {
        continue;
      }

      const cx = item.x;
      const cy = item.yRatio * this.height;
      const px = this.player.x + this.player.width * 0.5;
      const py = this.player.y + this.player.height * 0.5;
      const dist = Math.hypot(cx - px, cy - py);

      if (dist < item.radius + Math.min(this.player.width, this.player.height) * 0.2) {
        item.collected = true;
        this.audio.beep('collect', this.settings.sfx);

        if (item.kind === 'heart') {
          this.memoryHearts += 1;
        } else {
          this.player.hasLavender = true;
          if (this.getCurrentLevel().id === 12) {
            this.finishJourney();
            return;
          }
        }

        if (this.settings.haptics && navigator.vibrate) {
          navigator.vibrate(30);
        }
      }
    }
  }

  private completeLevel(): void {
    const isFinalLevel = this.currentLevelIndex >= LEVELS.length - 1;
    const nextIndex = Math.min(LEVELS.length - 1, this.currentLevelIndex + 1);
    this.startPipeTravel(nextIndex, isFinalLevel);
  }

  private startPipeTravel(targetLevelIndex: number, isFinal: boolean): void {
    const runtime = this.getCurrentRuntime();
    const endPipe = this.getPipeRect(runtime, runtime.exitPipeX);
    this.player.x = endPipe.x + endPipe.width * 0.5 - this.player.width * 0.5;
    this.player.y = endPipe.y - this.player.height;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.onGround = true;
    this.pipeTravel = {
      phase: 'descending',
      targetLevelIndex,
      isFinal
    };
  }

  private updatePipeTravel(dt: number): boolean {
    if (!this.pipeTravel) {
      return false;
    }

    const runtime = this.getCurrentRuntime();
    const descendSpeed = clamp(this.height * PIPE_DESCEND_SPEED_RATIO, 110, 150);
    const ascendSpeed = clamp(this.height * PIPE_ASCEND_SPEED_RATIO, 130, 200);
    const activePipeX = this.pipeTravel.phase === 'descending' ? runtime.exitPipeX : runtime.entryPipeX;
    const pipe = this.getPipeRect(runtime, activePipeX);
    this.player.x = pipe.x + pipe.width * 0.5 - this.player.width * 0.5;
    this.player.vx = 0;
    this.player.vy = 0;

    if (this.pipeTravel.phase === 'descending') {
      this.player.y += descendSpeed * dt;
      if (this.player.y >= pipe.y + pipe.height + 8) {
        if (this.pipeTravel.isFinal) {
          this.pipeTravel = null;
          this.finishJourney();
          return true;
        }

        this.currentLevelIndex = this.pipeTravel.targetLevelIndex;
        this.audio.setAmbient(this.currentLevelIndex, this.settings.music);
        const nextRuntime = this.getCurrentRuntime();
        const nextPipe = this.getPipeRect(nextRuntime, nextRuntime.entryPipeX);
        this.player.x = nextPipe.x + nextPipe.width * 0.5 - this.player.width * 0.5;
        this.player.y = nextPipe.y + nextPipe.height + 8;
        this.pipeTravel.phase = 'ascending';
      }
    } else {
      this.player.y -= ascendSpeed * dt;
      const standY = pipe.y - this.player.height;
      if (this.player.y <= standY) {
        this.player.y = standY;
        this.player.onGround = true;
        this.pipeTravel = null;
      }
    }

    return true;
  }

  private tryEnterExitPipe(runtime: LevelRuntime): void {
    if (this.pipeTravel) {
      return;
    }
    if (this.getCurrentLevel().id === 12) {
      return;
    }
    const pipe = this.getPipeRect(runtime, runtime.exitPipeX);
    const playerCenterX = this.player.x + this.player.width * 0.5;
    const playerBottom = this.player.y + this.player.height;
    const withinPipeX = playerCenterX >= pipe.x + 6 && playerCenterX <= pipe.x + pipe.width - 6;
    const nearTop = playerBottom >= pipe.y - 26;
    const reachedEnd = this.player.x >= pipe.x - this.player.width * 0.4;
    if ((withinPipeX && nearTop && this.player.onGround) || reachedEnd) {
      this.completeLevel();
    }
  }

  private beginTransitionLabel(label: string): void {
    this.transitionTargetIndex = this.currentLevelIndex;
    this.transitionDirection = 'in';
    this.transitioning = true;
    this.transitionAlpha = 0.92;
    this.transitionLabel = label;
  }

  private resetPlayer(x = 120): void {
    this.player.x = x;
    const runtime = this.getCurrentRuntime();
    const feetX = this.player.x + this.player.width * 0.5;
    this.player.y = this.getGroundYAt(runtime.terrain, feetX) - this.player.height;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.onGround = true;
  }

  private updateHUD(): void {
    const level = this.getCurrentLevel();
    this.levelName.textContent = `Memory ${this.currentLevelIndex}: ${level.title}`;
    this.hudInfo.textContent = `Hearts: ${this.memoryHearts}`;
  }

  private render(): void {
    const level = this.getCurrentLevel();
    const runtime = this.getCurrentRuntime();
    const showPipes = level.id !== 12;

    this.drawBackground(level);
    this.drawDecorations(runtime.decorations, level.decorationType, level.palette.accent);
    this.drawTerrain(level, runtime.terrain, runtime.gaps);
    if (showPipes) {
      this.drawPipes(runtime, 'back');
    }
    this.drawChallengePlatforms(level, runtime.platforms);
    this.drawMovingPlatforms(level, runtime.movingPlatforms);
    this.drawBouncePads(runtime.bouncePads);
    this.drawCollectibles(runtime.collectibles);
    this.drawPlayer();
    if (showPipes) {
      this.drawPipes(runtime, 'front');
    }
    this.drawMoodOverlay(level);

    if (this.transitionAlpha > 0.001) {
      this.drawTransition();
    }
  }

  private drawBackground(level: LevelDefinition): void {
    const levelImage = this.backgroundImages[this.currentLevelIndex];
    if (levelImage && levelImage.complete && levelImage.naturalWidth > 0 && levelImage.naturalHeight > 0) {
      this.drawLevelBackgroundImage(levelImage, level.length, BACKGROUND_PARALLAX);
      this.ctx.fillStyle = level.palette.haze;
      this.ctx.fillRect(0, 0, this.width, this.height);
      return;
    }

    const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
    gradient.addColorStop(0, level.palette.skyTop);
    gradient.addColorStop(1, level.palette.skyBottom);

    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, 0, this.width, this.height);

    this.ctx.fillStyle = level.palette.haze;
    for (let i = 0; i < 6; i += 1) {
      const x = i * 260 - this.cameraX * (0.15 + i * 0.02) - 140;
      const y = this.height * (0.24 + i * 0.1);
      const w = 320 + i * 42;
      const h = 90 + i * 16;
      this.ctx.beginPath();
      this.ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
      this.ctx.fill();
    }

    this.drawLevelSetPieces(level);
  }

  private drawLevelBackgroundImage(image: HTMLImageElement, levelLength: number, parallax: number): void {
    const scale = Math.max(this.width / image.naturalWidth, this.height / image.naturalHeight);
    const drawWidth = image.naturalWidth * scale;
    const drawHeight = image.naturalHeight * scale;
    const y = (this.height - drawHeight) * 0.5;
    const scrollRange = Math.max(1, levelLength - this.width);
    const panRange = Math.max(0, drawWidth - this.width);
    const pan = panRange * clamp((this.cameraX * parallax) / scrollRange, 0, 1);
    const x = -pan;
    this.ctx.drawImage(image, x, y, drawWidth, drawHeight);
  }

  private preloadBackgrounds(): void {
    LEVEL_BACKGROUND_PATHS.forEach((path, index) => {
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => {
        this.backgroundImages[index] = image;
        console.log('[Backgrounds]', `Loaded level ${index}: ${path}`);
        this.rebuildTerrainFromBackground(index, image);
      };
      image.onerror = () => {
        console.log('[Backgrounds]', `Failed to load level ${index}: ${path}`);
        this.backgroundImages[index] = null;
      };
      image.src = path;
    });
  }

  private preloadCollectibles(): void {
    (Object.keys(COLLECTIBLE_IMAGE_PATHS) as Array<Collectible['kind']>).forEach((kind) => {
      const path = COLLECTIBLE_IMAGE_PATHS[kind];
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => {
        this.collectibleImages[kind] = image;
        console.log('[Collectibles]', `Loaded ${kind}: ${path}`);
      };
      image.onerror = () => {
        console.log('[Collectibles]', `Failed to load ${kind}: ${path}`);
        this.collectibleImages[kind] = null;
      };
      image.src = path;
    });
  }

  private preloadPlayerSprite(): void {
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => {
      this.playerSprite = image;
      console.log('[Player]', `Loaded sprite: ${PLAYER_SPRITE_PATH}`);
    };
    image.onerror = () => {
      this.playerSprite = null;
      console.log('[Player]', `Failed to load sprite: ${PLAYER_SPRITE_PATH}`);
    };
    image.src = PLAYER_SPRITE_PATH;
  }

  private rebuildTerrainFromBackground(levelIndex: number, image: HTMLImageElement): void {
    const level = LEVELS[levelIndex];
    const runtime = this.runtimes[levelIndex];
    if (!level || !runtime) {
      return;
    }

    const silhouette = extractSilhouetteRatios(image, Math.max(96, Math.floor(level.length / 26)));
    if (silhouette.length < 3) {
      console.log('[Terrain]', `Silhouette extraction fallback for level ${levelIndex}`);
      return;
    }

    runtime.terrain = silhouette.map((yRatio, i) => ({
      x: (i / (silhouette.length - 1)) * level.length,
      yRatio
    }));
    if (level.id === 0) {
      const doorStart = level.length * 0.72;
      for (const node of runtime.terrain) {
        if (node.x >= doorStart) {
          node.yRatio = 0.86;
        }
      }
    }
    const regenRng = mulberry32(8888 + levelIndex * 3211);
    runtime.gaps = buildGaps(level, regenRng);
    runtime.entryPipeX = findPipeAnchorX(level, runtime.terrain, runtime.gaps, 150, 'right');
    runtime.exitPipeX = findPipeAnchorX(level, runtime.terrain, runtime.gaps, level.length - 190, 'left');
    runtime.movingPlatforms = buildMovingPlatforms(level, runtime.terrain, runtime.gaps, regenRng);
    tuneMovingPlatformsForLevel(level, runtime.movingPlatforms);
    runtime.platforms = buildChallengePlatforms(
      level,
      runtime.terrain,
      runtime.gaps,
      runtime.movingPlatforms,
      regenRng
    );
    tunePlatformsForLevel(level, runtime.platforms);
    runtime.bouncePads = buildBouncePads(level, runtime.terrain, runtime.gaps, regenRng);
    this.alignCollectiblesToTerrain(level, runtime);

    if (this.currentLevelIndex === levelIndex && this.state !== GameState.START) {
      const feetX = this.player.x + this.player.width * 0.5;
      this.player.y = this.getGroundYAt(runtime.terrain, feetX) - this.player.height;
      this.player.vy = 0;
      this.player.onGround = true;
    }

    console.log('[Terrain]', `Silhouette terrain rebuilt for level ${levelIndex}`);
  }

  private alignCollectiblesToTerrain(level: LevelDefinition, runtime: LevelRuntime): void {
    for (const item of runtime.collectibles) {
      const platform = findNearbyPlatform(runtime.platforms, item.x);
      const mover = findNearbyMovingPlatform(runtime.movingPlatforms, item.x);
      const anchorY = platform
        ? platform.yRatio
        : mover
          ? mover.yRatio
          : sampleTerrainRatio(runtime.terrain, item.x);
      let lift = item.kind === 'lavender' ? 0.12 : 0.12 + ((Math.sin(item.x * 0.015) + 1) * 0.02) / 2;
      if (level.id === 0 && item.kind === 'heart') {
        lift = 0.085;
      } else if (level.id === 3 && item.kind === 'heart') {
        lift = 0.09;
      }
      item.yRatio = clamp(anchorY - lift, 0.3, 0.78);
    }
  }

  private drawLevelSetPieces(level: LevelDefinition): void {
    switch (level.id) {
      case 0:
        this.drawNightStreet(level);
        break;
      case 1:
        this.drawBollywoodBackdrop();
        break;
      case 2:
        this.drawVoidBackdrop();
        break;
      case 3:
        this.drawMikesChickenBackdrop();
        break;
      case 4:
        this.drawBagelLakeBackdrop();
        break;
      case 5:
        this.drawSplitFictionBackdrop();
        break;
      case 6:
        this.drawJazzAndArboretumBackdrop(level.length);
        break;
      case 7:
        this.drawTrunkPosterBackdrop(level.length);
        break;
      case 8:
        this.drawChristmasBackdrop();
        break;
      case 9:
        this.drawOlympicParkBackdrop();
        break;
      case 10:
        this.drawItTakesTwoBackdrop();
        break;
      case 11:
        this.drawPigNoseBackdrop();
        break;
      case 12:
        this.drawFinaleBackdrop(level.length);
        break;
      default:
        break;
    }
  }

  private drawNightStreet(level: LevelDefinition): void {
    const moonX = this.width * 0.82 - this.cameraX * 0.05;
    const moonY = this.height * 0.2;
    this.ctx.fillStyle = 'rgba(245, 241, 210, 0.9)';
    this.ctx.beginPath();
    this.ctx.arc(moonX, moonY, this.width * 0.045, 0, Math.PI * 2);
    this.ctx.fill();

    const skylineY = this.height * 0.52;
    this.ctx.fillStyle = 'rgba(17, 24, 52, 0.9)';
    for (let i = 0; i < 10; i += 1) {
      const x = i * 170 - this.cameraX * 0.22 - 100;
      const h = 90 + (i % 4) * 36;
      this.ctx.fillRect(x, skylineY - h, 120, h);
      this.ctx.fillStyle = 'rgba(255, 223, 146, 0.65)';
      this.ctx.fillRect(x + 22, skylineY - h + 18, 16, 22);
      this.ctx.fillRect(x + 58, skylineY - h + 32, 16, 22);
      this.ctx.fillStyle = 'rgba(17, 24, 52, 0.9)';
    }

    const roadY = this.height * 0.88;
    this.ctx.fillStyle = 'rgba(20, 24, 36, 0.96)';
    this.ctx.fillRect(0, roadY, this.width, this.height - roadY);
    this.ctx.fillStyle = 'rgba(255, 250, 210, 0.5)';
    for (let i = 0; i < 6; i += 1) {
      const x = i * 280 - this.cameraX * 0.5 - 170;
      this.ctx.fillRect(x, roadY + 14, 120, 5);
    }

    const house = this.getIntroHouseRect(level);
    this.ctx.fillStyle = '#1a1b2f';
    this.ctx.fillRect(house.x - this.cameraX, house.y, house.w, house.h);
    this.ctx.strokeStyle = '#c9d8ff';
    this.ctx.lineWidth = 3;
    this.ctx.strokeRect(house.x - this.cameraX, house.y, house.w, house.h);
    this.ctx.fillStyle = '#ffdf88';
    this.ctx.fillRect(house.x + 38 - this.cameraX, house.y + 40, 62, 52);
    this.ctx.fillRect(house.x + 220 - this.cameraX, house.y + 62, 58, 48);

    const door = this.getIntroDoorRect(level);
    this.ctx.fillStyle = '#2d2037';
    this.ctx.fillRect(door.x - this.cameraX, door.y, door.w, door.h);
    this.ctx.fillStyle = '#f5e0ff';
    this.ctx.font = `700 ${Math.floor(this.width * 0.015)}px "Trebuchet MS", sans-serif`;
    this.ctx.textAlign = 'center';
    this.ctx.fillText('Enter', door.x + door.w * 0.5 - this.cameraX, door.y - 14);
  }

  private drawBollywoodBackdrop(): void {
    const palaceY = this.height * 0.62;
    this.ctx.fillStyle = 'rgba(128, 42, 92, 0.3)';
    this.ctx.fillRect(0, palaceY - this.height * 0.24, this.width, this.height * 0.24);
    this.ctx.fillStyle = 'rgba(246, 189, 96, 0.55)';
    for (let i = 0; i < 9; i += 1) {
      const x = i * 180 - this.cameraX * 0.3 - 110;
      this.ctx.beginPath();
      this.ctx.moveTo(x, palaceY - 90);
      this.ctx.lineTo(x + 55, palaceY - 150);
      this.ctx.lineTo(x + 110, palaceY - 90);
      this.ctx.closePath();
      this.ctx.fill();
    }

    for (let i = 0; i < 8; i += 1) {
      const x = i * 210 - this.cameraX * 0.42 - 120;
      const y = this.height * 0.22 + (i % 3) * 24;
      this.ctx.strokeStyle = i % 2 === 0 ? '#ffe785' : '#ff90ca';
      this.ctx.lineWidth = 3;
      this.ctx.beginPath();
      this.ctx.moveTo(x, y);
      this.ctx.quadraticCurveTo(x + 50, y + 24, x + 100, y);
      this.ctx.stroke();
    }
  }

  private drawVoidBackdrop(): void {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
    this.ctx.fillRect(0, this.height * 0.14, this.width, this.height * 0.56);
    this.ctx.strokeStyle = 'rgba(176, 190, 255, 0.45)';
    this.ctx.lineWidth = 2;
    for (let i = 0; i < 7; i += 1) {
      const x = this.width * (0.12 + i * 0.13) - this.cameraX * (0.1 + i * 0.01);
      this.ctx.beginPath();
      this.ctx.moveTo(x, this.height * 0.18);
      this.ctx.lineTo(x + (i % 2 === 0 ? 40 : -40), this.height * 0.62);
      this.ctx.stroke();
    }
    this.ctx.fillStyle = 'rgba(203, 214, 255, 0.14)';
    this.ctx.beginPath();
    this.ctx.ellipse(this.width * 0.5, this.height * 0.77, this.width * 0.35, 56, 0, 0, Math.PI * 2);
    this.ctx.fill();
  }

  private drawMikesChickenBackdrop(): void {
    const wallY = this.height * 0.12;
    const wallH = this.height * 0.58;
    this.ctx.fillStyle = '#3f2418';
    this.ctx.fillRect(0, wallY, this.width, wallH);
    this.ctx.fillStyle = '#e8b578';
    this.ctx.fillRect(0, this.height * 0.62, this.width, this.height * 0.12);

    this.ctx.fillStyle = '#f8ce67';
    this.ctx.fillRect(this.width * 0.23, this.height * 0.18, this.width * 0.54, this.height * 0.12);
    this.ctx.fillStyle = '#4b2a14';
    this.ctx.font = `700 ${Math.floor(this.width * 0.03)}px "Trebuchet MS", sans-serif`;
    this.ctx.textAlign = 'center';
    this.ctx.fillText("MIKE'S CHICKEN", this.width * 0.5, this.height * 0.255);

    this.ctx.fillStyle = '#b76a35';
    for (let i = 0; i < 4; i += 1) {
      const boothX = this.width * (0.07 + i * 0.24) - this.cameraX * 0.08;
      this.ctx.fillRect(boothX, this.height * 0.48, this.width * 0.17, this.height * 0.12);
    }

    for (let i = 0; i < 8; i += 1) {
      const x = i * 190 - this.cameraX * 0.28 - 110;
      const y = this.height * (0.33 + (i % 3) * 0.09);
      drawDrumstick(this.ctx, x, y, 0.95 + (i % 2) * 0.16);
    }
  }

  private drawBagelLakeBackdrop(): void {
    const lakeTop = this.height * 0.56;
    const moonX = this.width * 0.2 - this.cameraX * 0.06;
    this.ctx.fillStyle = 'rgba(250, 244, 206, 0.88)';
    this.ctx.beginPath();
    this.ctx.arc(moonX, this.height * 0.17, this.width * 0.035, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.fillStyle = 'rgba(40, 58, 102, 0.35)';
    this.ctx.beginPath();
    this.ctx.moveTo(0, lakeTop);
    this.ctx.lineTo(this.width * 0.16, this.height * 0.44);
    this.ctx.lineTo(this.width * 0.34, lakeTop);
    this.ctx.lineTo(this.width * 0.5, this.height * 0.46);
    this.ctx.lineTo(this.width * 0.66, lakeTop);
    this.ctx.lineTo(this.width * 0.8, this.height * 0.45);
    this.ctx.lineTo(this.width, lakeTop);
    this.ctx.lineTo(this.width, this.height);
    this.ctx.lineTo(0, this.height);
    this.ctx.closePath();
    this.ctx.fill();

    const lakeGradient = this.ctx.createLinearGradient(0, lakeTop, 0, this.height);
    lakeGradient.addColorStop(0, 'rgba(123, 169, 255, 0.52)');
    lakeGradient.addColorStop(1, 'rgba(21, 43, 96, 0.88)');
    this.ctx.fillStyle = lakeGradient;
    this.ctx.fillRect(0, lakeTop, this.width, this.height - lakeTop);

    this.ctx.strokeStyle = 'rgba(225, 238, 255, 0.34)';
    this.ctx.lineWidth = 2;
    for (let i = 0; i < 8; i += 1) {
      const y = lakeTop + 20 + i * 16;
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.quadraticCurveTo(this.width * 0.5, y + 12, this.width, y + 2);
      this.ctx.stroke();
    }

    for (let i = 0; i < 6; i += 1) {
      const x = i * 240 - this.cameraX * 0.22 - 140;
      const y = this.height * (0.39 + (i % 2) * 0.09);
      drawBagel(this.ctx, x, y, 32 + (i % 2) * 4);
    }
  }

  private drawSplitFictionBackdrop(): void {
    for (let i = 0; i < 9; i += 1) {
      const x = i * 180 - this.cameraX * (0.22 + (i % 3) * 0.04) - 110;
      const y = this.height * (0.2 + (i % 4) * 0.1);
      const w = 90 + (i % 3) * 36;
      const h = 120 + (i % 2) * 40;
      this.ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 153, 227, 0.24)' : 'rgba(135, 222, 255, 0.22)';
      this.ctx.beginPath();
      this.ctx.moveTo(x, y);
      this.ctx.lineTo(x + w, y - 18);
      this.ctx.lineTo(x + w - 20, y + h);
      this.ctx.lineTo(x - 10, y + h - 12);
      this.ctx.closePath();
      this.ctx.fill();
    }
  }

  private drawJazzAndArboretumBackdrop(levelLength: number): void {
    const split = levelLength * 0.55 - this.cameraX;
    const leftW = Math.max(0, Math.min(this.width, split));

    this.ctx.fillStyle = 'rgba(37, 20, 50, 0.62)';
    this.ctx.fillRect(0, this.height * 0.14, leftW, this.height * 0.58);
    this.ctx.fillStyle = '#ffd59a';
    for (let i = 0; i < 4; i += 1) {
      const x = leftW * (0.16 + i * 0.18);
      this.ctx.fillRect(x, this.height * 0.3, 5, this.height * 0.3);
      this.ctx.beginPath();
      this.ctx.arc(x + 2.5, this.height * 0.27, 12, 0, Math.PI * 2);
      this.ctx.fill();
    }
    this.ctx.fillStyle = 'rgba(255, 240, 220, 0.25)';
    this.ctx.beginPath();
    this.ctx.arc(leftW * 0.28, this.height * 0.56, 40, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.strokeStyle = '#ffd59a';
    this.ctx.lineWidth = 4;
    this.ctx.beginPath();
    this.ctx.moveTo(leftW * 0.28, this.height * 0.56);
    this.ctx.quadraticCurveTo(leftW * 0.33, this.height * 0.44, leftW * 0.39, this.height * 0.52);
    this.ctx.stroke();

    this.ctx.fillStyle = 'rgba(139, 208, 154, 0.42)';
    this.ctx.fillRect(Math.max(0, split), this.height * 0.14, this.width, this.height * 0.58);
    for (let i = 0; i < 10; i += 1) {
      const x = split + i * 120 - this.cameraX * 0.03;
      this.drawPineTree(x, this.height * 0.72, 0.8 + (i % 3) * 0.2, '#5d9360', '#445a3e');
      this.ctx.fillStyle = 'rgba(189, 146, 255, 0.35)';
      this.ctx.beginPath();
      this.ctx.arc(x + 6, this.height * 0.56, 22, 0, Math.PI * 2);
      this.ctx.fill();
    }
  }

  private drawTrunkPosterBackdrop(levelLength: number): void {
    const x = levelLength * 0.6 - this.cameraX;
    const y = this.height * 0.64;
    this.ctx.fillStyle = 'rgba(56, 43, 62, 0.48)';
    this.ctx.fillRect(0, this.height * 0.56, this.width, this.height * 0.26);

    for (let i = 0; i < 3; i += 1) {
      const lx = this.width * (0.15 + i * 0.35) - this.cameraX * 0.06;
      this.ctx.fillStyle = '#f9de9b';
      this.ctx.fillRect(lx, this.height * 0.2, 8, this.height * 0.42);
      this.ctx.beginPath();
      this.ctx.arc(lx + 4, this.height * 0.2, 20, 0, Math.PI * 2);
      this.ctx.fill();
    }

    this.ctx.fillStyle = '#352a39';
    this.ctx.fillRect(x, y, 280, 84);
    this.ctx.fillStyle = '#94657e';
    this.ctx.fillRect(x + 180, y - 72, 84, 72);
    this.ctx.fillStyle = '#ffeef6';
    this.ctx.fillRect(x + 186, y - 66, 72, 54);
    this.ctx.fillStyle = '#442235';
    this.ctx.font = `700 ${Math.floor(this.width * 0.012)}px "Trebuchet MS", sans-serif`;
    this.ctx.textAlign = 'center';
    this.ctx.fillText('Will you?', x + 222, y - 34);
    this.ctx.fillText('Be Mine', x + 222, y - 18);
    this.ctx.fillStyle = '#15151a';
    this.ctx.beginPath();
    this.ctx.arc(x + 52, y + 90, 24, 0, Math.PI * 2);
    this.ctx.arc(x + 212, y + 90, 24, 0, Math.PI * 2);
    this.ctx.fill();
  }

  private drawChristmasBackdrop(): void {
    this.ctx.fillStyle = 'rgba(233, 245, 255, 0.18)';
    this.ctx.fillRect(0, this.height * 0.66, this.width, this.height * 0.2);
    for (let i = 0; i < 9; i += 1) {
      const x = i * 170 - this.cameraX * 0.3 - 110;
      this.drawPineTree(x, this.height * 0.78, 1 + (i % 3) * 0.12, '#2c6f57', '#4b3a24');
      this.ctx.fillStyle = i % 3 === 0 ? '#ffd45f' : i % 3 === 1 ? '#ff7e9f' : '#7fe9ff';
      this.ctx.beginPath();
      this.ctx.arc(x + 2, this.height * 0.66, 4, 0, Math.PI * 2);
      this.ctx.fill();
    }
    this.ctx.strokeStyle = 'rgba(255, 234, 168, 0.75)';
    this.ctx.lineWidth = 2;
    this.ctx.beginPath();
    this.ctx.moveTo(0, this.height * 0.25);
    for (let i = 0; i <= 12; i += 1) {
      const px = (this.width / 12) * i;
      const py = this.height * (0.25 + (i % 2 === 0 ? 0.01 : 0.04));
      this.ctx.lineTo(px, py);
    }
    this.ctx.stroke();
  }

  private drawOlympicParkBackdrop(): void {
    const mountain = (offset: number, color: string, parallax: number): void => {
      this.ctx.fillStyle = color;
      this.ctx.beginPath();
      this.ctx.moveTo(-80, this.height * 0.8);
      for (let i = 0; i < 7; i += 1) {
        const x = i * (this.width * 0.22) - this.cameraX * parallax + offset;
        const y = this.height * (0.58 - (i % 3) * 0.11);
        this.ctx.lineTo(x, y);
      }
      this.ctx.lineTo(this.width + 120, this.height * 0.85);
      this.ctx.lineTo(this.width + 120, this.height);
      this.ctx.lineTo(-80, this.height);
      this.ctx.closePath();
      this.ctx.fill();
    };
    mountain(0, 'rgba(51, 96, 89, 0.5)', 0.1);
    mountain(120, 'rgba(36, 74, 67, 0.6)', 0.2);
    this.ctx.fillStyle = 'rgba(208, 241, 228, 0.16)';
    this.ctx.fillRect(0, this.height * 0.62, this.width, this.height * 0.2);
    for (let i = 0; i < 8; i += 1) {
      const x = i * 190 - this.cameraX * 0.34 - 115;
      this.drawPineTree(x, this.height * 0.8, 1.1 + (i % 2) * 0.18, '#355f4f', '#2d3a2d');
    }
  }

  private drawItTakesTwoBackdrop(): void {
    for (let i = 0; i < 8; i += 1) {
      const x = i * 170 - this.cameraX * (0.26 + (i % 2) * 0.1) - 110;
      const y = this.height * (0.24 + (i % 3) * 0.14);
      this.ctx.fillStyle = i % 2 === 0 ? 'rgba(252, 216, 103, 0.3)' : 'rgba(126, 240, 255, 0.3)';
      this.ctx.fillRect(x, y, 90, 90);
      this.ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
      this.ctx.beginPath();
      this.ctx.arc(x + 45, y + 45, 22, 0, Math.PI * 2);
      this.ctx.fill();
    }
    this.ctx.strokeStyle = 'rgba(255, 244, 196, 0.5)';
    this.ctx.lineWidth = 4;
    this.ctx.beginPath();
    this.ctx.moveTo(0, this.height * 0.7);
    this.ctx.bezierCurveTo(
      this.width * 0.2,
      this.height * 0.58,
      this.width * 0.5,
      this.height * 0.82,
      this.width,
      this.height * 0.62
    );
    this.ctx.stroke();
  }

  private drawPigNoseBackdrop(): void {
    for (let i = 0; i < 11; i += 1) {
      const x = i * 130 - this.cameraX * 0.38 - 85;
      const y = this.height * (0.2 + (i % 5) * 0.12);
      drawPigNose(this.ctx, x, y, 34 + (i % 3) * 8, 0.32);
    }
    for (let i = 0; i < 20; i += 1) {
      const x = i * 80 - this.cameraX * 0.5 - 50;
      const y = this.height * (0.15 + (i % 7) * 0.1);
      this.ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 247, 165, 0.55)' : 'rgba(178, 244, 255, 0.55)';
      this.ctx.fillRect(x, y, 6, 10);
    }
  }

  private drawFinaleBackdrop(levelLength: number): void {
    this.ctx.fillStyle = 'rgba(18, 8, 34, 0.34)';
    this.ctx.fillRect(0, this.height * 0.52, this.width, this.height * 0.33);

    for (let i = 0; i < 9; i += 1) {
      const x = i * 170 - this.cameraX * (0.14 + (i % 3) * 0.04) - 120;
      const y = this.height * (0.18 + (i % 4) * 0.08);
      this.ctx.strokeStyle = i % 2 === 0 ? 'rgba(255, 210, 120, 0.5)' : 'rgba(255, 164, 205, 0.45)';
      this.ctx.lineWidth = 3;
      this.ctx.beginPath();
      this.ctx.moveTo(x, this.height * 0.86);
      this.ctx.lineTo(x + 40, y);
      this.ctx.stroke();
    }

    for (let i = 0; i < 16; i += 1) {
      const x = i * 120 - this.cameraX * 0.35 - 70;
      const y = this.height * (0.2 + (i % 6) * 0.08);
      drawHeart(this.ctx, x, y, 12 + (i % 3) * 4);
      this.ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 160, 180, 0.5)' : 'rgba(255, 230, 180, 0.5)';
      this.ctx.fill();
    }

    const bannerWorldX = levelLength * 0.54;
    const bannerX = bannerWorldX - this.cameraX;
    const bannerY = this.height * 0.28;
    const maxW = this.width * 0.9;
    const textSize = Math.floor(clamp(this.width * 0.068, 38, 84));
    this.ctx.font = `900 ${textSize}px "Trebuchet MS", "Avenir Next", sans-serif`;
    this.ctx.textAlign = 'center';
    this.ctx.lineJoin = 'round';
    this.ctx.strokeStyle = 'rgba(22, 8, 30, 0.75)';
    this.ctx.lineWidth = 10;
    this.ctx.strokeText('WILL YOU BE MY VALENTINE', clamp(bannerX, maxW * 0.5, this.width - maxW * 0.5), bannerY);
    this.ctx.fillStyle = '#fff2b4';
    this.ctx.shadowColor = 'rgba(255, 186, 220, 0.8)';
    this.ctx.shadowBlur = 18;
    this.ctx.fillText('WILL YOU BE MY VALENTINE', clamp(bannerX, maxW * 0.5, this.width - maxW * 0.5), bannerY);
    this.ctx.shadowBlur = 0;
  }

  private drawPineTree(x: number, baseY: number, scale: number, foliage: string, trunk: string): void {
    const h = 64 * scale;
    this.ctx.fillStyle = trunk;
    this.ctx.fillRect(x - 5 * scale, baseY - h * 0.2, 10 * scale, h * 0.2);
    this.ctx.fillStyle = foliage;
    this.ctx.beginPath();
    this.ctx.moveTo(x, baseY - h);
    this.ctx.lineTo(x - h * 0.42, baseY - h * 0.2);
    this.ctx.lineTo(x + h * 0.42, baseY - h * 0.2);
    this.ctx.closePath();
    this.ctx.fill();
  }

  private drawDecorations(decorations: Decoration[], type: DecorationType, accent: string): void {
    for (const item of decorations) {
      const x = item.x - this.cameraX * item.parallax;
      if (x < -160 || x > this.width + 160) {
        continue;
      }

      const y = item.yRatio * this.height;
      this.ctx.globalAlpha = item.alpha;
      this.ctx.fillStyle = item.color;
      this.ctx.strokeStyle = accent;

      switch (type) {
        case 'star': {
          this.ctx.beginPath();
          this.ctx.arc(x, y, item.size * 0.38, 0, Math.PI * 2);
          this.ctx.fill();
          break;
        }
        case 'tree': {
          this.ctx.fillRect(x - item.size * 0.06, y, item.size * 0.12, item.size * 0.7);
          this.ctx.beginPath();
          this.ctx.arc(x, y, item.size * 0.45, 0, Math.PI * 2);
          this.ctx.fill();
          break;
        }
        case 'snow': {
          this.ctx.beginPath();
          this.ctx.arc(x, y, item.size * 0.2, 0, Math.PI * 2);
          this.ctx.fill();
          break;
        }
        case 'emoji': {
          this.ctx.beginPath();
          this.ctx.arc(x, y, item.size * 0.5, 0, Math.PI * 2);
          this.ctx.fill();
          this.ctx.fillStyle = '#6f2a4f';
          this.ctx.beginPath();
          this.ctx.ellipse(x - item.size * 0.1, y, item.size * 0.08, item.size * 0.16, 0, 0, Math.PI * 2);
          this.ctx.ellipse(x + item.size * 0.1, y, item.size * 0.08, item.size * 0.16, 0, 0, Math.PI * 2);
          this.ctx.fill();
          break;
        }
        case 'note': {
          this.ctx.fillRect(x - 2, y - item.size * 0.3, 4, item.size * 0.5);
          this.ctx.beginPath();
          this.ctx.arc(x + item.size * 0.15, y + item.size * 0.2, item.size * 0.15, 0, Math.PI * 2);
          this.ctx.fill();
          break;
        }
        default: {
          this.ctx.beginPath();
          this.ctx.arc(x, y, item.size * 0.45, 0, Math.PI * 2);
          this.ctx.fill();
          break;
        }
      }
    }

    this.ctx.globalAlpha = 1;
  }

  private followTerrain(terrain: TerrainNode[]): void {
    const feetX = this.player.x + this.player.width * 0.5;
    const groundY = this.getGroundYAt(terrain, feetX);
    this.player.y = groundY - this.player.height;
    this.player.vy = 0;
    this.player.onGround = true;
  }

  private getGroundYAt(terrain: TerrainNode[], worldX: number): number {
    const ratio = sampleTerrainRatio(terrain, worldX);
    return ratio * this.height;
  }

  private drawTerrain(level: LevelDefinition, terrain: TerrainNode[], gaps: GapSegment[]): void {
    if (terrain.length < 2) {
      return;
    }

    const firstX = terrain[0]!.x;
    const lastX = terrain[terrain.length - 1]!.x;
    const sortedGaps = [...gaps].sort((a, b) => a.x - b.x);
    const spans: Array<{ start: number; end: number }> = [];
    let cursor = firstX;
    for (const gap of sortedGaps) {
      const gapStart = clamp(gap.x, firstX, lastX);
      const gapEnd = clamp(gap.x + gap.width, firstX, lastX);
      if (gapStart > cursor + 2) {
        spans.push({ start: cursor, end: gapStart });
      }
      cursor = Math.max(cursor, gapEnd);
    }
    if (cursor < lastX - 2) {
      spans.push({ start: cursor, end: lastX });
    }
    if (spans.length === 0) {
      spans.push({ start: firstX, end: lastX });
    }

    const sampleStep = 16;
    for (const span of spans) {
      this.ctx.save();
      this.ctx.globalAlpha = 0.17;
      this.ctx.fillStyle = level.palette.platform;
      this.ctx.beginPath();
      const startY = sampleTerrainRatio(terrain, span.start) * this.height;
      this.ctx.moveTo(span.start - this.cameraX, startY);
      for (let wx = span.start + sampleStep; wx < span.end; wx += sampleStep) {
        const wy = sampleTerrainRatio(terrain, wx) * this.height;
        this.ctx.lineTo(wx - this.cameraX, wy);
      }
      const endY = sampleTerrainRatio(terrain, span.end) * this.height;
      this.ctx.lineTo(span.end - this.cameraX, endY);
      this.ctx.lineTo(span.end - this.cameraX, this.height + 80);
      this.ctx.lineTo(span.start - this.cameraX, this.height + 80);
      this.ctx.closePath();
      this.ctx.fill();
      this.ctx.restore();

      this.ctx.save();
      this.ctx.globalAlpha = 0.62;
      this.ctx.strokeStyle = level.palette.accent;
      this.ctx.lineWidth = 4;
      this.ctx.beginPath();
      this.ctx.moveTo(span.start - this.cameraX, startY);
      for (let wx = span.start + sampleStep; wx < span.end; wx += sampleStep) {
        const wy = sampleTerrainRatio(terrain, wx) * this.height;
        this.ctx.lineTo(wx - this.cameraX, wy);
      }
      this.ctx.lineTo(span.end - this.cameraX, sampleTerrainRatio(terrain, span.end) * this.height);
      this.ctx.stroke();
      this.ctx.restore();
    }

    if (gaps.length > 0) {
      this.drawGaps(level, terrain, gaps);
    }
  }

  private drawChallengePlatforms(level: LevelDefinition, platforms: ChallengePlatform[]): void {
    for (let i = 0; i < platforms.length; i += 1) {
      const platform = platforms[i]!;
      const x = platform.x - this.cameraX;
      if (x + platform.width < -50 || x > this.width + 50) {
        continue;
      }
      const y = platform.yRatio * this.height;
      this.drawThemedPlatform(level.id, i, x, y, platform.width, 22);
    }
  }

  private drawMovingPlatforms(level: LevelDefinition, platforms: MovingPlatform[]): void {
    for (let i = 0; i < platforms.length; i += 1) {
      const platform = platforms[i]!;
      const moving = this.getMovingPlatformState(platform);
      const x = moving.x - this.cameraX;
      if (x + platform.width < -50 || x > this.width + 50) {
        continue;
      }
      const y = moving.y;
      this.drawThemedPlatform(level.id, i + 200, x, y, platform.width, 20);

      this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      this.ctx.lineWidth = 1.5;
      this.ctx.setLineDash([4, 4]);
      const railLeft = platform.baseX - platform.range - this.cameraX;
      const railRight = platform.baseX + platform.range + platform.width - this.cameraX;
      this.ctx.beginPath();
      this.ctx.moveTo(railLeft, y + 10);
      this.ctx.lineTo(railRight, y + 10);
      this.ctx.stroke();
      this.ctx.setLineDash([]);
    }
  }

  private drawBouncePads(pads: BouncePad[]): void {
    for (const pad of pads) {
      const x = pad.x - this.cameraX;
      if (x + pad.width < -40 || x > this.width + 40) {
        continue;
      }
      const y = pad.yRatio * this.height;
      this.ctx.fillStyle = '#f7d85d';
      this.ctx.fillRect(x, y - 8, pad.width, 8);
      this.ctx.fillStyle = '#d46f32';
      this.ctx.fillRect(x, y, pad.width, 6);
      this.ctx.strokeStyle = '#7c3f1b';
      this.ctx.lineWidth = 1.5;
      this.ctx.strokeRect(x, y - 8, pad.width, 14);
      this.ctx.fillStyle = 'rgba(120, 50, 20, 0.65)';
      this.ctx.beginPath();
      this.ctx.moveTo(x + 6, y + 3);
      this.ctx.lineTo(x + pad.width - 6, y + 3);
      this.ctx.stroke();
    }
  }

  private getPipeDimensions(): { width: number; height: number; lipHeight: number } {
    const width = clamp(this.width * PIPE_BASE_WIDTH_RATIO, PIPE_MIN_WIDTH, PIPE_MAX_WIDTH);
    const height = width * PIPE_HEIGHT_SCALE;
    const lipHeight = Math.floor(width * 0.36);
    return { width, height, lipHeight };
  }

  private getPipeRect(runtime: LevelRuntime, worldX: number): { x: number; y: number; width: number; height: number; lipHeight: number } {
    const dims = this.getPipeDimensions();
    const topY = this.getGroundYAt(runtime.terrain, worldX + dims.width * 0.5) - dims.height;
    return {
      x: worldX,
      y: topY,
      width: dims.width,
      height: dims.height,
      lipHeight: dims.lipHeight
    };
  }

  private drawPipes(runtime: LevelRuntime, layer: 'back' | 'front'): void {
    this.drawPipe(runtime, runtime.entryPipeX, layer);
    this.drawPipe(runtime, runtime.exitPipeX, layer);
  }

  private drawPipe(runtime: LevelRuntime, worldX: number, layer: 'back' | 'front'): void {
    const pipe = this.getPipeRect(runtime, worldX);
    const x = pipe.x - this.cameraX;
    if (x + pipe.width < -120 || x > this.width + 120) {
      return;
    }

    const border = '#0b5b10';
    const dark = '#0f8a12';
    const mid = '#05a417';
    const light = '#9fd40e';
    const highlight = '#b8e532';

    if (layer === 'back') {
      this.ctx.fillStyle = dark;
      this.ctx.fillRect(x + pipe.width * 0.14, pipe.y + pipe.lipHeight * 0.84, pipe.width * 0.72, pipe.height - pipe.lipHeight * 0.84);
      this.ctx.fillStyle = mid;
      this.ctx.fillRect(x + pipe.width * 0.2, pipe.y + pipe.lipHeight * 0.84, pipe.width * 0.18, pipe.height - pipe.lipHeight * 0.84);
      this.ctx.fillStyle = light;
      this.ctx.fillRect(x + pipe.width * 0.44, pipe.y + pipe.lipHeight * 0.84, pipe.width * 0.08, pipe.height - pipe.lipHeight * 0.84);
      this.ctx.strokeStyle = border;
      this.ctx.lineWidth = 4;
      this.ctx.strokeRect(
        x + pipe.width * 0.14,
        pipe.y + pipe.lipHeight * 0.84,
        pipe.width * 0.72,
        pipe.height - pipe.lipHeight * 0.84
      );
      return;
    }

    const activePipeX =
      this.pipeTravel?.phase === 'descending' ? runtime.exitPipeX : this.pipeTravel?.phase === 'ascending' ? runtime.entryPipeX : null;
    const shouldOccludeBody = activePipeX !== null && Math.abs(worldX - activePipeX) < 1;
    if (shouldOccludeBody) {
      this.ctx.fillStyle = dark;
      this.ctx.fillRect(x + pipe.width * 0.14, pipe.y + pipe.lipHeight * 0.74, pipe.width * 0.72, pipe.height - pipe.lipHeight * 0.74);
      this.ctx.fillStyle = mid;
      this.ctx.fillRect(x + pipe.width * 0.22, pipe.y + pipe.lipHeight * 0.74, pipe.width * 0.18, pipe.height - pipe.lipHeight * 0.74);
      this.ctx.fillStyle = light;
      this.ctx.fillRect(x + pipe.width * 0.47, pipe.y + pipe.lipHeight * 0.74, pipe.width * 0.08, pipe.height - pipe.lipHeight * 0.74);
      this.ctx.strokeStyle = border;
      this.ctx.lineWidth = 4;
      this.ctx.strokeRect(
        x + pipe.width * 0.14,
        pipe.y + pipe.lipHeight * 0.74,
        pipe.width * 0.72,
        pipe.height - pipe.lipHeight * 0.74
      );
    }

    this.ctx.fillStyle = mid;
    this.ctx.fillRect(x, pipe.y, pipe.width, pipe.lipHeight);
    this.ctx.strokeStyle = border;
    this.ctx.lineWidth = 4;
    this.ctx.strokeRect(x, pipe.y, pipe.width, pipe.lipHeight);

    this.ctx.fillStyle = light;
    this.ctx.fillRect(x + 8, pipe.y + 8, Math.max(10, pipe.width * 0.16), pipe.lipHeight - 14);
    this.ctx.fillRect(x + pipe.width * 0.42, pipe.y + 8, Math.max(8, pipe.width * 0.08), pipe.lipHeight - 14);
    this.ctx.fillStyle = highlight;
    for (let i = 0; i < 6; i += 1) {
      const cx = x + pipe.width * 0.7 + (i % 2) * 8;
      const cy = pipe.y + 8 + i * 6;
      this.ctx.fillRect(cx, cy, 5, 4);
    }
    this.ctx.fillStyle = 'rgba(6, 57, 8, 0.55)';
    this.ctx.fillRect(x + 6, pipe.y + pipe.lipHeight - 10, pipe.width - 12, 8);
  }

  private drawThemedPlatform(
    levelId: number,
    index: number,
    x: number,
    y: number,
    w: number,
    h: number
  ): void {
    switch (levelId) {
      case 0:
      case 6:
      case 9:
        this.drawPlatformStyle(x, y, w, h, '#4e7f53', '#2d5234', '#7eb68a');
        break;
      case 3:
        this.drawPlatformStyle(x, y, w, h, '#6f3d20', '#412312', '#d8aa6e');
        break;
      case 4:
        this.drawPlatformStyle(x, y, w, h, '#7e593b', '#523521', '#b58a63');
        break;
      case 5:
        this.drawPlatformStyle(x, y, w, h, '#8f7b63', '#4f4334', '#d8c6a7');
        break;
      case 8:
        this.drawPlatformStyle(x, y, w, h, '#5a7698', '#32475f', '#f4fbff');
        break;
      case 10:
        this.drawPlatformStyle(
          x,
          y,
          w,
          h,
          index % 2 === 0 ? '#5f53d4' : '#f59ac5',
          '#2f2b78',
          '#f7f0a0'
        );
        break;
      case 11:
        this.drawPlatformStyle(x, y, w, h, '#ff6da6', '#8a2f53', '#ffe5f3');
        break;
      default:
        this.drawPlatformStyle(x, y, w, h, '#6a4f7d', '#3b2b49', '#cfaef2');
        break;
    }
  }

  private drawPlatformStyle(
    x: number,
    y: number,
    w: number,
    h: number,
    base: string,
    border: string,
    top: string
  ): void {
    this.ctx.fillStyle = base;
    this.ctx.fillRect(x, y, w, h);
    this.ctx.fillStyle = top;
    this.ctx.fillRect(x, y - 4, w, 6);
    this.ctx.strokeStyle = border;
    this.ctx.lineWidth = 2;
    this.ctx.strokeRect(x, y, w, h);
  }

  private drawGaps(level: LevelDefinition, terrain: TerrainNode[], gaps: GapSegment[]): void {
    for (const gap of gaps) {
      const x = gap.x - this.cameraX;
      if (x + gap.width < -60 || x > this.width + 60) {
        continue;
      }
      const leftY = sampleTerrainRatio(terrain, gap.x + 1) * this.height;
      const rightY = sampleTerrainRatio(terrain, gap.x + gap.width - 1) * this.height;
      this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      this.ctx.lineWidth = 2.5;
      this.ctx.beginPath();
      this.ctx.moveTo(x, leftY);
      this.ctx.lineTo(x + 10, leftY + 12);
      this.ctx.moveTo(x + gap.width, rightY);
      this.ctx.lineTo(x + gap.width - 10, rightY + 12);
      this.ctx.stroke();
      this.ctx.strokeStyle = level.palette.accent;
      this.ctx.lineWidth = 1.25;
      this.ctx.beginPath();
      this.ctx.moveTo(x + 1, leftY + 2);
      this.ctx.lineTo(x + gap.width - 1, rightY + 2);
      this.ctx.stroke();
    }
  }

  private drawCollectibles(collectibles: Collectible[]): void {
    for (const item of collectibles) {
      if (item.collected) {
        continue;
      }

      const x = item.x - this.cameraX;
      if (x < -40 || x > this.width + 40) {
        continue;
      }

      const y = item.yRatio * this.height;
      const sprite = this.collectibleImages[item.kind];
      if (item.kind === 'heart') {
        const pulse = 1 + Math.sin(this.elapsedTime * 5 + item.x * 0.01) * 0.12;
        if (sprite && sprite.complete && sprite.naturalWidth > 0) {
          const size = item.radius * 4.8 * pulse;
          this.ctx.save();
          this.ctx.shadowColor = 'rgba(255, 80, 120, 0.45)';
          this.ctx.shadowBlur = 18;
          this.ctx.drawImage(sprite, x - size * 0.5, y - size * 0.5, size, size);
          this.ctx.restore();
        } else {
          const r = item.radius * 1.35 * pulse;
          this.ctx.save();
          this.ctx.shadowColor = 'rgba(255, 220, 80, 0.9)';
          this.ctx.shadowBlur = 24;
          drawMarioStyleHeart(this.ctx, x, y, r);
          this.ctx.restore();
        }
      } else {
        if (sprite && sprite.complete && sprite.naturalWidth > 0) {
          const size = item.radius * 6.6;
          this.ctx.save();
          this.ctx.shadowColor = 'rgba(162, 116, 255, 0.4)';
          this.ctx.shadowBlur = 14;
          this.ctx.drawImage(sprite, x - size * 0.5, y - size * 0.58, size, size);
          this.ctx.restore();
        } else {
          this.ctx.fillStyle = '#b995ff';
          drawLavender(this.ctx, x, y, item.radius * 3.2);
        }
      }
    }
  }

  private drawPlayer(): void {
    const x = this.player.x - this.cameraX;
    const y = this.player.y;

    const sprite = this.playerSprite;
    if (sprite && sprite.complete && sprite.naturalWidth > 0 && sprite.naturalHeight > 0) {
      const drawW = this.player.width * 1.6;
      const drawH = this.player.height * 1.6;
      const drawX = x - drawW * 0.3;
      const drawY = y - drawH * 0.31;
      this.ctx.drawImage(sprite, drawX, drawY, drawW, drawH);
      return;
    }

    this.ctx.fillStyle = '#ffe9d6';
    this.ctx.fillRect(x, y, this.player.width, this.player.height);
    this.ctx.fillStyle = '#f44f9f';
    this.ctx.fillRect(x + 8, y + 16, this.player.width - 16, this.player.height - 20);
    this.ctx.fillStyle = '#1f1f2f';
    this.ctx.fillRect(x + 12, y + 12, 6, 6);
    this.ctx.fillRect(x + this.player.width - 18, y + 12, 6, 6);
  }

  private drawMoodOverlay(level: LevelDefinition): void {
    const mood = level.mood;
    const alphaMap: Record<LevelDefinition['mood'], number> = {
      warm: 0.06,
      quiet: 0.14,
      cozy: 0.09,
      night: 0.12,
      surreal: 0.1,
      festive: 0.08,
      nature: 0.08,
      playful: 0.06
    };

    if (level.id === 5) {
      this.ctx.fillStyle = `rgba(76, 63, 47, ${alphaMap[mood]})`;
    } else {
      this.ctx.fillStyle = `rgba(9, 6, 20, ${alphaMap[mood]})`;
    }
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  private drawTransition(): void {
    this.ctx.fillStyle = `rgba(6, 6, 10, ${this.transitionAlpha})`;
    this.ctx.fillRect(0, 0, this.width, this.height);

    const titleAlpha = Math.min(1, this.transitionAlpha * 1.3);
    this.ctx.fillStyle = `rgba(255, 248, 240, ${titleAlpha})`;
    this.ctx.font = `700 ${Math.floor(this.width * 0.035)}px "Trebuchet MS", sans-serif`;
    this.ctx.textAlign = 'center';
    this.ctx.fillText(this.transitionLabel, this.width * 0.5, this.height * 0.46);

    this.ctx.font = `500 ${Math.floor(this.width * 0.017)}px "Trebuchet MS", sans-serif`;
    this.ctx.fillText('A new memory unfolds...', this.width * 0.5, this.height * 0.53);
  }

  private rebuildLevelData(): void {
    this.runtimes = LEVELS.map((level, index) => buildLevelRuntime(level, index));
  }

  private isInsideIntroDoor(level: LevelDefinition): boolean {
    const door = this.getIntroDoorRect(level);

    return (
      this.player.x + this.player.width > door.x &&
      this.player.x < door.x + door.w &&
      this.player.y + this.player.height > door.y &&
      this.player.y < door.y + door.h
    );
  }

  private getIntroHouseRect(level: LevelDefinition): { x: number; y: number; w: number; h: number } {
    return {
      x: level.length - 440,
      y: this.height * 0.42,
      w: 320,
      h: this.height * 0.5
    };
  }

  private getIntroDoorRect(level: LevelDefinition): { x: number; y: number; w: number; h: number } {
    const house = this.getIntroHouseRect(level);
    return {
      x: house.x + 130,
      y: house.y + house.h - 120,
      w: 70,
      h: 120
    };
  }

  private drawIntroBuilding(level: LevelDefinition): void {
    const x = level.length - 440 - this.cameraX;
    const y = this.height * 0.42;
    const w = 320;
    const h = this.height * 0.5;

    this.ctx.fillStyle = '#1a1b2f';
    this.ctx.fillRect(x, y, w, h);

    this.ctx.strokeStyle = '#c9d8ff';
    this.ctx.lineWidth = 3;
    this.ctx.strokeRect(x, y, w, h);

    this.ctx.fillStyle = '#ffdf88';
    this.ctx.fillRect(x + 38, y + 40, 62, 52);
    this.ctx.fillRect(x + 220, y + 62, 58, 48);

    this.ctx.fillStyle = '#2d2037';
    this.ctx.fillRect(x + 130, y + h - 120, 70, 120);

    this.ctx.fillStyle = '#f5e0ff';
    this.ctx.font = `700 ${Math.floor(this.width * 0.015)}px \"Trebuchet MS\", sans-serif`;
    this.ctx.textAlign = 'center';
    this.ctx.fillText('Enter', x + 164, y + h - 136);
  }

  private getCurrentLevel(): LevelDefinition {
    return LEVELS[this.currentLevelIndex] ?? LEVELS[0]!;
  }

  private getCurrentRuntime(): LevelRuntime {
    return this.runtimes[this.currentLevelIndex] ?? this.runtimes[0]!;
  }
}

function buildLevelRuntime(level: LevelDefinition, levelIndex: number): LevelRuntime {
  const rng = mulberry32(1200 + levelIndex * 9973);
  const terrain = buildTerrain(level, rng);
  const gaps = buildGaps(level, rng);
  const entryPipeX = findPipeAnchorX(level, terrain, gaps, 150, 'right');
  const exitPipeX = findPipeAnchorX(level, terrain, gaps, level.length - 190, 'left');
  const movingPlatforms = buildMovingPlatforms(level, terrain, gaps, rng);
  tuneMovingPlatformsForLevel(level, movingPlatforms);
  const platforms = buildChallengePlatforms(level, terrain, gaps, movingPlatforms, rng);
  tunePlatformsForLevel(level, platforms);
  const bouncePads = buildBouncePads(level, terrain, gaps, rng);
  const decorations: Decoration[] = [];
  const collectibles: Collectible[] = [];
  const heartX =
    level.id === 0
      ? clamp(level.length * 0.76, 220, level.length - 180)
      : clamp(level.length * (0.62 + rng() * 0.16), 220, level.length - 180);
  if (level.id !== 0) {
    const anchor = findHighestAnchorNear(heartX, platforms, movingPlatforms);
    const anchorY = anchor ? anchor.yRatio : sampleTerrainRatio(terrain, heartX) - 0.08;
    const heartLift = level.id === 3 ? 0.09 : 0.13;
    collectibles.push({
      x: heartX,
      yRatio: clamp(anchorY - heartLift, 0.28, 0.74),
      radius: 13,
      kind: 'heart',
      collected: false
    });
  }

  const finalLevelId = 12;
  if (finalLevelId !== undefined && level.id === finalLevelId) {
    const lx = level.length - 290;
    const anchor = findHighestAnchorNear(lx, platforms, movingPlatforms);
    const anchorY = anchor ? anchor.yRatio : sampleTerrainRatio(terrain, lx);
    collectibles.push({
      x: lx,
      yRatio: clamp(anchorY - 0.14, 0.28, 0.74),
      radius: 24,
      kind: 'lavender',
      collected: false
    });
  }

  const decorationCount = 90;
  for (let i = 0; i < decorationCount; i += 1) {
    const size = 16 + rng() * 70;
    const parallax = 0.16 + rng() * 0.72;
    decorations.push({
      x: rng() * level.length,
      yRatio: 0.1 + rng() * 0.7,
      size,
      parallax,
      alpha: 0.14 + rng() * 0.56,
      color: decorationColorForLevel(level, rng)
    });
  }

  return { terrain, platforms, gaps, movingPlatforms, bouncePads, decorations, collectibles, entryPipeX, exitPipeX };
}

function buildChallengePlatforms(
  level: LevelDefinition,
  terrain: TerrainNode[],
  gaps: GapSegment[],
  movingPlatforms: MovingPlatform[],
  rng: () => number
): ChallengePlatform[] {
  if (level.id === 0) {
    return [];
  }

  if (level.id === 12) {
    return [
      { x: 520, yRatio: 0.72, width: 170 },
      { x: 860, yRatio: 0.67, width: 180 },
      { x: 1240, yRatio: 0.62, width: 190 }
    ];
  }

  const platforms: ChallengePlatform[] = [];
  const targetCount = Math.max(2, Math.floor(level.length / 900) + 1);
  let x = 280 + rng() * 160;

  while (x < level.length - 260 && platforms.length < targetCount) {
    const width = 90 + rng() * 110;
    const groundRatio = sampleTerrainRatio(terrain, x + width * 0.5);
    const lift = 0.12 + rng() * 0.12;
    const yRatio = clamp(groundRatio - lift, 0.43, 0.78);

    const overlapsGap = gaps.some((gap) => rangesOverlap(x - 24, x + width + 24, gap.x, gap.x + gap.width));
    const overlapsMover = movingPlatforms.some((mover) => {
      const left = mover.baseX - mover.range - 16;
      const right = mover.baseX + mover.width + mover.range + 16;
      return rangesOverlap(x, x + width, left, right);
    });

    if (!overlapsGap && !overlapsMover) {
      platforms.push({ x, yRatio, width });
    }
    x += width + 250 + rng() * 220;
  }

  return platforms;
}

function tunePlatformsForLevel(level: LevelDefinition, platforms: ChallengePlatform[]): void {
  if (level.id === 3 && platforms.length > 0) {
    for (const platform of platforms) {
      platform.yRatio = clamp(platform.yRatio + 0.035, 0.46, 0.84);
    }
    let rightmostPlatform = platforms[0];
    for (const platform of platforms) {
      if (rightmostPlatform && platform.x > rightmostPlatform.x) {
        rightmostPlatform = platform;
      }
    }
    if (rightmostPlatform) {
      rightmostPlatform.yRatio = clamp(rightmostPlatform.yRatio + 0.025, 0.5, 0.86);
    }
  }
}

function tuneMovingPlatformsForLevel(level: LevelDefinition, platforms: MovingPlatform[]): void {
  if (level.id === 3 && platforms.length > 0) {
    for (const platform of platforms) {
      platform.yRatio = clamp(platform.yRatio + 0.03, 0.47, 0.82);
    }
  }
}

function buildGaps(level: LevelDefinition, rng: () => number): GapSegment[] {
  if (level.id === 0 || level.id === 12) {
    return [];
  }

  const gaps: GapSegment[] = [];
  const gapCount = 1 + Math.floor(level.length / 900);
  for (let i = 0; i < gapCount; i += 1) {
    const base = (i + 1) * (level.length / (gapCount + 1));
    const width = 95 + rng() * 70;
    const x = clamp(base + (rng() - 0.5) * 120, 220, level.length - 260 - width);
    gaps.push({ x, width });
  }
  return gaps;
}

function buildMovingPlatforms(
  level: LevelDefinition,
  terrain: TerrainNode[],
  gaps: GapSegment[],
  rng: () => number
): MovingPlatform[] {
  if (level.id === 0 || level.id === 12) {
    return [];
  }

  const movers: MovingPlatform[] = [];
  if (gaps.length > 0) {
    const firstGap = gaps[Math.floor(rng() * gaps.length)]!;
    const mid = firstGap.x + firstGap.width * 0.5;
    const groundRatio = sampleTerrainRatio(terrain, mid);
    movers.push({
      baseX: mid - 58,
      yRatio: clamp(groundRatio - (0.12 + rng() * 0.08), 0.44, 0.76),
      width: 116,
      range: 42 + rng() * 24,
      speed: 0.85 + rng() * 0.55,
      phase: rng() * Math.PI * 2
    });
  }

  if (level.id >= 6 && rng() > 0.72) {
    const extraX = clamp(level.length * (0.55 + rng() * 0.25), 300, level.length - 280);
    movers.push({
      baseX: extraX - 50,
      yRatio: clamp(sampleTerrainRatio(terrain, extraX) - (0.14 + rng() * 0.08), 0.42, 0.74),
      width: 102,
      range: 48 + rng() * 28,
      speed: 0.95 + rng() * 0.65,
      phase: rng() * Math.PI * 2
    });
  }

  return movers;
}

function buildBouncePads(
  level: LevelDefinition,
  terrain: TerrainNode[],
  gaps: GapSegment[],
  rng: () => number
): BouncePad[] {
  if (level.id === 0 || level.id === 12) {
    return [];
  }

  const pads: BouncePad[] = [];
  const count = Math.min(3, 1 + Math.floor(level.length / 1100));
  for (let i = 0; i < count; i += 1) {
    const target = gaps[i] ? gaps[i]!.x - (80 + rng() * 50) : level.length * (0.3 + i * 0.22);
    const x = clamp(target, 180, level.length - 220);
    const yRatio = sampleTerrainRatio(terrain, x + 20);
    pads.push({
      x,
      yRatio,
      width: 44 + rng() * 18,
      power: 1030 + rng() * 170
    });
  }
  return pads;
}

function findPipeAnchorX(
  level: LevelDefinition,
  terrain: TerrainNode[],
  gaps: GapSegment[],
  preferredX: number,
  bias: 'left' | 'right'
): number {
  const minX = 90;
  const maxX = level.length - 170;
  const seed = clamp(preferredX, minX, maxX);
  const offsets = [0, 38, -38, 76, -76, 114, -114, 152, -152, 190, -190, 228, -228];
  const order = bias === 'right' ? offsets : [...offsets].reverse();

  for (const offset of order) {
    const candidate = clamp(seed + offset, minX, maxX);
    const nearGap = gaps.some((gap) => rangesOverlap(candidate - 40, candidate + 120, gap.x - 24, gap.x + gap.width + 24));
    if (nearGap) {
      continue;
    }
    const left = sampleTerrainRatio(terrain, candidate - 30);
    const right = sampleTerrainRatio(terrain, candidate + 30);
    if (Math.abs(left - right) > 0.06) {
      continue;
    }
    return candidate;
  }

  return seed;
}

function findNearbyPlatform(platforms: ChallengePlatform[], x: number): ChallengePlatform | null {
  let best: ChallengePlatform | null = null;
  let bestDist = Number.POSITIVE_INFINITY;
  for (const platform of platforms) {
    const center = platform.x + platform.width * 0.5;
    const dist = Math.abs(center - x);
    if (dist < bestDist && dist < platform.width * 1.4) {
      best = platform;
      bestDist = dist;
    }
  }
  return best;
}

function findNearbyMovingPlatform(platforms: MovingPlatform[], x: number): MovingPlatform | null {
  let best: MovingPlatform | null = null;
  let bestDist = Number.POSITIVE_INFINITY;
  for (const platform of platforms) {
    const center = platform.baseX + platform.width * 0.5;
    const dist = Math.abs(center - x);
    if (dist < bestDist && dist < platform.width * 2) {
      best = platform;
      bestDist = dist;
    }
  }
  return best;
}

function findHighestAnchorNear(
  x: number,
  platforms: ChallengePlatform[],
  movers: MovingPlatform[]
): { yRatio: number } | null {
  let bestY = Number.POSITIVE_INFINITY;
  let found = false;

  for (const platform of platforms) {
    const center = platform.x + platform.width * 0.5;
    if (Math.abs(center - x) <= 260 && platform.yRatio < bestY) {
      bestY = platform.yRatio;
      found = true;
    }
  }

  for (const mover of movers) {
    const center = mover.baseX + mover.width * 0.5;
    if (Math.abs(center - x) <= 220 && mover.yRatio < bestY) {
      bestY = mover.yRatio;
      found = true;
    }
  }

  return found ? { yRatio: bestY } : null;
}

function rangesOverlap(aStart: number, aEnd: number, bStart: number, bEnd: number): boolean {
  return aStart <= bEnd && aEnd >= bStart;
}

function buildTerrain(level: LevelDefinition, rng: () => number): TerrainNode[] {
  const points: TerrainNode[] = [];
  const spanMin = 130;
  const spanMax = 220;
  const baseByMood: Record<LevelDefinition['mood'], number> = {
    warm: 0.83,
    quiet: 0.82,
    cozy: 0.84,
    night: 0.85,
    surreal: 0.8,
    festive: 0.84,
    nature: 0.86,
    playful: 0.82
  };
  const amplitudeByMood: Record<LevelDefinition['mood'], number> = {
    warm: 0.06,
    quiet: 0.05,
    cozy: 0.05,
    night: 0.04,
    surreal: 0.08,
    festive: 0.06,
    nature: 0.07,
    playful: 0.07
  };

  let x = 0;
  let yRatio = baseByMood[level.mood];
  points.push({ x: 0, yRatio });

  while (x < level.length) {
    const step = spanMin + rng() * (spanMax - spanMin);
    x = Math.min(level.length, x + step);
    const drift = (rng() - 0.5) * amplitudeByMood[level.mood] * 1.8;
    yRatio = clamp(yRatio + drift, 0.72, 0.9);
    points.push({ x, yRatio });
  }

  if (level.id === 0 && points.length > 0) {
    const doorStart = level.length * 0.72;
    for (const point of points) {
      if (point.x >= doorStart) {
        point.yRatio = 0.86;
      }
    }
  }

  return points;
}

function sampleTerrainRatio(terrain: TerrainNode[], worldX: number): number {
  if (terrain.length === 0) {
    return 0.86;
  }
  if (terrain.length === 1) {
    return terrain[0]!.yRatio;
  }

  const clampedX = clamp(worldX, terrain[0]!.x, terrain[terrain.length - 1]!.x);
  for (let i = 1; i < terrain.length; i += 1) {
    const left = terrain[i - 1]!;
    const right = terrain[i]!;
    if (clampedX <= right.x) {
      const span = Math.max(1, right.x - left.x);
      const t = (clampedX - left.x) / span;
      return left.yRatio + (right.yRatio - left.yRatio) * t;
    }
  }

  return terrain[terrain.length - 1]!.yRatio;
}

function extractSilhouetteRatios(image: HTMLImageElement, sampleCount: number): number[] {
  const targetWidth = 640;
  const aspect = image.naturalHeight / Math.max(1, image.naturalWidth);
  const width = targetWidth;
  const height = Math.max(240, Math.floor(targetWidth * aspect));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return [];
  }

  ctx.drawImage(image, 0, 0, width, height);
  const data = ctx.getImageData(0, 0, width, height).data;

  const luminanceAt = (x: number, y: number): number => {
    const ix = (y * width + x) * 4;
    const r = data[ix] ?? 0;
    const g = data[ix + 1] ?? 0;
    const b = data[ix + 2] ?? 0;
    return r * 0.2126 + g * 0.7152 + b * 0.0722;
  };

  const raw: number[] = [];
  const maxY = Math.floor(height * 0.94);
  const minY = Math.floor(height * 0.46);

  for (let i = 0; i < sampleCount; i += 1) {
    const x = Math.floor((i / Math.max(1, sampleCount - 1)) * (width - 1));
    let bestY = Math.floor(height * 0.84);
    let bestScore = -Infinity;
    for (let y = maxY; y > minY; y -= 1) {
      const l0 = luminanceAt(x, y);
      const l1 = luminanceAt(x, Math.max(minY, y - 1));
      const l3 = luminanceAt(x, Math.max(minY, y - 3));
      const gradient = Math.abs(l0 - l1) + Math.abs(l0 - l3) * 0.55;
      const lowerWeight = (y - minY) / Math.max(1, maxY - minY);
      const score = gradient + lowerWeight * 4.5;
      if (score > bestScore) {
        bestScore = score;
        bestY = y;
      }
    }
    raw.push(clamp(bestY / height + 0.02, 0.72, 0.9));
  }

  const smoothed = smoothSamples(raw, 3);
  const slopeLimited: number[] = [];
  const maxStep = 0.013;
  for (let i = 0; i < smoothed.length; i += 1) {
    const previous = slopeLimited[i - 1] ?? smoothed[i] ?? 0.84;
    const value = smoothed[i] ?? previous;
    slopeLimited.push(clamp(value, previous - maxStep, previous + maxStep));
  }
  return smoothSamples(slopeLimited, 2).map((value) => clamp(value, 0.72, 0.9));
}

function smoothSamples(values: number[], radius: number): number[] {
  if (values.length === 0 || radius <= 0) {
    return values;
  }
  const out: number[] = [];
  for (let i = 0; i < values.length; i += 1) {
    let sum = 0;
    let count = 0;
    for (let j = i - radius; j <= i + radius; j += 1) {
      const clamped = clamp(j, 0, values.length - 1);
      sum += values[clamped] ?? 0;
      count += 1;
    }
    out.push(sum / Math.max(1, count));
  }
  return out;
}

function decorationColorForLevel(level: LevelDefinition, rng: () => number): string {
  if (level.id === 5) {
    const sepia = ['#d8c8ae', '#bba88a', '#efe2cc'];
    return sepia[Math.floor(rng() * sepia.length)] ?? '#d8c8ae';
  }

  const moodMap: Record<LevelDefinition['mood'], string[]> = {
    warm: ['#ffd89c', '#ffb5d3', '#fff08b'],
    quiet: ['#9ba5c8', '#c3c9e6', '#7984b1'],
    cozy: ['#ffc17a', '#ffefc5', '#d3a469'],
    night: ['#d7e5ff', '#8eb7ff', '#f0f6ff'],
    surreal: ['#f4a8ff', '#9fd7ff', '#ffcf9c'],
    festive: ['#ffefef', '#ffd566', '#b8dcff'],
    nature: ['#9adab9', '#d5f4dc', '#6dbb97'],
    playful: ['#ffd3e7', '#ffc772', '#e9b6ff']
  };

  const colors = moodMap[level.mood];
  const index = Math.floor(rng() * colors.length);
  return colors[index] ?? '#ffffff';
}

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.4);
  ctx.bezierCurveTo(x - size, y - size * 0.3, x - size * 0.8, y - size, x, y - size * 0.3);
  ctx.bezierCurveTo(x + size * 0.8, y - size, x + size, y - size * 0.3, x, y + size * 0.4);
  ctx.fill();
}

function drawMarioStyleHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
  const gradient = ctx.createLinearGradient(x, y - size, x, y + size);
  gradient.addColorStop(0, '#ffe889');
  gradient.addColorStop(1, '#ffcc34');
  ctx.fillStyle = gradient;
  drawHeart(ctx, x, y, size);

  ctx.strokeStyle = '#fff6ca';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  ctx.fillStyle = '#242834';
  ctx.fillRect(x - size * 0.27, y - size * 0.02, size * 0.12, size * 0.24);
  ctx.fillRect(x + size * 0.12, y - size * 0.02, size * 0.12, size * 0.24);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.beginPath();
  ctx.ellipse(x - size * 0.25, y - size * 0.42, size * 0.18, size * 0.12, -0.5, 0, Math.PI * 2);
  ctx.fill();
}

function drawLavender(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
  ctx.save();
  const stemTop = y - size * 0.55;
  const stemBottom = y + size * 0.36;
  const stemGradient = ctx.createLinearGradient(x, stemTop, x, stemBottom);
  stemGradient.addColorStop(0, '#87d08c');
  stemGradient.addColorStop(1, '#3e8f4a');
  ctx.fillStyle = stemGradient;
  ctx.fillRect(x - 2.5, stemTop, 5, stemBottom - stemTop);

  const petalColors = ['#c9a7ff', '#a67dff', '#8e63f0'];
  const clusters = 6;
  for (let i = 0; i < clusters; i += 1) {
    const t = i / Math.max(1, clusters - 1);
    const cy = y - size * 0.38 + i * (size * 0.12);
    const spread = 7 - t * 2;
    ctx.fillStyle = petalColors[i % petalColors.length] ?? '#a67dff';
    ctx.beginPath();
    ctx.ellipse(x - spread, cy, 4.8, 7.8, -0.3, 0, Math.PI * 2);
    ctx.ellipse(x + spread, cy - 1, 4.8, 7.8, 0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = 'rgba(216, 186, 255, 0.8)';
  ctx.beginPath();
  ctx.ellipse(x, y - size * 0.48, 5.2, 8.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawDrumstick(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number): void {
  const s = 38 * scale;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.28);

  ctx.fillStyle = '#efd8ba';
  ctx.beginPath();
  ctx.arc(s * 0.72, s * 0.1, s * 0.18, 0, Math.PI * 2);
  ctx.arc(s * 0.95, -s * 0.02, s * 0.16, 0, Math.PI * 2);
  ctx.fill();

  const meatGradient = ctx.createLinearGradient(-s * 0.85, -s * 0.5, s * 0.2, s * 0.6);
  meatGradient.addColorStop(0, '#f0b45d');
  meatGradient.addColorStop(1, '#bd6325');
  ctx.fillStyle = meatGradient;
  ctx.beginPath();
  ctx.ellipse(-s * 0.22, 0, s * 0.74, s * 0.48, 0.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(130, 70, 30, 0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-s * 0.34, -s * 0.08, s * 0.28, 0.4, 2.2);
  ctx.stroke();
  ctx.restore();
}

function drawBagel(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number): void {
  const crust = ctx.createRadialGradient(x - radius * 0.25, y - radius * 0.2, radius * 0.3, x, y, radius);
  crust.addColorStop(0, '#e4b379');
  crust.addColorStop(1, '#9a632f');
  ctx.fillStyle = crust;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#6e4520';
  ctx.beginPath();
  ctx.arc(x, y, radius * 0.34, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f4dfb4';
  const seeds = 12;
  for (let i = 0; i < seeds; i += 1) {
    const angle = (Math.PI * 2 * i) / seeds;
    const sx = x + Math.cos(angle) * radius * 0.62;
    const sy = y + Math.sin(angle) * radius * 0.62;
    ctx.beginPath();
    ctx.ellipse(sx, sy, radius * 0.07, radius * 0.035, angle, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawPigNose(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  alpha = 1
): void {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#ff9fc5';
  ctx.beginPath();
  ctx.ellipse(x, y, size, size * 0.68, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#a24f74';
  ctx.beginPath();
  ctx.ellipse(x - size * 0.26, y, size * 0.12, size * 0.2, 0, 0, Math.PI * 2);
  ctx.ellipse(x + size * 0.26, y, size * 0.12, size * 0.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function mulberry32(seed: number): () => number {
  let t = seed;
  return () => {
    t += 0x6d2b79f5;
    let result = Math.imul(t ^ (t >>> 15), t | 1);
    result ^= result + Math.imul(result ^ (result >>> 7), result | 61);
    return ((result ^ (result >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

new ValentinePlatformer();
