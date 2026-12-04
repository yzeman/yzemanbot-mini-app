// ============================================================
// YZEMANBOT - COMPLETE APP WITH MONETAG REWARDED INTERSTITIAL
// COIN ECONOMY: 1 COIN = 1 UNIT (NO POINTS)
// WITHDRAWAL: 100,000 COINS minimum
// MONETAG ZONE ID: 9683863
// SOUND EFFECTS ONLY (NO BACKGROUND MUSIC)
// WITH ROBUST RETRY AND OFFLINE CACHE
// ============================================================

const tg = window.Telegram?.WebApp;
if (tg) {
    tg.ready();
    tg.expand();
    
    // ✅ Prevent accidental close when scrolling
    tg.onEvent('viewportChanged', function(data) {
        if (data.isStateStable) {
            // Viewport is stable, user isn't trying to close
        }
    });
    
    // Disable vertical swipes closing the app
    tg.disableVerticalSwipes();
}

// ============================================================
// COIN ECONOMY CONFIGURATION (BALANCED FOR GROWING APP)
// ============================================================

const COIN_ECONOMY = {
    MIN_WITHDRAWAL_COINS: 1000000,      // 1,000,000 COINS to withdraw
    
    AD_REWARDS: {
        'Fresher': 5.0,
        'Brute': 10.0,
        'Silver': 15.0,
        'Gold': 25.0,
        'Platinum': 50.0
    },
    
    TIER_REQUIREMENTS: {
        'Fresher': 0,
        'Brute': 150,
        'Silver': 350,
        'Gold': 700,
        'Platinum': 1500
    },
    
    REFERRAL_REWARDS_COINS: {
        'Fresher': 50,
        'Brute': 100,
        'Silver': 150,
        'Gold': 250,
        'Platinum': 500
    },
    
    INVITEE_BONUS_COINS: 2000,
    COMMISSION_RATE: 0.02,
    
    AD_STREAK_BONUSES: { 
    5: 25,
    10: 75,
    25: 250,
    50: 550,
    100: 1500,
    200: 3000,
    300: 5500,
    500: 8000,
    750: 10000,
    1000: 20000
},
    
    LUCKY_AD_CHANCE: 0.15,
    GOLDEN_AD_CHANCE: 0.05,
    MEGA_AD_CHANCE: 0.01,
    EPIC_AD_CHANCE: 0.002,
    
    DAILY_AD_GOAL: 100,
DAILY_AD_GOAL_REWARD: 1000,
WEEKLY_AD_GOAL: 1000,
WEEKLY_AD_GOAL_REWARD: 5000,
    
    AD_MILESTONES: { 
        100: 250,
        250: 750,
        500: 1200,
        1000: 3000,
        2500: 5000,
        5000: 10000,
        10000: 20000
    },
    
    DAILY_BASE_REWARD: 2.0,
    DAILY_STREAK_BONUS: 0.5,
    
    WHEEL_PRIZES: [200, 300, 500, 1000, 2000, 5000, 200, 300, 500, 1000, 2000, 500],
    
    SOCIAL_TASK_REWARDS: {
    'youtube': 500,    // Subscribe on YouTube
    'twitter': 500,     // Follow on X
    'facebook': 500,    // Like on Facebook
    'instagram': 500,   // Follow on Instagram
    'tiktok': 500,      // Follow on TikTok
    'telegram': 500     // Join Telegram
},
    
    PLAY_EARN_REWARD: 1000,
    WEBSITE_TASK_REWARD: 50,
    
    ACHIEVEMENT_REWARDS: {
        'Loyal User': 5000,
        'Referral Master': 20000,
        'Points Millionaire': 15000,
        'Social Butterfly': 15000,
        'Tournament Winner': 10000,
        'Team Player': 2000,
        'Platinum Elite': 50000,
        'Wheel Champion': 10000,
        'Daily Streak 7': 5000,
        'Super Referrer': 50000,
        'Ad Master': 30000,
        'Team Winner': 25000,
        'Leaderboard Winner': 15000,
        'Ad Master Platinum': 100000,
        'Referral King': 200000,
        'Monthly Top Earner': 25000,
        'Completionist': 200000
    },
    
    TOURNAMENT_PRIZES: {
        1: 8000,
        2: 5000,
        3: 2000
    }
};

const POINT_ECONOMY = COIN_ECONOMY;

// ============================================================
// FORMAT NUMBER WITH COMMAS
// ============================================================
function formatNumberWithCommas(num) {
    if (num === undefined || num === null) return '0.00';
    const number = parseFloat(num);
    if (isNaN(number)) return '0.00';
    
    // For large numbers, use abbreviations
    if (number >= 1000000) {
        return (number / 1000000).toFixed(2) + 'M';
    }
    
    // Format with commas and 2 decimal places
    const parts = number.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
}

// ============================================
// DEEP LINK NAVIGATION - Open specific pages
// ============================================

function handleDeepLink() {
    const urlParams = new URLSearchParams(window.location.search);
    let startApp = urlParams.get('startapp');
    const page = urlParams.get('page');
    
    if (startApp) {
        navigateToPage(startApp);
    } else if (page) {
        navigateToPage(page);
    }
}

function navigateToPage(page) {
    console.log(`🔗 Navigating to: ${page}`);
    
    const pageMap = {
        'leaderboard': '/leaderboard.html',
        'daily': '/daily.html',
        'wheel': '/wheel.html',
        'team': '/team.html',
        'achievements': '/achievements.html',
        'tournament': '/tournament.html',
        'history': '/history.html',
        'refer': null,
        'bonus': null,
        'wallet': null
    };
    
    const targetUrl = pageMap[page.toLowerCase()];
    
    if (targetUrl) {
        window.location.href = targetUrl;
    } else if (['refer', 'bonus', 'wallet', 'earn'].includes(page.toLowerCase())) {
        switchHomeTab(page.toLowerCase());
    } else {
        window.location.href = '/';
    }
}

function switchHomeTab(tabName) {
    const tabMap = {
        'earn': 'earn',
        'refer': 'refer',
        'wallet': 'wallet',
        'bonus': 'bonus'
    };
    
    const targetTab = tabMap[tabName];
    if (targetTab) {
        sessionStorage.setItem('openTab', targetTab);
        
        if (window.location.pathname === '/' || window.location.pathname === '/index.html') {
            const tabElement = document.querySelector(`.tab[data-tab="${targetTab}"]`);
            if (tabElement) {
                tabElement.click();
            }
        } else {
            window.location.href = '/?tab=' + targetTab;
        }
    }
}

function checkStoredTab() {
    const storedTab = sessionStorage.getItem('openTab');
    if (storedTab) {
        sessionStorage.removeItem('openTab');
        const tabElement = document.querySelector(`.tab[data-tab="${storedTab}"]`);
        if (tabElement) {
            setTimeout(() => tabElement.click(), 500);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    handleDeepLink();
    checkStoredTab();
});

// ============================================================
// REFERRAL CODE DETECTION
// ============================================================

const urlParams = new URLSearchParams(window.location.search);
let referralCode = urlParams.get('start');

console.log('🔍 Current URL:', window.location.href);
console.log('🔍 Raw referral code from URL:', referralCode);

if (sessionStorage.getItem('referralProcessed') === 'true') {
    referralCode = null;
    console.log('ℹ️ Referral already processed this session, ignoring');
}

if (!referralCode) {
    referralCode = localStorage.getItem('pendingReferralCode');
    if (referralCode) console.log('📝 Using referral code from localStorage:', referralCode);
}

if (referralCode) {
    localStorage.setItem('pendingReferralCode', referralCode);
    console.log('✅ Referral code stored:', referralCode);
}

// ============================================================
// GLOBAL VARIABLES
// ============================================================

let currentUser = null;
let completedSocial = JSON.parse(localStorage.getItem('completedSocial') || '{}');

let isWatchingAd = false;
let adStreak = parseInt(localStorage.getItem('adStreak') || '0');
let totalAdsWatched = parseInt(localStorage.getItem('totalAdsWatched') || '0');
let adsWatchedToday = parseInt(localStorage.getItem('adsWatchedToday') || '0');
let adsWatchedWeek = parseInt(localStorage.getItem('adsWatchedWeek') || '0');
let lastAdDate = localStorage.getItem('lastAdDate') || '';
let dailyGoalClaimed = localStorage.getItem('dailyGoalClaimed') === 'true';
let weeklyGoalClaimed = localStorage.getItem('weeklyGoalClaimed') === 'true';

let monetagReady = false;
let adPreloaded = false;

let activeTask = null;
let taskWindow = null;
let timerInterval = null;
let taskCheckInterval = null;
let taskStartTime = null;

const today = new Date().toDateString();
const weekStart = new Date();
weekStart.setDate(weekStart.getDate() - weekStart.getDay());
const weekStartStr = weekStart.toDateString();

if (lastAdDate !== today) {
    adsWatchedToday = 0;
    dailyGoalClaimed = false;
    localStorage.setItem('adsWatchedToday', '0');
    localStorage.setItem('dailyGoalClaimed', 'false');
}

const lastWeekStart = localStorage.getItem('lastWeekStart') || '';
if (lastWeekStart !== weekStartStr) {
    adsWatchedWeek = 0;
    weeklyGoalClaimed = false;
    localStorage.setItem('adsWatchedWeek', '0');
    localStorage.setItem('weeklyGoalClaimed', 'false');
    localStorage.setItem('lastWeekStart', weekStartStr);
}

// ============================================================
// HELPER FUNCTIONS
// ============================================================

function showNotification(msg, isError = false) {
    const notif = document.getElementById('notification');
    if (notif) {
        notif.textContent = msg;
        notif.style.background = isError ? '#ff5252' : '#00c853';
        notif.style.display = 'block';
        setTimeout(() => notif.style.display = 'none', 4000);
    }
}
window.showNotification = showNotification;

function showCelebration(msg, coins) {
    document.querySelector('.ad-reward-celebration')?.remove();
    if (!document.getElementById('adRewardCelebrationStyles')) {
        const style = document.createElement('style');
        style.id = 'adRewardCelebrationStyles';
        style.textContent = `
            .ad-reward-celebration { position:fixed; inset:0; z-index:10000; display:flex; align-items:center; justify-content:center; padding:22px; background:rgba(3,8,20,.84); backdrop-filter:blur(9px); animation:adRewardFade .22s ease both; }
            .ad-reward-card { position:relative; width:min(100%,340px); overflow:hidden; padding:28px 23px 24px; border:1px solid rgba(255,215,0,.45); border-radius:25px; background:linear-gradient(155deg,#1b2d4d,#0b1428 76%); color:#fff; text-align:center; box-shadow:0 20px 65px rgba(0,0,0,.5),0 0 38px rgba(255,202,40,.13); animation:adRewardPop .28s cubic-bezier(.2,.9,.25,1.2) both; }
            .ad-reward-card::before { content:""; position:absolute; inset:-55% -25%; pointer-events:none; background:radial-gradient(circle,rgba(255,215,0,.2),transparent 58%); animation:adRewardGlow 2.5s ease-in-out infinite alternate; }
            .ad-reward-card > * { position:relative; z-index:1; }
            .ad-reward-icon { width:92px; height:92px; margin:0 auto 15px; display:grid; place-items:center; border-radius:50%; border:3px solid #ffe88a; color:#704900; font-size:39px; background:radial-gradient(circle at 32% 25%,#fff6bd,#ffd43b 49%,#d99a00); box-shadow:0 0 0 8px rgba(255,215,0,.1),0 10px 28px rgba(255,190,0,.28); animation:adRewardCoin 1.15s ease-in-out infinite; }
            .ad-reward-kicker { margin:0 0 5px; color:#f5cf62; font-size:11px; font-weight:800; letter-spacing:2px; text-transform:uppercase; }
            .ad-reward-title { margin:0 0 8px; color:#ffe27a; font-size:24px; font-weight:900; line-height:1.2; }
            .ad-reward-message { margin:0 auto 12px; max-width:270px; color:#cbd5e1; font-size:13px; line-height:1.45; }
            .ad-reward-value { margin:0 0 7px; color:#fff; font-size:36px; font-weight:950; letter-spacing:.2px; text-shadow:0 2px 18px rgba(255,207,64,.2); }
            .ad-reward-unit { color:#f5cf62; font-size:12px; font-weight:800; letter-spacing:1.5px; }
            .ad-reward-divider { width:62px; height:2px; margin:15px auto; border-radius:2px; background:linear-gradient(90deg,transparent,#f5cf62,transparent); }
            .ad-reward-close { width:100%; margin-top:17px; padding:13px 18px; border:0; border-radius:13px; color:#261900; background:linear-gradient(100deg,#ffe27a,#f3ad18); font-size:14px; font-weight:900; cursor:pointer; box-shadow:0 5px 18px rgba(245,169,0,.2); }
            .ad-reward-spark { position:absolute; z-index:2; top:50%; left:50%; pointer-events:none; font-size:20px; animation:adRewardBurst 1.1s ease-out forwards; }
            @keyframes adRewardFade { from{opacity:0}to{opacity:1} }
            @keyframes adRewardPop { from{opacity:0;transform:translateY(18px) scale(.86)}to{opacity:1;transform:translateY(0) scale(1)} }
            @keyframes adRewardGlow { from{transform:translateX(-7%);opacity:.5}to{transform:translateX(7%);opacity:1} }
            @keyframes adRewardCoin { 0%,100%{transform:rotateY(0) scale(1)}50%{transform:rotateY(18deg) scale(1.05)} }
            @keyframes adRewardBurst { 0%{transform:translate(-50%,-50%) scale(.5);opacity:1}100%{transform:translate(calc(-50% + var(--sx)),calc(-50% + var(--sy))) rotate(170deg) scale(1.2);opacity:0} }
            @media(prefers-reduced-motion:reduce){.ad-reward-celebration,.ad-reward-card,.ad-reward-card::before,.ad-reward-icon,.ad-reward-spark{animation:none!important}}
        `;
        document.head.appendChild(style);
    }
    const amount = Number(coins);
    const safeAmount = Number.isFinite(amount) ? amount : 0;
    const overlay = document.createElement('div');
    overlay.className = 'ad-reward-celebration';
    overlay.setAttribute('role','dialog');
    overlay.setAttribute('aria-modal','true');
    overlay.setAttribute('aria-label','Ad reward celebration');
    const card = document.createElement('div');
    card.className = 'ad-reward-card';
    const icon = document.createElement('div');
    icon.className = 'ad-reward-icon';
    icon.setAttribute('aria-hidden','true');
    icon.innerHTML = '<i class="fas fa-coins"></i>';
    const kicker = document.createElement('p');
    kicker.className = 'ad-reward-kicker';
    kicker.textContent = 'YzemanBot • Watch & Earn';
    const title = document.createElement('h2');
    title.className = 'ad-reward-title';
    title.textContent = 'Reward Unlocked!';
    const message = document.createElement('p');
    message.className = 'ad-reward-message';
    message.textContent = String(msg || 'Ad Completed!');
    const value = document.createElement('p');
    value.className = 'ad-reward-value';
    value.textContent = '+' + safeAmount.toFixed(3);
    const unit = document.createElement('div');
    unit.className = 'ad-reward-unit';
    unit.textContent = 'COINS EARNED';
    const divider = document.createElement('div');
    divider.className = 'ad-reward-divider';
    const closeButton = document.createElement('button');
    closeButton.className = 'ad-reward-close';
    closeButton.type = 'button';
    closeButton.textContent = 'Awesome!';
    card.append(icon,kicker,title,message,value,unit,divider,closeButton);
    overlay.appendChild(card);
    const close = () => { overlay.remove(); document.removeEventListener('keydown',onKeyDown); };
    const onKeyDown = event => { if(event.key === 'Escape') close(); };
    closeButton.addEventListener('click',close);
    overlay.addEventListener('click',event => { if(event.target === overlay) close(); });
    document.addEventListener('keydown',onKeyDown);
    document.body.appendChild(overlay);
    ['🪙','✨','💛','🪙','✦','💰','✨','🪙'].forEach((symbol,index) => {
        const spark=document.createElement('span');
        spark.className='ad-reward-spark';
        spark.textContent=symbol;
        const angle=(Math.PI*2*index)/8;
        spark.style.setProperty('--sx',`${Math.cos(angle)*145}px`);
        spark.style.setProperty('--sy',`${Math.sin(angle)*125}px`);
        card.appendChild(spark);
        window.setTimeout(()=>spark.remove(),1200);
    });
    closeButton.focus({preventScroll:true});
    window.setTimeout(close,5000);
}

async function apiCall(endpoint, data = null) {
    const options = { method: data ? 'POST' : 'GET', headers: { 'Content-Type': 'application/json' } };
    if (data) options.body = JSON.stringify(data);
    const response = await fetch(endpoint, options);
    if (!response.ok) throw new Error(await response.text());
    return response.json();
}

// ============================================================
// AUDIO MANAGER
// ============================================================

const AudioManager = {
    sounds: {},
    initialized: false,
    sfxEnabled: localStorage.getItem('sfxEnabled') !== 'false',
    sfxVolume: parseFloat(localStorage.getItem('sfxVolume')) ?? 0.5,
    
    init() {
        if (this.initialized) return;
        const soundFiles = {
            click: '/sounds/click.mp3',
            notification: '/sounds/notification.mp3',
            reward: '/sounds/reward.mp3',
            error: '/sounds/error.mp3',
            success: '/sounds/success.mp3'
        };
        for (const [name, path] of Object.entries(soundFiles)) {
            try {
                const audio = new Audio(path);
                audio.preload = 'auto';
                audio.volume = this.sfxEnabled ? this.sfxVolume : 0;
                this.sounds[name] = audio;
            } catch (e) {
                console.warn(`Sound ${name} failed:`, e);
            }
        }
        this.initialized = true;
        console.log('🔊 Sound effects initialized');
    },
    
    playSound(soundName) {
        if (!this.sfxEnabled) return;
        const sound = this.sounds[soundName];
        if (sound) {
            sound.currentTime = 0;
            sound.play().catch(e => {});
        }
    },
    
    updateVolumeUI() {
        const sfxSlider = document.getElementById('sfxVolumeSlider');
        const sfxToggle = document.getElementById('sfxToggleBtn');
        if (sfxSlider) sfxSlider.value = this.sfxVolume;
        if (sfxToggle) sfxToggle.innerHTML = this.sfxEnabled ? '<i class="fas fa-volume-up"></i>' : '<i class="fas fa-volume-mute"></i>';
    }
};

try { AudioManager.init(); } catch (e) {}

const originalShowNotification = showNotification;
showNotification = function(msg, isError = false) {
    originalShowNotification(msg, isError);
    try { AudioManager.playSound(isError ? 'error' : 'notification'); } catch (e) {}
};

const originalShowCelebration = showCelebration;
showCelebration = function(msg, coins) {
    originalShowCelebration(msg, coins);
    try { AudioManager.playSound('reward'); } catch (e) {}
};

document.addEventListener('click', function(e) {
    const target = e.target.closest('button, .feature-card, .tab, .task-card, .ad-card, .nav-item, .copy-btn, [onclick]');
    if (target) {
        try { AudioManager.playSound('click'); } catch (e) {}
    }
}, true);

window.AudioManager = AudioManager;

// ============================================================
// USER REGISTRATION & MANAGEMENT
// ============================================================

const cachedUser = localStorage.getItem('cachedUser');
if (cachedUser) {
    try {
        currentUser = JSON.parse(cachedUser);
        updateUI();
        console.log('📦 Loaded cached user data');
    } catch(e) {}
}

async function registerUser() {
    if (!tg?.initDataUnsafe?.user) {
        const nameEl = document.getElementById('userName');
        if (nameEl) nameEl.textContent = 'Open from Telegram';
        return null;
    }

    const user = tg.initDataUnsafe.user;
    const nameEl = document.getElementById('userName');
    const idEl = document.getElementById('userId');
    const avatarEl = document.getElementById('userAvatar');
    
    if (nameEl) nameEl.textContent = `${user.first_name} ${user.last_name || ''}`;
    if (idEl) idEl.textContent = `ID: ${user.id}`;
    if (avatarEl) {
        if (user.photo_url) {
            avatarEl.innerHTML = '';
            const img = document.createElement('img');
            img.src = user.photo_url;
            img.alt = user.first_name;
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.objectFit = 'cover';
            avatarEl.appendChild(img);
        } else {
            avatarEl.innerHTML = '<i class="fas fa-user"></i>';
        }
    }

    let codeToSend = referralCode;
    if (!codeToSend) codeToSend = localStorage.getItem('pendingReferralCode');
    
    console.log('📤 SENDING TO /api/user - Telegram ID:', user.id, 'Referral Code:', codeToSend || 'none');

    const maxRetries = 5;
    let lastError = null;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            const result = await apiCall('/api/user', {
                initData: tg.initData,
                referralCode: codeToSend || null
            });
            
            if (codeToSend) {
                showNotification('🎉 Referral bonus applied!');
                localStorage.removeItem('pendingReferralCode');
                sessionStorage.setItem('referralProcessed', 'true');
                referralCode = null;
                console.log('✅ Referral code used and cleared');
            }
            
            localStorage.setItem('cachedUser', JSON.stringify(result));
            return result;
        } catch (err) {
            lastError = err;
            console.error(`Registration attempt ${attempt} failed:`, err.message);
            if (attempt < maxRetries) {
                await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
            }
        }
    }
    
    console.error('Registration error after retries:', lastError);
    if (nameEl) nameEl.textContent = 'Connection Error';
    showRetryButton();
    return null;
}

function showRetryButton() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    const existing = document.getElementById('retryRegistrationBtn');
    if (existing) existing.remove();
    
    const retryBtn = document.createElement('button');
    retryBtn.id = 'retryRegistrationBtn';
    retryBtn.innerHTML = '<i class="fas fa-sync"></i> Tap to Retry';
    retryBtn.style.cssText = `
        display: block;
        margin: 15px auto 0;
        padding: 12px 20px;
        background: var(--warning);
        color: var(--dark);
        border: none;
        border-radius: 25px;
        font-weight: bold;
        cursor: pointer;
        width: fit-content;
    `;
    retryBtn.onclick = async () => {
        retryBtn.disabled = true;
        retryBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Retrying...';
        const user = await registerUser();
        if (user) {
            currentUser = user;
            updateUI();
            updateAdStreakDisplay();
            loadWithdrawalHistory();
            loadBonusHistory();
            retryBtn.remove();
        } else {
            retryBtn.disabled = false;
            retryBtn.innerHTML = '<i class="fas fa-sync"></i> Tap to Retry';
        }
    };
    
    const balanceCard = document.querySelector('.balance-card');
    if (balanceCard) {
        balanceCard.appendChild(retryBtn);
    } else {
        header.appendChild(retryBtn);
    }
}

async function refreshUser() {
    if (!tg?.initDataUnsafe?.user) return;
    
    let success = false;
    for (let attempt = 1; attempt <= 3; attempt++) {
        try {
            const result = await apiCall('/api/user', { initData: tg.initData, referralCode: null });
            currentUser = result;
            localStorage.setItem('cachedUser', JSON.stringify(result));
            updateUI();
            loadWithdrawalHistory();
            updateAdStreakDisplay();
            loadBonusHistory();
            success = true;
            break;
        } catch (err) {
            console.error(`Refresh attempt ${attempt} failed:`, err.message);
            if (attempt < 3) await new Promise(r => setTimeout(r, 1000));
        }
    }
    
    if (!success) {
        console.error('Refresh user failed completely');
        if (currentUser) {
            updateUI();
        } else {
            showRetryButton();
        }
    }
}
window.refreshUser = refreshUser;

async function addCoins(amount, reason = 'reward') {
    try {
        // Change the reason to 'ad' just to match the backend
        await apiCall('/api/ad-reward', { initData: tg.initData, rewardAmount: amount, adType: 'ad' });
        
        await new Promise(resolve => setTimeout(resolve, 500));
        
        await refreshUser();
        return true;
    } catch (err) { showNotification('Failed: ' + err.message, true); return false; }
}
window.addCoins = addCoins;

// ============================================================
// UI UPDATE FUNCTIONS
// ============================================================

function updateUI() {
    if (!currentUser) {
        const cached = localStorage.getItem('cachedUser');
        if (cached) {
            try { currentUser = JSON.parse(cached); } catch(e) {}
        }
        if (!currentUser) return;
    }
    
    // ✅ CHECK IF USER IS RETURNING AFTER SOFT DELETE
    if (currentUser.is_returning) {
        const referrals = currentUser.referrals || 0;
        const tier = currentUser.tier || 'Fresher';
        const welcomeMsg = `👋 Welcome back! Your coins were reset due to inactivity, but your referrals (${referrals}) and tier (${tier}) are safe. Start earning again!`;
        showNotification(welcomeMsg, false);
        currentUser.is_returning = false;
    }
    
    const coins = parseFloat(currentUser.coins) || 0;
    const progress = Math.min((coins / COIN_ECONOMY.MIN_WITHDRAWAL_COINS) * 100, 100);
    
    // Update coin display WITH COMMAS
    const coinsEl = document.getElementById('coins');
    if (coinsEl) {
        coinsEl.textContent = formatNumberWithCommas(coins);
    }
    
    // Update tier display
    const tierEl = document.getElementById('tier');
    const tierNameEl = document.getElementById('tierName');
    const tierIconEl = document.getElementById('tierIcon');
    const tierMultiplierEl = document.getElementById('tierMultiplier');
    
    const tier = currentUser.tier || 'Fresher';
    const tierConfig = {
        'Fresher': { icon: '🌱', multiplier: '1.0x' },
        'Brute': { icon: '🔥', multiplier: '1.5x' },
        'Silver': { icon: '🥈', multiplier: '2.0x' },
        'Gold': { icon: '🥇', multiplier: '2.5x' },
        'Platinum': { icon: '💎', multiplier: '3.0x' }
    };
    
    const config = tierConfig[tier] || tierConfig['Fresher'];
    
    if (tierEl) tierEl.textContent = tier;
    if (tierNameEl) tierNameEl.textContent = tier;
    if (tierIconEl) tierIconEl.textContent = config.icon;
    if (tierMultiplierEl) tierMultiplierEl.textContent = config.multiplier;
    
    // Update progress with commas
    const progressAmount = document.getElementById('progressAmount');
    const progressBar = document.getElementById('progressBar');
    if (progressAmount) {
        progressAmount.textContent = `${formatNumberWithCommas(coins)} / ${formatNumberWithCommas(COIN_ECONOMY.MIN_WITHDRAWAL_COINS)} COINS`;
    }
    if (progressBar) progressBar.style.width = progress + '%';
    
    const referralCount = document.getElementById('referralCount');
    const referralCountTab = document.getElementById('referralCountTab');
    if (referralCount) referralCount.textContent = currentUser.referrals || 0;
    if (referralCountTab) referralCountTab.textContent = currentUser.referrals || 0;
    
    const referralReward = document.getElementById('referralReward');
    if (referralReward) {
        const reward = COIN_ECONOMY.REFERRAL_REWARDS_COINS[tier] || 5;
        referralReward.textContent = `${reward.toFixed(2)} COINS`;
    }
    
    const reward = COIN_ECONOMY.AD_REWARDS[tier] || 0.2;
    const adReward = document.getElementById('adReward');
    if (adReward) adReward.textContent = reward.toFixed(2);
    const adRewardUnit = document.getElementById('adRewardUnit');
    if (adRewardUnit) adRewardUnit.textContent = reward === 1 ? 'COIN' : 'COINS';
    
    const referralLink = document.getElementById('referralLink');
    if (referralLink && currentUser.referral_code) {
        referralLink.textContent = `https://t.me/YzemanBot?start=${currentUser.referral_code}`;
    }
    
    const referralPerInvite = document.getElementById('referralPerInvite');
    if (referralPerInvite) {
        referralPerInvite.textContent = COIN_ECONOMY.REFERRAL_REWARDS_COINS[tier] || 5;
    }
    
    const withdrawBtn = document.getElementById('withdrawBtn');
    if (withdrawBtn) withdrawBtn.disabled = coins < COIN_ECONOMY.MIN_WITHDRAWAL_COINS;
    
    const walletInput = document.getElementById('walletAddress');
    if (walletInput && currentUser.wallet_address) walletInput.value = currentUser.wallet_address;
    
    const currentRefs = document.getElementById('currentRefs');
    const nextTierReq = document.getElementById('nextTierReq');
    const tierProgressBar = document.getElementById('tierProgressBar');
    if (currentRefs && currentUser.referrals !== undefined) {
        currentRefs.textContent = currentUser.referrals || 0;
        const tiers = ['Fresher', 'Brute', 'Silver', 'Gold', 'Platinum'];
        const tierRefs = Object.values(COIN_ECONOMY.TIER_REQUIREMENTS);
        const idx = tiers.indexOf(tier);
        const nextRefs = tierRefs[idx + 1] || tierRefs[tierRefs.length - 1];
        if (nextTierReq) nextTierReq.textContent = nextRefs;
        const tierProgress = ((currentUser.referrals || 0) / nextRefs) * 100;
        if (tierProgressBar) tierProgressBar.style.width = Math.min(tierProgress, 100) + '%';
    }
    
    const currentTierEl = document.getElementById('currentTier');
    if (currentTierEl) currentTierEl.textContent = tier;

// At the end of updateUI() in app.js, before the closing }
window.dispatchEvent(new CustomEvent('userDataUpdated', { detail: currentUser }));    
}

function updateAdStreakDisplay() {
    const streakEl = document.getElementById('adStreak');
    const totalAdsEl = document.getElementById('totalAdsWatched');
    const todayAdsEl = document.getElementById('adsWatchedToday');
    const dailyProgressEl = document.getElementById('dailyAdProgress');
    const weeklyProgressEl = document.getElementById('weeklyAdProgress');
    const streakDisplayEl = document.getElementById('adStreakDisplay');
    const weekDisplayEl = document.getElementById('adsWatchedWeekDisplay');
    if (streakEl) streakEl.textContent = adStreak;
    if (totalAdsEl) totalAdsEl.textContent = totalAdsWatched;
    if (todayAdsEl) todayAdsEl.textContent = adsWatchedToday;
    if (streakDisplayEl) streakDisplayEl.textContent = adStreak;
    if (weekDisplayEl) weekDisplayEl.textContent = adsWatchedWeek;
    if (dailyProgressEl) dailyProgressEl.style.width = Math.min((adsWatchedToday / COIN_ECONOMY.DAILY_AD_GOAL) * 100, 100) + '%';
    if (weeklyProgressEl) weeklyProgressEl.style.width = Math.min((adsWatchedWeek / COIN_ECONOMY.WEEKLY_AD_GOAL) * 100, 100) + '%';
}

// ============================================================
// AD HELPER FUNCTIONS - WITH WORKING BONUSES!
// ============================================================

function calculateAdReward() {
    const baseReward = COIN_ECONOMY.AD_REWARDS[currentUser?.tier] || 0.2;
    const rand = Math.random();
    let multiplier = 1;
    let luckyType = 'normal';
    
    if (rand < COIN_ECONOMY.EPIC_AD_CHANCE) { 
        multiplier = 25; 
        luckyType = 'epic'; 
    }
    else if (rand < COIN_ECONOMY.EPIC_AD_CHANCE + COIN_ECONOMY.MEGA_AD_CHANCE) { 
        multiplier = 10; 
        luckyType = 'mega'; 
    }
    else if (rand < COIN_ECONOMY.EPIC_AD_CHANCE + COIN_ECONOMY.MEGA_AD_CHANCE + COIN_ECONOMY.GOLDEN_AD_CHANCE) { 
        multiplier = 5; 
        luckyType = 'golden'; 
    }
    else if (rand < COIN_ECONOMY.EPIC_AD_CHANCE + COIN_ECONOMY.MEGA_AD_CHANCE + COIN_ECONOMY.GOLDEN_AD_CHANCE + COIN_ECONOMY.LUCKY_AD_CHANCE) { 
        multiplier = 2; 
        luckyType = 'lucky'; 
    }
    
    const finalReward = baseReward * multiplier;
    console.log(`🎲 Ad reward: base=${baseReward}, multiplier=${multiplier}x, type=${luckyType}, final=${finalReward}`);
    
    return { baseReward, multiplier, finalReward, luckyType };
}

function checkAndAwardStreakBonus() {
    const bonuses = COIN_ECONOMY.AD_STREAK_BONUSES;
    for (const [streakRequired, bonus] of Object.entries(bonuses)) {
        if (adStreak === parseInt(streakRequired)) {
            console.log(`🔥 Streak bonus earned: ${bonus} COINS for ${adStreak} ads streak!`);
            return bonus;
        }
    }
    return 0;
}

function checkAndAwardMilestones() {
    const milestones = COIN_ECONOMY.AD_MILESTONES;
    const earnedMilestones = JSON.parse(localStorage.getItem('earnedMilestones') || '[]');
    let milestoneBonus = 0;
    for (const [required, bonus] of Object.entries(milestones)) {
        if (totalAdsWatched >= parseInt(required) && !earnedMilestones.includes(required)) {
            milestoneBonus += bonus;
            earnedMilestones.push(required);
            console.log(`🏆 Milestone reached: ${required} ads! +${bonus} COINS`);
        }
    }
    localStorage.setItem('earnedMilestones', JSON.stringify(earnedMilestones));
    return milestoneBonus;
}

function updateAdStats() {
    adStreak++;
    totalAdsWatched++;
    adsWatchedToday++;
    lastAdDate = today;
    adsWatchedWeek++;
    localStorage.setItem('adStreak', adStreak);
    localStorage.setItem('totalAdsWatched', totalAdsWatched);
    localStorage.setItem('adsWatchedToday', adsWatchedToday);
    localStorage.setItem('adsWatchedWeek', adsWatchedWeek);
    localStorage.setItem('lastAdDate', lastAdDate);
    updateAdStreakDisplay();
    console.log(`📊 Ad stats updated: streak=${adStreak}, total=${totalAdsWatched}, today=${adsWatchedToday}, week=${adsWatchedWeek}`);
}

// A credited Visit Website reward contributes to streak and daily/weekly progress,
// but it is not a video ad and must never increase totalAdsWatched.
function localGoalDateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return year + '-' + month + '-' + day;
}

async function claimReachedAdGoals() {
    const goals = [];
    if (adsWatchedToday >= COIN_ECONOMY.DAILY_AD_GOAL && !dailyGoalClaimed) {
        goals.push({ type: 'daily', periodKey: localGoalDateKey() });
    }
    if (adsWatchedWeek >= COIN_ECONOMY.WEEKLY_AD_GOAL && !weeklyGoalClaimed) {
        const weekStart = new Date();
        weekStart.setDate(weekStart.getDate() - weekStart.getDay());
        goals.push({ type: 'weekly', periodKey: localGoalDateKey(weekStart) });
    }

    let earnedAny = false;
    for (const goal of goals) {
        try {
            const result = await apiCall('/api/claim-ad-goal', {
                initData: tg.initData,
                goalType: goal.type,
                periodKey: goal.periodKey,
                timezoneOffset: new Date().getTimezoneOffset()
            });
            if (result?.success) {
                if (goal.type === 'daily') {
                    dailyGoalClaimed = true;
                    localStorage.setItem('dailyGoalClaimed', 'true');
                } else {
                    weeklyGoalClaimed = true;
                    localStorage.setItem('weeklyGoalClaimed', 'true');
                }
                const reward = Number(result.reward) || 0;
                if (reward > 0) {
                    earnedAny = true;
                    showNotification(goal.type === 'daily'
                        ? '🎯 Daily goal reached! +' + reward + ' COINS'
                        : '🏆 Weekly goal reached! +' + reward + ' COINS');
                }
            }
        } catch (err) {
            console.warn('Could not claim ' + goal.type + ' ad goal yet:', err.message);
        }
    }
    if (earnedAny && typeof refreshUser === 'function') await refreshUser();
}

async function updateVisitWebsiteStreakStats() {
    const visitDate = new Date().toDateString();
    if (lastAdDate !== visitDate) {
        adsWatchedToday = 0;
        dailyGoalClaimed = false;
        localStorage.setItem('dailyGoalClaimed', 'false');
    }

    const currentWeekStart = new Date();
    currentWeekStart.setDate(currentWeekStart.getDate() - currentWeekStart.getDay());
    const currentWeekStartStr = currentWeekStart.toDateString();
    if ((localStorage.getItem('lastWeekStart') || '') !== currentWeekStartStr) {
        adsWatchedWeek = 0;
        weeklyGoalClaimed = false;
        localStorage.setItem('weeklyGoalClaimed', 'false');
        localStorage.setItem('lastWeekStart', currentWeekStartStr);
    }

    adStreak += 2;
    adsWatchedToday += 2;
    adsWatchedWeek += 2;
    lastAdDate = visitDate;

    localStorage.setItem('adStreak', String(adStreak));
    localStorage.setItem('adsWatchedToday', String(adsWatchedToday));
    localStorage.setItem('adsWatchedWeek', String(adsWatchedWeek));
    localStorage.setItem('lastAdDate', lastAdDate);
    updateAdStreakDisplay();
    console.log('Visit Website streak progress: streak=' + adStreak + ', today=' + adsWatchedToday + ', week=' + adsWatchedWeek + '; video-ad totals unchanged.');
    await claimReachedAdGoals();
}
window.countVisitWebsiteTowardAdStreak = updateVisitWebsiteStreakStats;

// ============================================================
// MONETAG REWARDED INTERSTITIAL INTEGRATION
// ============================================================

function initMonetag() {
    if (typeof window.show_9683863 === 'undefined') {
        console.warn('Monetag SDK not loaded yet');
        return false;
    }
    monetagReady = true;
    console.log('✅ Monetag ready');
    return true;
}

async function preloadMonetagAd() {
    if (!monetagReady) {
        if (!initMonetag()) return;
    }
    
    const userId = currentUser?.telegram_id || currentUser?.id || 'guest';
    
    try {
        console.log('🔄 Preloading Monetag ad...');
        await window.show_9683863({ 
            type: 'preload',
            ymid: String(userId)
        });
        adPreloaded = true;
        console.log('✅ Monetag ad preloaded successfully');
    } catch (err) {
        console.warn('⚠️ Preload failed, ad will load on demand:', err.message);
        adPreloaded = false;
    }
}

async function awardAdReward() {
    const { finalReward, luckyType } = calculateAdReward();
    updateAdStats();
    const streakBonus = checkAndAwardStreakBonus();
    const milestoneBonus = checkAndAwardMilestones();
    const totalCoins = finalReward + streakBonus + milestoneBonus;

    // Daily and weekly goal bonuses are claimed separately and idempotently.
    await claimReachedAdGoals();

    let celebrationMsg = 'Ad Completed!';
    if (luckyType === 'epic') celebrationMsg = '🔥 EPIC AD! 25x REWARD! 🔥';
    else if (luckyType === 'mega') celebrationMsg = '🌟 MEGA AD! 10x REWARD! 🌟';
    else if (luckyType === 'golden') celebrationMsg = '⭐ GOLDEN AD! 5x REWARD! ⭐';
    else if (luckyType === 'lucky') celebrationMsg = '✨ LUCKY AD! 2x REWARD! ✨';

    console.log('Video ad reward: ' + totalCoins + ' COINS (base: ' + finalReward + ', streak: ' + streakBonus + ', milestone: ' + milestoneBonus + ')');
    showCelebration(celebrationMsg, totalCoins);
    await addCoins(totalCoins, 'ad');

    if (streakBonus > 0) showNotification('🔥 Streak bonus! +' + streakBonus + ' COINS!');
    if (milestoneBonus > 0) showNotification('🎖️ Ad milestone! +' + milestoneBonus + ' COINS');

    adPreloaded = false;
    setTimeout(() => preloadMonetagAd(), 2000);
}

window.watchAd = async function() {
    if (!window.Telegram?.WebApp) {
        showNotification('Must open inside Telegram app', true);
        return;
    }
    
    if (!currentUser) {
        showNotification('Loading user data...', false);
        return;
    }
    
    if (isWatchingAd) {
        showNotification('Ad already in progress', true);
        return;
    }
    
    if (!monetagReady) {
        if (!initMonetag()) {
            showNotification('Ad network loading... Try again in a moment.', true);
            return;
        }
    }
    
    isWatchingAd = true;
    
    try {
        console.log('📺 Showing Monetag Rewarded Interstitial...');
        
        const userId = currentUser.telegram_id || currentUser.id || 'guest';
        
        await window.show_9683863({ 
            ymid: String(userId)
        });
        
        await awardAdReward();
        
    } catch (error) {
        console.error('Monetag ad error or skipped:', error);
        
        // 🛑 ADD THIS BLOCK: Log the failure to the server for Ad Network Health
        try {
            fetch('/api/ad-reward', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    initData: tg.initData, 
                    rewardAmount: 0, 
                    adType: 'error' 
                })
            });
        } catch (e) {}

        adStreak = 0;
        localStorage.setItem('adStreak', '0');
        updateAdStreakDisplay();
        
        let errorMsg = 'Ad not completed - streak reset';
        if (error.message) {
            if (error.message.includes('no ad') || error.message.includes('no fill')) {
                errorMsg = 'No ads available. Try again later.';
            }
        }
        showNotification(errorMsg, true);
        
        adPreloaded = false;
        setTimeout(() => preloadMonetagAd(), 3000);
    } finally {
        isWatchingAd = false;
    }
};

window.resetAdStreak = function() {
    adStreak = 0;
    localStorage.setItem('adStreak', '0');
    updateAdStreakDisplay();
    showNotification('Ad streak reset', false);
};

// ============================================================
// TASK FUNCTIONS
// ============================================================

async function checkTask(taskName) {
    try {
        const res = await apiCall('/api/check-task', { taskName, initData: tg.initData });
        return res?.completed || false;
    } catch (e) { return false; }
}

async function completeTaskOnServer(taskName, coins) {
    try {
        const res = await apiCall('/api/complete-task', { taskName, coins, initData: tg.initData });
        if (res?.success) {
            showNotification(res.message, false);
            const btn = document.getElementById(`task${taskName.charAt(0).toUpperCase() + taskName.slice(1)}`);
            if (btn) {
                btn.classList.add('completed');
                if (!btn.querySelector('.completed-badge')) {
                    const b = document.createElement('div');
                    b.className = 'completed-badge';
                    b.innerHTML = '✓ Done';
                    btn.appendChild(b);
                }
            }
            await refreshUser();
            return true;
        }
        return false;
    } catch (e) { showNotification('Failed to claim reward', true); return false; }
}

window.TASK_CONFIG = window.TASK_CONFIG || {};
window.handleTaskClick = window.handleTaskClick || function() {};
window.cancelTask = window.cancelTask || function() {};

// ============================================================
// BONUS CODES & HISTORY
// ============================================================

async function loadBonusHistory() {
    if (!currentUser) return;
    try {
        const response = await fetch('/api/bonus-history', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ initData: tg.initData })
        });
        if (response.ok) {
            const history = await response.json();
            displayBonusHistoryUI(history);
        }
    } catch (err) { console.error('Failed to load bonus history:', err); }
}

function displayBonusHistoryUI(history) {
    const container = document.getElementById('bonusHistoryList');
    if (!container) return;
    if (!history || history.length === 0) {
        container.innerHTML = '<div class="empty-bonus">No bonuses redeemed yet</div>';
        return;
    }
    container.innerHTML = history.map(item => {
        const redeemedDate = new Date(item.redeemed_at);
        const formattedDate = redeemedDate.toLocaleDateString() + ' ' + redeemedDate.toLocaleTimeString();
        return `
            <div class="bonus-history-item">
                <div>
                    <div class="bonus-code-display">${item.bonus_code}</div>
                    <div class="bonus-expiry">Redeemed: ${formattedDate}</div>
                </div>
                <div><span class="bonus-used-badge">✅ Redeemed</span></div>
            </div>
        `;
    }).join('');
}

async function redeemBonus() {
    const codeInput = document.getElementById('bonusCodeInput');
    if (!codeInput) return;
    const code = codeInput.value.trim().toUpperCase();
    if (!code) { showNotification('Enter a bonus code', true); return; }
    try {
        const response = await fetch('/api/redeem-bonus', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ initData: tg.initData, code: code })
        });
        const result = await response.json();
        if (!response.ok) { showNotification(result.error || 'Failed to redeem', true); return; }
        if (result.success) {
            showNotification(result.message || 'Bonus code redeemed!');
            await refreshUser();
            codeInput.value = '';
            await loadBonusHistory();
        }
    } catch (err) { showNotification('Failed to redeem code', true); }
}

// ============================================================
// WITHDRAWAL FUNCTIONS
// ============================================================

async function saveWallet() {
    const address = document.getElementById('walletAddress')?.value.trim();
    if (!address) { showNotification('Enter wallet address', true); return; }
    if (!address.startsWith('T') || address.length < 34) { showNotification('Please enter a valid USDT (TRC-20) wallet address (starts with T)', true); return; }
    try {
        await apiCall('/api/user', { initData: tg.initData, walletAddress: address });
        showNotification('Wallet saved!');
        await refreshUser();
    } catch (err) { showNotification('Failed to save wallet', true); }
}

function copyReferralLink() {
    const link = document.getElementById('referralLink')?.textContent;
    if (link) { navigator.clipboard.writeText(link); showNotification('Referral link copied!'); }
}

async function requestWithdrawal() {
    if (!currentUser) return;
    const coins = parseFloat(currentUser.coins) || 0;
    if (coins < COIN_ECONOMY.MIN_WITHDRAWAL_COINS) { showNotification(`Need ${COIN_ECONOMY.MIN_WITHDRAWAL_COINS} COINS to withdraw. You have ${coins.toFixed(2)} COINS`, true); return; }
    const wallet = document.getElementById('walletAddress')?.value.trim();
    if (!wallet) { showNotification('Please save your wallet address first', true); return; }
    try {
        const response = await fetch('/api/withdraw', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ initData: tg.initData, amount: COIN_ECONOMY.MIN_WITHDRAWAL_COINS, walletAddress: wallet }) });
        if (response.ok) { showNotification(`Withdrawal request submitted for ${COIN_ECONOMY.MIN_WITHDRAWAL_COINS} COINS!`); await refreshUser(); loadWithdrawalHistory(); } 
        else { const error = await response.text(); showNotification('Withdrawal failed: ' + error, true); }
    } catch (err) { showNotification('Error: ' + err.message, true); }
}

async function loadWithdrawalHistory() {
    try {
        const response = await fetch('/api/admin/withdrawals', { headers: { 'Authorization': 'Bearer admin123' } });
        if (response.ok) {
            const allWithdrawals = await response.json();
            const userWithdrawals = allWithdrawals.filter(w => w.user_id === currentUser?.id || w.telegram_id === currentUser?.telegram_id);
            displayWithdrawalHistory(userWithdrawals);
        } else displayWithdrawalHistory([]);
    } catch (err) { displayWithdrawalHistory([]); }
}

function displayWithdrawalHistory(history) {
    const container = document.getElementById('withdrawalHistoryList');
    if (!container) return;
    if (!history || history.length === 0) { container.innerHTML = '<div style="text-align:center; padding:20px;">No withdrawal requests yet</div>'; return; }
    container.innerHTML = history.map(w => {
        let statusClass = 'status-pending', statusText = w.status || 'pending';
        if (w.status === 'completed' || w.status === 'approved') { statusClass = 'status-completed'; statusText = '✅ Approved'; }
        else if (w.status === 'rejected' || w.status === 'failed') { statusClass = 'status-failed'; statusText = '❌ Rejected'; }
        else if (w.status === 'processing') { statusClass = 'status-processing'; statusText = '⏳ Processing'; }
        else { statusText = '⏳ Pending'; }
        return `<div class="history-item"><div class="history-amount">${w.amount || 0} COINS</div><div class="history-date">${new Date(w.created_at).toLocaleDateString()}</div><div><span class="${statusClass}">${statusText}</span></div></div>`;
    }).join('');
}

// Update last seen
fetch('/api/user/update-last-seen', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ initData: tg.initData })
}).catch(() => {});

// ============================================================
// DAILY REWARDS FUNCTIONS
// ============================================================

async function claimDailyReward() {
    try {
        const localDate = new Date().toISOString().split('T')[0];
        const result = await apiCall('/api/daily-reward', { initData: tg.initData, localDate });
        const streak = result.streak || 1;
        const totalReward = COIN_ECONOMY.DAILY_BASE_REWARD + (streak * COIN_ECONOMY.DAILY_STREAK_BONUS);
        await addCoins(totalReward, 'daily');
        showNotification(`🎁 Daily reward: +${totalReward.toFixed(2)} COINS! Streak: ${streak} days 🔥`);
        await refreshUser();
        if (document.getElementById('streakCount')) loadDailyStats();
    } catch (err) {
        showNotification(err.message, true);
    }
}

async function loadDailyStats() {
    try {
        const localDate = new Date().toISOString().split('T')[0];
        const data = await apiCall('/api/daily-stats', { initData: tg.initData, localDate });
        const streakCount = document.getElementById('streakCount');
        if (streakCount) streakCount.textContent = data.current_streak || 0;
    } catch (err) {
        console.error('Daily stats error:', err);
    }
}

// ============================================================
// WHEEL FUNCTIONS (Simplified)
// ============================================================

let wheelSpinning = false;

async function spinWheel() {
    if (wheelSpinning) return;
    wheelSpinning = true;
    try {
        const result = await apiCall('/api/wheel-spin', { initData: tg.initData });
        showNotification(`🎡 You won ${result.reward.toFixed(2)} COINS!`);
        await refreshUser();
        await loadWheelStatus();
    } catch (err) {
        showNotification(err.message, true);
    } finally {
        wheelSpinning = false;
    }
}

async function loadWheelStatus() {
    try {
        const data = await apiCall('/api/wheel-status', { initData: tg.initData });
        const spinBtn = document.getElementById('spinBtn');
        if (spinBtn) spinBtn.disabled = !data.can_spin;
        const statusDiv = document.getElementById('statusText');
        const timerDiv = document.getElementById('timerText');
        const lastRewardDiv = document.getElementById('lastRewardText');
        if (statusDiv) statusDiv.innerHTML = data.can_spin ? '✅ Ready to spin!' : '⏳ Next spin available in:';
        if (timerDiv && !data.can_spin) timerDiv.innerHTML = `${data.days_left} day${data.days_left !== 1 ? 's' : ''}`;
        if (lastRewardDiv && data.last_reward > 0) lastRewardDiv.innerHTML = `Last spin: ${data.last_reward.toFixed(2)} COINS!`;
    } catch (err) { console.error('Wheel status error:', err); }
}

// ============================================================
// INITIALIZATION
// ============================================================

async function init() {
    initMonetag();
    
    try { AudioManager.updateVolumeUI(); } catch (e) {}
    
    currentUser = await registerUser();
    if (currentUser) {
        updateUI();
        updateAdStreakDisplay();
        await claimReachedAdGoals();
        loadWithdrawalHistory();
        loadBonusHistory();
        if (document.getElementById('streakCount')) loadDailyStats();
        if (document.getElementById('wheelCanvas')) loadWheelStatus();
        
        setTimeout(preloadMonetagAd, 2000);
    }
    
    // Button event listeners
    const watchAdBtn = document.getElementById('watchAdBtn');
    if (watchAdBtn) watchAdBtn.addEventListener('click', watchAd);
    
    // ✅ FIXED: Redeem bonus button — always works
    const redeemBonusBtn = document.getElementById('redeemBonusBtn');
    if (redeemBonusBtn) {
        // Remove ALL previous listeners by cloning
        const newRedeemBtn = redeemBonusBtn.cloneNode(true);
        redeemBonusBtn.parentNode.replaceChild(newRedeemBtn, redeemBonusBtn);
        
        // Add fresh click listener
        newRedeemBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const input = document.getElementById('bonusCodeInput');
            if (!input) {
                showNotification('Input not found', true);
                return;
            }
            
            const code = input.value.trim().toUpperCase();
            if (!code) {
                showNotification('Enter a bonus code', true);
                return;
            }
            
            // Call the redeem function
            redeemBonus();
        });
        
        // Ensure button is style-clickable
        newRedeemBtn.style.pointerEvents = 'auto';
        newRedeemBtn.style.zIndex = '5';
        newRedeemBtn.style.position = 'relative';
    }
    
    // Add Enter key support for bonus input
    const bonusInput = document.getElementById('bonusCodeInput');
    if (bonusInput) {
        // Ensure input is focusable
        bonusInput.style.pointerEvents = 'auto';
        bonusInput.style.zIndex = '1';
        
        bonusInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                redeemBonus();
            }
        });
        
        // Fix touch/click on input
        bonusInput.addEventListener('touchstart', function(e) {
            e.stopPropagation();
            this.focus();
        }, { passive: false });
        
        bonusInput.addEventListener('click', function(e) {
            e.stopPropagation();
            this.focus();
        });
    }
    
    const copyBtn = document.getElementById('copyBtn');
    if (copyBtn) copyBtn.addEventListener('click', copyReferralLink);
    
    const saveWalletBtn = document.getElementById('saveWalletBtn');
    if (saveWalletBtn) saveWalletBtn.addEventListener('click', saveWallet);
    
    const withdrawBtn = document.getElementById('withdrawBtn');
    if (withdrawBtn) withdrawBtn.addEventListener('click', requestWithdrawal);
    
    const spinBtn = document.getElementById('spinBtn');
    if (spinBtn) spinBtn.addEventListener('click', spinWheel);
}

document.addEventListener('DOMContentLoaded', init);
