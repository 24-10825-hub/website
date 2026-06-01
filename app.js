/* -------------------------------------------------------------
 * BoKyung's Mystic Lounge - Primary Application Logic
 * Pure Vanilla ES6 Javascript
 * ------------------------------------------------------------- */

// State Management
const STATE = {
    activeTab: 'home',
    activeLoungeTab: 'tarot',
    tarot: {
        drawn: [null, null, null],
        hasDrawn: false
    },
    saju: {
        registeredMembers: [],
        selectedMembers: [] // array of max 2 members for compatibility
    },
    game: {
        active: false,
        day: 1,
        cash: 10000,
        inventory: {
            lemon: 0,
            sugar: 0,
            ice: 0
        },
        ingredientsPrice: {
            lemon: 200,
            sugar: 50,
            ice: 30
        },
        recipe: {
            lemon: 2,
            sugar: 2,
            ice: 3
        },
        pricePerCup: 500,
        marketingSpend: 100,
        stocks: [
            { id: 'sajutech', name: '사주테크 (Mystic)', price: 1200, prevPrice: 1200, owned: 0, volatility: 0.35, trend: 0 },
            { id: 'lemonsoft', name: '레몬소프트 (Tech)', price: 2500, prevPrice: 2500, owned: 0, volatility: 0.15, trend: 0 },
            { id: 'bakery', name: '베이커리홀딩스 (Food)', price: 4000, prevPrice: 4000, owned: 0, volatility: 0.05, trend: 0 },
            { id: 'trendmkt', name: '트렌드마케팅 (Mkt)', price: 800, prevPrice: 800, owned: 0, volatility: 0.25, trend: 0 }
        ],
        newsHeadline: "",
        weather: { type: 'sunny', temp: 25, label: '맑음 (25°C)', multiplier: 1.0 }
    },
    guestbook: []
};

// Constant Databases
const TAROT_DB = [
    {
        id: 0,
        name: "0. The Fool (바보)",
        illustration: "🎈",
        keyword: "무한한 가능성과 모험",
        past: "자신의 재능이 무엇인지 한정 짓지 않고, 다양한 호기심으로 이것저것 다방면을 탐색하던 자유롭고 순수한 시기였습니다.",
        present: "진로(경제/마케팅)에 대해 첫 발을 떼는 순간입니다. 두려워하지 말고 당신만의 독창적이고 참신한 아이디어를 세상에 기획해 보세요!",
        future: "새로운 도전을 통해 상상치 못했던 멋진 성장 기회를 잡게 될 것입니다. 창의적인 스타트업이나 마케팅 공모전에서 빛을 봅니다."
    },
    {
        id: 1,
        name: "I. The Magician (마법사)",
        illustration: "✨",
        keyword: "재능과 창조적 설득력",
        past: "말솜씨와 기획력이 뛰어나 주변 사람들의 이목을 사로잡았고, 다방면에서 스마트하다는 평을 받아온 적극적인 과거였습니다.",
        present: "마케팅 전략을 실현할 완벽한 도구를 손에 쥐고 있습니다. 뛰어난 구변과 트렌디한 감각으로 사람들의 마음을 유혹하고 설득하기에 완벽한 타이밍입니다.",
        future: "당신의 완벽한 스피치와 기획안이 심사위원과 대중의 마음을 100% 훔칠 것이며, 탁월한 브랜드 리더로 성장하게 됩니다."
    },
    {
        id: 2,
        name: "II. The High Priestess (여사제)",
        illustration: "🌙",
        keyword: "통찰력과 행동경제적 직관",
        past: "앞장서기보다는 한 발짝 물러서서 주위를 관찰하고, 책을 읽거나 내면의 지식을 차분하게 쌓아 올리던 사색적인 시기였습니다.",
        present: "소비자의 무의식적인 니즈(보이지 않는 심리)를 조용히 꿰뚫어 보는 뛰어난 직관력이 발동하고 있습니다. 데이터 뒤의 진짜 욕망을 짚어내세요.",
        future: "소비자 행동 분석 및 시장 예측 분야에서 남다른 학업적 성취를 거두며, 깊이 있는 마케팅 분석가나 행동경제학자로 성장합니다."
    },
    {
        id: 3,
        name: "III. The Empress (여황제)",
        illustration: "👑",
        keyword: "풍요와 시장 지배력",
        past: "주변인들에게 사랑과 지지를 듬뿍 받았고, 삶의 풍요로움과 정서적 지지 기반이 안정적으로 다져진 따뜻한 과거였습니다.",
        present: "그동안 기획하고 공들였던 학업적 아이디어나 비즈니스 구상이 드디어 큰 결실(고수익 또는 우수 성적)을 맺기 직전의 단계입니다.",
        future: "시장의 파이를 극대화하여 거대한 트렌드를 지배하게 될 것입니다. 경제적 부와 커리어적 번창이 함께 찾아오는 축복의 미래입니다."
    },
    {
        id: 4,
        name: "X. Wheel of Fortune (운명의 수레바퀴)",
        illustration: "🎡",
        keyword: "인생의 큰 기회와 순환",
        past: "삶의 큰 터닝포인트가 되는 중요한 인연이나 사건이 있어, 진로(경제/마케팅 등)를 자연스럽게 결정짓는 계기가 되었습니다.",
        present: "경기 변동(콘드라티에프 파동)처럼 인생의 큰 상승 기류를 타고 있습니다. 망설이던 투자나 적극적인 비즈니스 협업을 즉시 시도하세요.",
        future: "노력했던 퍼즐 조각들이 톱니바퀴 맞물리듯 정확하게 돌아가며 원하는 대학교 진학과 장학금 획득 등의 대박 운으로 이어집니다."
    },
    {
        id: 5,
        name: "XIX. The Sun (태양)",
        illustration: "☀️",
        keyword: "눈부신 성공과 상한가",
        past: "매우 밝고 에너지 넘치는 성격으로 활약했으며, 주위 사람들에게 긍정의 에너지를 뽐내던 환한 시기였습니다.",
        present: "에너지가 최정상에 도달했습니다. 당신의 마케팅 아이디어는 널리 퍼져 업계의 환호를 받을 것이며, 장벽 없는 대성공을 예고합니다.",
        future: "당신이 벌인 사업과 주식 투자는 뜨겁게 솟구쳐 '상한가'를 기록할 것이며, 밝은 빛 속에서 최고의 성취를 만끽하게 됩니다."
    }
];

const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

const ELEMENT_MAP = {
    '甲': 'wood', '乙': 'wood', '寅': 'wood', '卯': 'wood',
    '丙': 'fire', '丁': 'fire', '巳': 'fire', '午': 'fire',
    '戊': 'earth', '己': 'earth', '辰': 'earth', '戌': 'earth', '丑': 'earth', '未': 'earth',
    '庚': 'metal', '辛': 'metal', '申': 'metal', '酉': 'metal',
    '壬': 'water', '癸': 'water', '亥': 'water', '子': 'water'
};

const ELEMENT_NAMES = {
    wood: '목 (木 - 성장)',
    fire: '화 (火 - 추진력)',
    earth: '토 (土 - 신뢰)',
    metal: '금 (金 - 결단력)',
    water: '수 (水 - 통찰)'
};

const ELEMENT_COLORS = {
    wood: 'hsl(120, 90%, 65%)',
    fire: 'hsl(0, 90%, 65%)',
    earth: 'hsl(45, 90%, 65%)',
    metal: 'hsl(0, 0%, 85%)',
    water: 'hsl(210, 90%, 65%)'
};

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initTarot();
    initSajuLounge();
    initGuestbook();
    
    // Auto-update estimated cost for Lemonade Stand on startup
    updateStrategyValues();
});

// --- NAVIGATION LOGIC ---
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link, .mobile-link');
    const navToggle = document.getElementById('navToggle');
    const mobileNav = document.getElementById('mobileNav');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const tabId = link.getAttribute('data-tab');
            switchSection(tabId);
            
            // Close mobile menu if open
            mobileNav.classList.remove('open');
        });
    });

    navToggle.addEventListener('click', () => {
        mobileNav.classList.toggle('open');
    });
}

function switchSection(tabId) {
    STATE.activeTab = tabId;
    
    // Update nav links active class
    document.querySelectorAll('.nav-link, .mobile-link').forEach(link => {
        if (link.getAttribute('data-tab') === tabId) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Update section visibility
    document.querySelectorAll('.tab-content').forEach(section => {
        if (section.id === tabId) {
            section.classList.add('active-section');
        } else {
            section.classList.remove('active-section');
        }
    });

    // Custom side effects per tab
    if (tabId === 'game' && !STATE.game.active) {
        // Show start screen
        document.getElementById('game-start-screen').style.display = 'block';
        document.getElementById('game-play-board').style.display = 'none';
        document.getElementById('game-over-screen').style.display = 'none';
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Lounge Subtabs (Tarot vs Saju)
function switchLoungeTab(subTabId) {
    STATE.activeLoungeTab = subTabId;
    
    document.querySelectorAll('.lounge-tab-btn').forEach(btn => {
        if (btn.outerHTML.includes(subTabId === 'tarot' ? '타로' : '사주')) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    document.querySelectorAll('.lounge-tab-content').forEach(content => {
        if (content.id === `lounge-${subTabId}`) {
            content.classList.add('active-lounge-tab');
        } else {
            content.classList.remove('active-lounge-tab');
        }
    });
}

// --- TAROT DESK LOGIC ---
function initTarot() {
    const slots = document.querySelectorAll('.tarot-card-slot');
    slots.forEach(slot => {
        slot.addEventListener('click', () => {
            const index = parseInt(slot.getAttribute('data-index'));
            if (!STATE.tarot.drawn[index]) {
                drawTarotCard(slot, index);
            }
        });
    });
    
    document.getElementById('resetTarotBtn').style.display = 'none';
}

function drawTarotCard(slotElement, index) {
    // Select a card that isn't drawn yet
    const alreadyDrawnIds = STATE.tarot.drawn.filter(c => c !== null).map(c => c.id);
    const pool = TAROT_DB.filter(c => !alreadyDrawnIds.includes(c.id));
    
    if (pool.length === 0) return;
    
    const randomCard = pool[Math.floor(Math.random() * pool.length)];
    STATE.tarot.drawn[index] = randomCard;
    
    // Inject Back of Card Details
    const backElement = slotElement.querySelector('.tarot-card-back');
    backElement.innerHTML = `
        <div class="t-illustration">${randomCard.illustration}</div>
        <div class="t-name">${randomCard.name}</div>
        <span class="t-keyword">${randomCard.keyword}</span>
    `;

    // Add Flipped Class to start CSS 3D transition
    slotElement.classList.add('flipped');
    
    // Check if all cards drawn
    const allDrawn = STATE.tarot.drawn.every(c => c !== null);
    if (allDrawn) {
        STATE.tarot.hasDrawn = true;
        setTimeout(displayTarotReadings, 800);
    }
}

function displayTarotReadings() {
    const panel = document.getElementById('tarotReadings');
    panel.style.display = 'block';
    
    // Ingest specific readings
    const pastCard = STATE.tarot.drawn[0];
    const presentCard = STATE.tarot.drawn[1];
    const futureCard = STATE.tarot.drawn[2];

    document.querySelector('#reading-past .card-name-title').textContent = pastCard.name;
    document.querySelector('#reading-past .card-text-desc').textContent = pastCard.past;

    document.querySelector('#reading-present .card-name-title').textContent = presentCard.name;
    document.querySelector('#reading-present .card-text-desc').textContent = presentCard.present;

    document.querySelector('#reading-future .card-name-title').textContent = futureCard.name;
    document.querySelector('#reading-future .card-text-desc').textContent = futureCard.future;

    // Synthesize Bo-kyung's marketing feedback summary
    const summaryText = `과거 당신은 "${pastCard.keyword}"의 자세로 내실을 닦았고, 현재는 "${presentCard.keyword}"의 상황을 마주하고 있습니다. 
    이 기운을 살려 나아간다면 미래에는 "${futureCard.keyword}"의 결실을 맺게 될 것입니다! 
    당신의 강점과 열정을 하나로 묶어 당당히 마케팅/경제 세계로 뛰어들어 보세요. 보경이가 당신의 빛나는 여정을 늘 응원합니다! 🌟`;

    document.getElementById('tarotSummaryText').textContent = summaryText;
    document.getElementById('resetTarotBtn').style.display = 'inline-flex';
    
    // Scroll smoothly to readings
    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function resetTarot() {
    STATE.tarot.drawn = [null, null, null];
    STATE.tarot.hasDrawn = false;
    
    document.querySelectorAll('.tarot-card-slot').forEach(slot => {
        slot.classList.remove('flipped');
    });
    
    document.getElementById('tarotReadings').style.display = 'none';
    document.getElementById('resetTarotBtn').style.display = 'none';
}

// --- SAJU & COMPATIBILITY LOUNGE LOGIC ---
function initSajuLounge() {
    // 1. Load from Local Storage (or seed initial members)
    const localData = localStorage.getItem('mystic_lounge_members');
    if (localData) {
        STATE.saju.registeredMembers = JSON.parse(localData);
    } else {
        // Pre-populate with Cha Bo-kyung and economics/marketing giants
        STATE.saju.registeredMembers = [
            {
                id: 'bokyung',
                name: '차보경 (ISFP 마케터)',
                mbti: 'ISFP',
                date: '2008-10-12',
                hour: '5', // 사시
                pillars: {
                    year: { stem: '戊', branch: '子' },
                    month: { stem: '壬', branch: '戌' },
                    day: { stem: '丙', branch: '申' },
                    hour: { stem: '癸', branch: '巳' }
                },
                elements: { wood: 0, fire: 2, earth: 2, metal: 2, water: 2 },
                isSystem: true
            },
            {
                id: 'kotler',
                name: '필립 코틀러 (마케팅 대부)',
                mbti: 'ENTJ',
                date: '1931-05-27',
                hour: '6', // 오시
                pillars: {
                    year: { stem: '辛', branch: '未' },
                    month: { stem: '癸', branch: '巳' },
                    day: { stem: '丁', branch: '未' },
                    hour: { stem: '丙', branch: '午' }
                },
                elements: { wood: 0, fire: 4, earth: 2, metal: 1, water: 1 },
                isSystem: true
            },
            {
                id: 'asmith',
                name: '아담 스미스 (국부론 저자)',
                mbti: 'INTJ',
                date: '1723-06-05',
                hour: '3', // 묘시
                pillars: {
                    year: { stem: '癸', branch: '卯' },
                    month: { stem: '戊', branch: '午' },
                    day: { stem: '庚', branch: '寅' },
                    hour: { stem: '己', branch: '卯' }
                },
                elements: { wood: 3, fire: 1, earth: 2, metal: 1, water: 1 },
                isSystem: true
            }
        ];
        saveMembersToLocal();
    }

    renderMembersGrid();
}

function saveMembersToLocal() {
    localStorage.setItem('mystic_lounge_members', JSON.stringify(STATE.saju.registeredMembers));
}

// 60-Gapja Saju calculation engine
function calculateFourPillars(name, dateStr, hourVal) {
    const birthdate = new Date(dateStr);
    const year = birthdate.getFullYear();
    const month = birthdate.getMonth() + 1; // 1-12
    const day = birthdate.getDate();

    // 1. Year Pillar
    // 4 AD was a 甲子 year
    const yearIndex = (year - 4) % 60;
    const yearStem = STEMS[(yearIndex + 60) % 10];
    const yearBranch = BRANCHES[(yearIndex + 60) % 12];

    // 2. Month Pillar
    // Solar terms shift starting month. Simplified lookup logic:
    let monthIndex = month;
    if (monthIndex === 1) monthIndex = 13; // treats Jan as 13th month of previous year for solar term alignment
    
    // Rule: if Year Stem is 甲/己 -> Feb is 丙寅. If 乙/庚 -> 戊寅. 丙/辛 -> 庚寅. 丁/壬 -> 壬寅. 戊/癸 -> 甲寅
    const yStemIndex = STEMS.indexOf(yearStem);
    const stemStart = (yStemIndex % 5 * 2 + 2) % 10;
    const monthStemIndex = (stemStart + (monthIndex - 2)) % 10;
    const monthStem = STEMS[(monthStemIndex + 10) % 10];
    const monthBranch = BRANCHES[monthIndex % 12];

    // 3. Day Pillar
    // Base Date: Jan 1, 1900 is 甲戌 (Stem index 0, Branch index 10, offset index 10 in 60-cycle)
    const baseDate = new Date(1900, 0, 1);
    const userDate = new Date(year, month - 1, day);
    const diffTime = userDate.getTime() - baseDate.getTime();
    const elapsedDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    const dayIndex = (elapsedDays + 10) % 60;
    const dayStem = STEMS[(dayIndex + 60) % 10];
    const dayBranch = BRANCHES[(dayIndex + 60) % 12];

    // 4. Hour Pillar
    let hourStem = '?';
    let hourBranch = '?';
    
    if (hourVal !== "") {
        const hVal = parseInt(hourVal); // 0-11
        hourBranch = BRANCHES[hVal];
        // Rule: Hour stem depends on Day Stem
        const dStemIndex = STEMS.indexOf(dayStem);
        const hourStemStart = (dStemIndex % 5 * 2) % 10; // 자시 stem index
        const hStemIndex = (hourStemStart + hVal) % 10;
        hourStem = STEMS[hStemIndex];
    }

    const pillars = {
        year: { stem: yearStem, branch: yearBranch },
        month: { stem: monthStem, branch: monthBranch },
        day: { stem: dayStem, branch: dayBranch },
        hour: { stem: hourStem, branch: hourBranch }
    };

    // Calculate Elemental distribution
    const elements = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
    
    const incrementElement = (char) => {
        if (ELEMENT_MAP[char]) {
            elements[ELEMENT_MAP[char]]++;
        }
    };

    incrementElement(yearStem);
    incrementElement(yearBranch);
    incrementElement(monthStem);
    incrementElement(monthBranch);
    incrementElement(dayStem);
    incrementElement(dayBranch);
    if (hourVal !== "") {
        incrementElement(hourStem);
        incrementElement(hourBranch);
    }

    return { pillars, elements };
}

function registerSaju(event) {
    event.preventDefault();
    
    const nameInput = document.getElementById('sajuName');
    const dateInput = document.getElementById('sajuBirthdate');
    const hourInput = document.getElementById('sajuBirthhour');
    
    const name = nameInput.value.trim();
    const dateStr = dateInput.value;
    const hourVal = hourInput.value;
    
    if (!name || !dateStr) return;
    
    // Calculate Saju
    const result = calculateFourPillars(name, dateStr, hourVal);
    
    // Check if duplicate name exists, if so overwrite or append
    const existingIndex = STATE.saju.registeredMembers.findIndex(m => m.name === name && !m.isSystem);
    
    const newMember = {
        id: existingIndex >= 0 ? STATE.saju.registeredMembers[existingIndex].id : 'user_' + Date.now(),
        name: name,
        mbti: document.getElementById('gbMbti').value || 'ISFP', // borrows MBTI from guestbook selector or default
        date: dateStr,
        hour: hourVal,
        pillars: result.pillars,
        elements: result.elements,
        isSystem: false
    };

    if (existingIndex >= 0) {
        STATE.saju.registeredMembers[existingIndex] = newMember;
    } else {
        STATE.saju.registeredMembers.push(newMember);
    }

    saveMembersToLocal();
    renderMembersGrid();
    
    // Display Personal Saju Result Card
    displaySajuResultCard(newMember);
    
    // Reset Form
    nameInput.value = '';
    dateInput.value = '';
    hourInput.value = '';
}

function displaySajuResultCard(member) {
    const container = document.getElementById('latestSajuDisplay');
    container.style.display = 'block';
    
    document.getElementById('latestSajuTitle').innerHTML = `✨ <strong>${member.name}</strong> 님의 사주 만세력`;
    
    // Pillars
    document.getElementById('stem-year').textContent = member.pillars.year.stem;
    document.getElementById('stem-year').className = `p-stem ${getElementClass(member.pillars.year.stem)}`;
    document.getElementById('branch-year').textContent = member.pillars.year.branch;
    document.getElementById('branch-year').className = `p-branch ${getElementClass(member.pillars.year.branch)}`;

    document.getElementById('stem-month').textContent = member.pillars.month.stem;
    document.getElementById('stem-month').className = `p-stem ${getElementClass(member.pillars.month.stem)}`;
    document.getElementById('branch-month').textContent = member.pillars.month.branch;
    document.getElementById('branch-month').className = `p-branch ${getElementClass(member.pillars.month.branch)}`;

    document.getElementById('stem-day').textContent = member.pillars.day.stem;
    document.getElementById('stem-day').className = `p-stem highlight-stem ${getElementClass(member.pillars.day.stem)}`;
    document.getElementById('branch-day').textContent = member.pillars.day.branch;
    document.getElementById('branch-day').className = `p-branch ${getElementClass(member.pillars.day.branch)}`;

    document.getElementById('stem-hour').textContent = member.pillars.hour.stem;
    document.getElementById('stem-hour').className = `p-stem ${getElementClass(member.pillars.hour.stem)}`;
    document.getElementById('branch-hour').textContent = member.pillars.hour.branch;
    document.getElementById('branch-hour').className = `p-branch ${getElementClass(member.pillars.hour.branch)}`;

    // Elements chart
    const barsContainer = document.getElementById('elementalBars');
    barsContainer.innerHTML = '';
    
    const totalCount = Object.values(member.elements).reduce((a, b) => a + b, 0);
    
    Object.keys(member.elements).forEach(elem => {
        const count = member.elements[elem];
        const pct = totalCount > 0 ? Math.round((count / totalCount) * 100) : 0;
        
        const barGroup = document.createElement('div');
        barGroup.className = 'ebar-group';
        barGroup.innerHTML = `
            <span class="ebar-lbl">${ELEMENT_NAMES[elem].split(' ')[0]}</span>
            <div class="ebar-progress-wrapper">
                <div class="ebar-progress" style="width: ${pct}%; background-color: ${ELEMENT_COLORS[elem]}; box-shadow: 0 0 10px ${ELEMENT_COLORS[elem]}88;"></div>
            </div>
            <span class="ebar-val">${count}개</span>
        `;
        barsContainer.appendChild(barGroup);
    });

    // Destiny description
    const textDesc = document.getElementById('sajuDestinyText');
    const dayStem = member.pillars.day.stem;
    const dayMasterElement = ELEMENT_MAP[dayStem];
    
    let analysis = `귀하의 타고난 자아를 상징하는 일간(日干)은 <strong>${dayStem} (${ELEMENT_NAMES[dayMasterElement].split(' ')[0]}의 성질)</strong>입니다. <br><br>`;
    
    if (dayMasterElement === 'wood') {
        analysis += `성장하려는 의지가 돋보이는 목(木)의 힘을 타고나셨네요! 마치 거목처럼 강한 탐구열이 있어 마케팅과 경제 분야의 기획 씨앗을 탄탄하게 뿌려 나가기에 안성맞춤인 사주입니다.`;
    } else if (dayMasterElement === 'fire') {
        analysis += `세상을 붉게 물들이는 뜨거운 불꽃 화(火)의 리더십을 가졌군요. 탁월한 자기표현 능력과 화려한 언변으로, 소비자 심리를 매혹시키는 뛰어난 PR/브랜드 마케터로서의 천성이 가득합니다!`;
    } else if (dayMasterElement === 'earth') {
        analysis += `주변을 편안하게 조율하는 넓은 대지 토(土)의 기운입니다. 든든한 신뢰성과 거시적인 시야를 겸비하여, 수많은 거시경제 데이터와 소비자 지수를 안정적이고 치밀하게 정독하고 분석하는 분석가 성향입니다.`;
    } else if (dayMasterElement === 'metal') {
        analysis += `날카롭고 예리하게 가공된 보석 금(金)의 기운을 가지고 계시네요. 냉철한 분석과 수학적인 가치 평가 능력이 뛰어나, 시장의 수요-공급 곡선을 읽어내며 정확하게 상품의 적정 가치를 조율하는 재무·경제 기획에 소질이 있습니다.`;
    } else if (dayMasterElement === 'water') {
        analysis += `끊임없이 흐르고 침투하는 유연하고 차분한 수(水)의 대가입니다. 깊은 물밑 같은 엄청난 직관력을 지녀, 소비자의 내면에 숨어있는 미묘한 심리를 기가 막히게 캐치하고 유연하게 전략을 전환하는 기획자 스타일입니다.`;
    }
    
    textDesc.innerHTML = analysis;
    
    // Auto Scroll to profile registry result
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function getElementClass(char) {
    if (char === '?') return '';
    const elem = ELEMENT_MAP[char];
    return elem ? `element-${elem}` : '';
}

// Render Members Grid
function renderMembersGrid() {
    const grid = document.getElementById('membersGrid');
    grid.innerHTML = '';
    
    document.getElementById('membersCount').textContent = `총 ${STATE.saju.registeredMembers.length}명`;

    STATE.saju.registeredMembers.forEach(member => {
        const isSelected = STATE.saju.selectedMembers.some(m => m.id === member.id);
        
        const pill = document.createElement('div');
        pill.className = `member-pill ${isSelected ? 'selected' : ''}`;
        pill.innerHTML = `
            <div class="m-avatar-init">${member.name.substring(0, 1)}</div>
            <div class="m-info" onclick="selectMemberForCompat('${member.id}')">
                <span class="m-name">${member.name}</span>
                <span class="m-sub">${member.mbti} | 일간: ${member.pillars.day.stem}</span>
            </div>
            ${!member.isSystem ? `<button class="m-delete-btn" onclick="deleteMember(event, '${member.id}')"><i data-lucide="trash-2" style="width:14px;height:14px;"></i></button>` : ''}
        `;
        
        grid.appendChild(pill);
    });

    // Re-trigger Lucide Icons inside dynamic list
    lucide.createIcons();
}

function deleteMember(event, id) {
    event.stopPropagation(); // Prevents selection trigger
    STATE.saju.registeredMembers = STATE.saju.registeredMembers.filter(m => m.id !== id);
    STATE.saju.selectedMembers = STATE.saju.selectedMembers.filter(m => m.id !== id);
    saveMembersToLocal();
    renderMembersGrid();
    closeCompat();
}

// Handle member clicking for Compatibility calculation
function selectMemberForCompat(id) {
    const member = STATE.saju.registeredMembers.find(m => m.id === id);
    if (!member) return;

    const isSelected = STATE.saju.selectedMembers.some(m => m.id === id);

    if (isSelected) {
        // Deselect
        STATE.saju.selectedMembers = STATE.saju.selectedMembers.filter(m => m.id !== id);
    } else {
        // Limit selection to 2
        if (STATE.saju.selectedMembers.length >= 2) {
            STATE.saju.selectedMembers.shift(); // Remove first selected
        }
        STATE.saju.selectedMembers.push(member);
    }

    renderMembersGrid();
    
    // Evaluate if 2 selected
    if (STATE.saju.selectedMembers.length === 2) {
        calculateAndDisplayCompatibility();
    } else {
        document.getElementById('compatBox').style.display = 'none';
    }
}

function calculateAndDisplayCompatibility() {
    const box = document.getElementById('compatBox');
    box.style.display = 'block';
    
    const m1 = STATE.saju.selectedMembers[0];
    const m2 = STATE.saju.selectedMembers[1];
    
    const name1 = m1.name.split(' ')[0];
    const name2 = m2.name.split(' ')[0];
    
    const stem1 = m1.pillars.day.stem;
    const stem2 = m2.pillars.day.stem;
    
    const elem1 = ELEMENT_MAP[stem1];
    const elem2 = ELEMENT_MAP[stem2];
    
    // 1. Populate dynamic header cards
    const card1 = document.getElementById('compat-member-1');
    card1.querySelector('.c-name').textContent = m1.name.split(' ')[0];
    card1.querySelector('.c-mbti').textContent = m1.mbti;
    card1.querySelector('.c-element-badge').textContent = `${stem1} (${ELEMENT_NAMES[elem1].split(' ')[0]})`;
    card1.querySelector('.c-element-badge').className = `c-element-badge element-${elem1}`;

    const card2 = document.getElementById('compat-member-2');
    card2.querySelector('.c-name').textContent = m2.name.split(' ')[0];
    card2.querySelector('.c-mbti').textContent = m2.mbti;
    card2.querySelector('.c-element-badge').textContent = `${stem2} (${ELEMENT_NAMES[elem2].split(' ')[0]})`;
    card2.querySelector('.c-element-badge').className = `c-element-badge element-${elem2}`;

    // 2. Compatibility Score & Report algorithm
    let score = 70; // Base score
    
    // Relationship rules (상생)
    // Wood generates Fire, Fire generates Earth, Earth generates Metal, Metal generates Water, Water generates Wood
    const generationPairs = [
        ['wood', 'fire'], ['fire', 'earth'], ['earth', 'metal'], ['metal', 'water'], ['water', 'wood']
    ];
    
    // Relationship rules (상극)
    // Wood controls Earth, Earth controls Water, Water controls Fire, Fire controls Metal, Metal controls Wood
    const controlPairs = [
        ['wood', 'earth'], ['earth', 'water'], ['water', 'fire'], ['fire', 'metal'], ['metal', 'wood']
    ];

    const isGenerating = generationPairs.some(p => (p[0] === elem1 && p[1] === elem2) || (p[0] === elem2 && p[1] === elem1));
    const isControlling = controlPairs.some(p => (p[0] === elem1 && p[1] === elem2) || (p[0] === elem2 && p[1] === elem1));

    let relationshipText = "";
    if (isGenerating) {
        score += 20;
        relationshipText = `<strong>상생(相生) 관계:</strong> 한 사람의 기운이 상대방의 에너지를 적극적으로 지지하고 키워주는 최고의 시너지 관계입니다.`;
    } else if (isControlling) {
        score += 5;
        relationshipText = `<strong>상극(相剋) 관계:</strong> 서로 통제하고 긴장을 주는 관계입니다. 하지만 비즈니스에서는 과도한 낙관을 막아주고 치밀한 상호 보완 브레이크가 되어줄 수 있습니다.`;
    } else if (elem1 === elem2) {
        score += 15;
        relationshipText = `<strong>동질(同質) 관계:</strong> 같은 오행의 성질을 가져 말하지 않아도 서로의 생각과 가치관을 깊게 공감하는 동료 관계입니다.`;
    } else {
        score += 10;
        relationshipText = `<strong>조화(調和) 관계:</strong> 특별한 대립 없이 무난하고 평화롭게 소통할 수 있는 편안한 관계입니다.`;
    }

    // Complementary elemental check
    // If one member lacks what the other has plenty of, add score
    let complementaryText = "";
    let compBonus = 0;
    
    Object.keys(m1.elements).forEach(elem => {
        if (m1.elements[elem] === 0 && m2.elements[elem] >= 2) {
            compBonus += 7;
        }
        if (m2.elements[elem] === 0 && m1.elements[elem] >= 2) {
            compBonus += 7;
        }
    });
    
    score += compBonus;
    if (compBonus > 0) {
        complementaryText = `두 분은 서로에게 아예 없는 오행의 에너지를 꽉 채워주는 <strong>완벽한 음양오행 상호보완 짝꿍</strong>입니다!`;
    } else {
        complementaryText = `각자 균형 잡힌 오행 분포를 갖고 있어, 독립적이면서도 든든한 동반자가 됩니다.`;
    }

    // Limit score
    score = Math.min(score, 99);
    score = Math.max(score, 60);

    document.getElementById('compatScore').textContent = `${score}%`;

    // Dynamic professional marketing business synergy description
    let synergyAdvice = "";
    if (score >= 90) {
        synergyAdvice = `같이 공동 창업을 하거나 주식 동업을 하면 대박을 터뜨릴 <strong>'전설의 듀오'</strong>급 점수입니다! 
        ${name1} 님의 넘치는 직관과 ${name2} 님의 과감한 추진력이 더해져 기획하는 모든 마케팅 캠페인이 대성공(상한가)할 것입니다.`;
    } else if (score >= 80) {
        synergyAdvice = `안정적이고 손발이 척척 맞는 <strong>'전략적 팀플레이어'</strong> 관계입니다. 
        의견 대립이 있어도 이성적인 타협점을 쉽게 찾아내며, 함께 레모네이드 가판대 장사를 한다면 완벽한 역할 분담을 통해 최고의 순이익을 달성해낼 것입니다.`;
    } else {
        synergyAdvice = `서로가 보는 시선이 아주 달라 <strong>'독특한 상호 감시 파트너'</strong>가 될 수 있습니다. 
        한 쪽이 충동적으로 주식을 사려 할 때 다른 쪽이 팩트 데이터로 꼼꼼히 브레이크를 잡아주는 등 안전한 자산 지키기 동맹으로서 큰 이점을 누릴 수 있습니다.`;
    }

    const reportContent = `
        <p style="margin-bottom: 0.8rem;">${name1} 님(${ELEMENT_NAMES[elem1].split(' ')[0]})과 ${name2} 님(${ELEMENT_NAMES[elem2].split(' ')[0]})의 운명 분석 리포트:</p>
        <ul style="list-style:none; padding-left:0; font-size:0.85rem; display:flex; flex-direction:column; gap:0.5rem; color:var(--text-muted);">
            <li>✨ ${relationshipText}</li>
            <li>⚖️ ${complementaryText}</li>
            <li>💼 <strong>보경이의 경영 시너지 조언:</strong> ${synergyAdvice}</li>
        </ul>
    `;
    
    document.getElementById('compatDetails').innerHTML = reportContent;
    
    // Scroll smoothly to results
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function closeCompat() {
    STATE.saju.selectedMembers = [];
    document.getElementById('compatBox').style.display = 'none';
    renderMembersGrid();
}


// --- ECONOMICS/MARKETING SIMULATOR GAME LOGIC ---

const WEATHER_PRESETS = [
    { type: 'sunny', temp: 24, label: '맑음 (24°C)', multiplier: 1.0, icon: 'sun' },
    { type: 'hot', temp: 33, label: '폭염 ☀️ (33°C)', multiplier: 1.6, icon: 'sun' },
    { type: 'cloudy', temp: 19, label: '흐림 ☁️ (19°C)', multiplier: 0.7, icon: 'cloud' },
    { type: 'rainy', temp: 15, label: '폭우 🌧️ (15°C)', multiplier: 0.3, icon: 'cloud-rain' }
];

const STOCK_NEWS_DB = {
    sajutech: [
        { headline: "사주테크, 'AI 타로 매칭 앱' 대박 소식에 주가 상한가 유력!", change: 0.45 },
        { headline: "사주테크 대주주, 지분 대량 매도설 돌며 주주 불만 고조", change: -0.25 },
        { headline: "신비주의 열풍! 동양 철학 기반 테크 기업 '사주테크' 투자 유치 성공", change: 0.20 }
    ],
    lemonsoft: [
        { headline: "레몬소프트, 초소형 스마트 가판대 자동 결제 시스템 론칭!", change: 0.15 },
        { headline: "레몬소프트 서버 오류로 일시 결제 장애 발생, 주가 하락", change: -0.10 },
        { headline: "레몬소프트, 마이크로소프트와 전략적 가판 클라우드 동맹 체결", change: 0.22 }
    ],
    bakery: [
        { headline: "밀가루 국제가격 안정세에 '베이커리홀딩스' 마진 급증 수혜", change: 0.08 },
        { headline: "베이커리홀딩스 신제품 '레몬 크림빵' 초대박 흥행 돌풍!", change: 0.12 },
        { headline: "웰빙 열풍으로 탄수화물 기피 심화, 제빵 업계 타격 우려", change: -0.06 }
    ],
    trendmkt: [
        { headline: "트렌드마케팅, 인플루언서 숏폼 마케팅 플랫폼 론칭 소식에 서지", change: 0.30 },
        { headline: "광고 규제 강화 방안 정부 검토 소식에 마케팅株 전반 약세", change: -0.18 },
        { headline: "트렌드마케팅, 10대 브랜드 선호 조사 1위 달성 쾌거", change: 0.15 }
    ]
};

function startGame() {
    STATE.game.active = true;
    STATE.game.day = 1;
    STATE.game.cash = 10000;
    STATE.game.inventory = { lemon: 0, sugar: 0, ice: 0 };
    STATE.game.recipe = { lemon: 2, sugar: 2, ice: 3 };
    STATE.game.pricePerCup = 500;
    STATE.game.marketingSpend = 100;
    
    // Reset stocks
    STATE.game.stocks = [
        { id: 'sajutech', name: '사주테크 (Mystic)', price: 1200, prevPrice: 1200, owned: 0, volatility: 0.35, trend: 0 },
        { id: 'lemonsoft', name: '레몬소프트 (Tech)', price: 2500, prevPrice: 2500, owned: 0, volatility: 0.15, trend: 0 },
        { id: 'bakery', name: '베이커리홀딩스 (Food)', price: 4000, prevPrice: 4000, owned: 0, volatility: 0.05, trend: 0 },
        { id: 'trendmkt', name: '트렌드마케팅 (Mkt)', price: 800, prevPrice: 800, owned: 0, volatility: 0.25, trend: 0 }
    ];

    document.getElementById('game-start-screen').style.display = 'none';
    document.getElementById('game-play-board').style.display = 'grid';
    document.getElementById('game-over-screen').style.display = 'none';

    setupDay();
}

function setupDay() {
    // 1. Determine Weather
    const randWeather = WEATHER_PRESETS[Math.floor(Math.random() * WEATHER_PRESETS.length)];
    STATE.game.weather = randWeather;

    // 2. Fluctuating ingredient base prices slightly based on weather
    if (randWeather.type === 'hot') {
        STATE.game.ingredientsPrice.ice = 50; // Ice gets expensive!
        STATE.game.ingredientsPrice.lemon = 240;
    } else if (randWeather.type === 'rainy') {
        STATE.game.ingredientsPrice.ice = 15; // Ice is cheap!
        STATE.game.ingredientsPrice.lemon = 180;
    } else {
        STATE.game.ingredientsPrice.ice = 30;
        STATE.game.ingredientsPrice.lemon = 200;
    }

    // 3. Stock news and price fluctuations for the day
    generateStockMarketDay();

    // 4. Update UI labels
    updateGameUI();
}

function generateStockMarketDay() {
    // Select one random stock news event to drive heavy trend
    const stockKeys = ['sajutech', 'lemonsoft', 'bakery', 'trendmkt'];
    const affectedStockId = stockKeys[Math.floor(Math.random() * stockKeys.length)];
    const newsList = STOCK_NEWS_DB[affectedStockId];
    const randNews = newsList[Math.floor(Math.random() * newsList.length)];
    
    STATE.game.newsHeadline = randNews.headline;

    STATE.game.stocks.forEach(stock => {
        stock.prevPrice = stock.price;
        
        let changePct = (Math.random() * 2 - 1) * stock.volatility; // basic random walk
        
        if (stock.id === affectedStockId) {
            // Apply news spike/crash
            changePct = randNews.change + (Math.random() * 0.1 - 0.05);
        }
        
        stock.price = Math.round(stock.price * (1 + changePct));
        // Keep minimum stock price at 100
        if (stock.price < 100) stock.price = 100;
    });
}

function updateGameUI() {
    // Top Bar Stats
    document.getElementById('game-day').textContent = `DAY ${STATE.game.day} / 7`;
    document.getElementById('game-cash').textContent = `${STATE.game.cash.toLocaleString()}원`;
    
    const totalAssets = calculateNetWorth();
    document.getElementById('game-assets').textContent = `${totalAssets.toLocaleString()}원`;

    // Weather Badge
    const wBadge = document.getElementById('game-weather-badge');
    let wIcon = 'sun';
    if (STATE.game.weather.type === 'cloudy') wIcon = 'cloud';
    if (STATE.game.weather.type === 'rainy') wIcon = 'cloud-rain';
    
    wBadge.innerHTML = `<i data-lucide="${wIcon}"></i> ${STATE.game.weather.label}`;
    
    // Ingredients Shop
    document.getElementById('lemon-price').textContent = `개당 ${STATE.game.ingredientsPrice.lemon}원`;
    document.getElementById('sugar-price').textContent = `컵당 ${STATE.game.ingredientsPrice.sugar}원`;
    document.getElementById('ice-price').textContent = `개당 ${STATE.game.ingredientsPrice.ice}원`;

    document.getElementById('lemon-owned').textContent = `보유: ${STATE.game.inventory.lemon}개`;
    document.getElementById('sugar-owned').textContent = `보유: ${STATE.game.inventory.sugar}컵`;
    document.getElementById('ice-owned').textContent = `보유: ${STATE.game.inventory.ice}개`;

    // News
    document.getElementById('news-headline').innerHTML = `📢 <strong>${STATE.game.newsHeadline}</strong>`;

    // Stock Exchange Table
    const stocksTbody = document.getElementById('stocks-list');
    stocksTbody.innerHTML = '';

    STATE.game.stocks.forEach(stock => {
        const change = stock.price - stock.prevPrice;
        const changePct = ((change / stock.prevPrice) * 100).toFixed(1);
        const isUp = change >= 0;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><span class="stock-p-name">${stock.name}</span></td>
            <td><span class="stock-p-price">${stock.price.toLocaleString()}원</span></td>
            <td>
                <span class="${isUp ? 'stock-change-up' : 'stock-change-down'}">
                    ${isUp ? '▲' : '▼'} ${Math.abs(change).toLocaleString()}원 (${changePct}%)
                </span>
            </td>
            <td><strong>${stock.owned}주</strong></td>
            <td>
                <div class="stock-trade-controls">
                    <button class="btn-trade btn-trade-buy" onclick="tradeStock('${stock.id}', 'buy')">매수</button>
                    <button class="btn-trade btn-trade-sell" onclick="tradeStock('${stock.id}', 'sell')">매도</button>
                </div>
            </td>
        `;
        stocksTbody.appendChild(row);
    });

    // Update Sliders labels
    updateStrategyValues();

    // Reinitialize newly injected Lucide icons
    lucide.createIcons();
}

function calculateNetWorth() {
    let stockValue = 0;
    STATE.game.stocks.forEach(s => {
        stockValue += s.owned * s.price;
    });
    return STATE.game.cash + stockValue;
}

function buyIngredient(type) {
    const price = STATE.game.ingredientsPrice[type];
    if (STATE.game.cash < price) {
        alert("잔액이 부족하여 재료를 더 살 수 없습니다!");
        return;
    }
    STATE.game.cash -= price;
    STATE.game.inventory[type]++;
    
    updateGameUI();
}

// Live update labels when moving slider
function updateStrategyValues() {
    const lemon = parseInt(document.getElementById('slider-recipe-lemon').value);
    const sugar = parseInt(document.getElementById('slider-recipe-sugar').value);
    const ice = parseInt(document.getElementById('slider-recipe-ice').value);
    const price = parseInt(document.getElementById('slider-price').value);
    const marketing = parseInt(document.getElementById('slider-marketing').value);

    STATE.game.recipe = { lemon, sugar, ice };
    STATE.game.pricePerCup = price;
    STATE.game.marketingSpend = marketing;

    document.getElementById('recipe-lemon-val').textContent = `${lemon}개`;
    document.getElementById('recipe-sugar-val').textContent = `${sugar}컵`;
    document.getElementById('recipe-ice-val').textContent = `${ice}개`;
    document.getElementById('pricing-val').textContent = `${price}원`;
    document.getElementById('marketing-val').textContent = `${marketing}원`;

    // Calculate production estimate
    // cost = lemonCost*qty + sugarCost*qty + iceCost*qty
    const lemonCost = STATE.game.ingredientsPrice.lemon * lemon;
    const sugarCost = STATE.game.ingredientsPrice.sugar * sugar;
    const iceCost = STATE.game.ingredientsPrice.ice * ice;
    const costPerCup = lemonCost + sugarCost + iceCost;
    
    document.getElementById('cost-per-cup').textContent = `${costPerCup.toLocaleString()}원`;

    // Max production based on current inventory
    let maxLemonProd = lemon > 0 ? Math.floor(STATE.game.inventory.lemon / lemon) : 999;
    let maxSugarProd = sugar > 0 ? Math.floor(STATE.game.inventory.sugar / sugar) : 999;
    let maxIceProd = ice > 0 ? Math.floor(STATE.game.inventory.ice / ice) : 999;
    
    const maxProduction = Math.min(maxLemonProd, maxSugarProd, maxIceProd);
    document.getElementById('max-production').textContent = `${maxProduction}컵`;
}

function tradeStock(stockId, type) {
    const stock = STATE.game.stocks.find(s => s.id === stockId);
    if (!stock) return;

    if (type === 'buy') {
        if (STATE.game.cash < stock.price) {
            alert("현금이 부족하여 주식을 살 수 없습니다!");
            return;
        }
        STATE.game.cash -= stock.price;
        stock.owned++;
    } else {
        if (stock.owned <= 0) {
            alert("보유하고 있는 주식이 없습니다!");
            return;
        }
        STATE.game.cash += stock.price;
        stock.owned--;
    }

    updateGameUI();
}

function endDayAndSimulate() {
    // 1. Calculate how many cups produced
    const lemon = STATE.game.recipe.lemon;
    const sugar = STATE.game.recipe.sugar;
    const ice = STATE.game.recipe.ice;

    let maxLemonProd = lemon > 0 ? Math.floor(STATE.game.inventory.lemon / lemon) : 999;
    let maxSugarProd = sugar > 0 ? Math.floor(STATE.game.inventory.sugar / sugar) : 999;
    let maxIceProd = ice > 0 ? Math.floor(STATE.game.inventory.ice / ice) : 999;

    const cupsProduced = Math.min(maxLemonProd, maxSugarProd, maxIceProd);

    if (cupsProduced === 0 && STATE.game.marketingSpend > 0) {
        alert("원자재 부족으로 단 한 컵의 레모네이드도 제조하지 못해 장사를 개시할 수 없습니다! (원자재를 구매해주세요)");
        return;
    }

    // 2. Consume ingredients from inventory
    STATE.game.inventory.lemon -= cupsProduced * lemon;
    STATE.game.inventory.sugar -= cupsProduced * sugar;
    STATE.game.inventory.ice -= cupsProduced * ice;

    // 3. Deduct marketing cost
    STATE.game.cash -= STATE.game.marketingSpend;

    // 4. Marketing demand simulation algorithms
    // Optimal Recipe matches based on weather
    // Hot day: wants high ice (4-6), medium sugar (2-3), medium lemon (2-3)
    // Rainy day: wants low ice (0-1), high sugar (3-4), low lemon (1-2)
    // Sunny/Cloudy: normal balance
    let recipeMatchScore = 1.0;
    const wType = STATE.game.weather.type;

    if (wType === 'hot') {
        if (ice >= 4) recipeMatchScore += 0.3;
        else recipeMatchScore -= 0.4;
        if (lemon >= 3) recipeMatchScore += 0.1;
    } else if (wType === 'rainy') {
        if (ice <= 1) recipeMatchScore += 0.4;
        else recipeMatchScore -= 0.6;
        if (sugar >= 3) recipeMatchScore += 0.2;
    } else {
        if (ice >= 2 && ice <= 4) recipeMatchScore += 0.2;
    }

    // Price elasticity: base demand decreases as price increases
    // base optimal price around 400-500
    let priceSensitivity = 1.0;
    const price = STATE.game.pricePerCup;
    if (price > 500) {
        priceSensitivity = Math.max(0.1, 1 - (price - 500) / 1000); // severe drops for expensive cups
    } else {
        priceSensitivity = 1.0 + (500 - price) / 1000; // cheap cups attract slightly more customers
    }

    // Marketing booster: spending money on flyers attracts customers
    // 100 spent gives ~20% demand boost. Max boost 1.8x at 1000 spent
    const mktBoost = 1 + Math.min(0.8, STATE.game.marketingSpend / 1200);

    // Weather impact on baseline size
    const weatherMultiplier = STATE.game.weather.multiplier;

    // Baseline potential customer count
    const baselinePotential = 15;
    let potentialCustomers = Math.round(baselinePotential * weatherMultiplier * recipeMatchScore * priceSensitivity * mktBoost);
    
    // Ensure potential customers is at least 1
    if (potentialCustomers < 1) potentialCustomers = 1;

    // Sales actually realized
    const cupsSold = Math.min(cupsProduced, potentialCustomers);
    const revenue = cupsSold * price;
    
    // Net daily trade cash addition
    STATE.game.cash += revenue;

    const lemonCost = STATE.game.ingredientsPrice.lemon * lemon;
    const sugarCost = STATE.game.ingredientsPrice.sugar * sugar;
    const iceCost = STATE.game.ingredientsPrice.ice * ice;
    const costPerCup = lemonCost + sugarCost + iceCost;
    
    const dailyProfit = revenue - (cupsProduced * costPerCup) - STATE.game.marketingSpend;

    // 5. Open daily report modal
    displayDailySummaryModal(cupsProduced, cupsSold, revenue, dailyProfit);
}

function displayDailySummaryModal(produced, sold, revenue, profit) {
    const modal = document.getElementById('game-summary-modal');
    modal.style.display = 'flex';

    document.getElementById('modal-day-title').textContent = `DAY ${STATE.game.day} 결산 보고서`;
    document.getElementById('res-cups-made').textContent = `${produced}컵`;
    document.getElementById('res-cups-sold').textContent = `${sold}컵`;
    document.getElementById('res-sales-rev').textContent = `${revenue.toLocaleString()}원`;
    
    const profitEl = document.getElementById('res-sales-profit');
    profitEl.textContent = `${profit.toLocaleString()}원`;
    profitEl.className = profit >= 0 ? 'stock-change-up' : 'stock-change-down';

    document.getElementById('res-lemon-stock').textContent = `${STATE.game.inventory.lemon}개 (설탕 ${STATE.game.inventory.sugar}컵 / 얼음 ${STATE.game.inventory.ice}개)`;
    document.getElementById('res-cash').textContent = `${STATE.game.cash.toLocaleString()}원`;
    
    let stockValue = 0;
    STATE.game.stocks.forEach(s => { stockValue += s.owned * s.price; });
    document.getElementById('res-stock-val').textContent = `${stockValue.toLocaleString()}원`;

    const netWorth = calculateNetWorth();
    document.getElementById('res-net-worth').textContent = `${netWorth.toLocaleString()}원`;

    // Dynamic mentor feedback from Bo-kyung based on weather performance
    let feedback = "";
    const wType = STATE.game.weather.type;
    
    if (sold === produced && produced > 0) {
        feedback = `🏆 대단합니다! 레모네이드 완판을 기록하셨네요! 소비자의 니즈와 ${STATE.game.weather.label} 날씨 조건에 맞춘 완벽한 마케팅 믹스(4P) 전략의 성공입니다.`;
    } else if (sold < produced * 0.5) {
        feedback = `💡 가격 책정이 다소 비싸거나 날씨와 맞지 않는 찬 음료 배합 설계(레시피 불균형)로 보입니다. 홍보 지출이나 가격을 살짝 낮춰 재도전해보세요!`;
    } else {
        feedback = `👍 나쁘지 않은 영업 성적입니다! 날씨 예보를 상기하고 주식 소문 뉴스를 주의 깊게 관찰해, 시드 머니를 2배로 불려 보세요!`;
    }

    document.getElementById('res-feedback-text').textContent = feedback;
}

function closeSummaryModal() {
    document.getElementById('game-summary-modal').style.display = 'none';

    // Move to next day or trigger game over
    if (STATE.game.day >= 7) {
        endGame();
    } else {
        STATE.game.day++;
        setupDay();
    }
}

function endGame() {
    STATE.game.active = false;
    document.getElementById('game-play-board').style.display = 'none';
    document.getElementById('game-over-screen').style.display = 'block';

    // Liquidate all stocks to check final assets
    let liquidatedStockVal = 0;
    STATE.game.stocks.forEach(s => {
        liquidatedStockVal += s.owned * s.price;
        s.owned = 0; // clears
    });
    
    const finalAssets = STATE.game.cash + liquidatedStockVal;
    STATE.game.cash = finalAssets;

    const roi = Math.round(((finalAssets - 10000) / 10000) * 100);

    document.getElementById('final-assets-val').textContent = `${finalAssets.toLocaleString()}원`;
    document.getElementById('final-roi-val').textContent = `${roi}%`;

    // Tiers calculation
    let tier = "C등급 (경영 꿈나무)";
    let tierDesc = "";
    let tierColor = 'hsl(240, 10%, 75%)';

    if (finalAssets >= 100000) {
        tier = "S등급: 전설의 워렌 버핏 & 필립 코틀러의 후예";
        tierDesc = "와! 10배에 달하는 초대형 순이익 자산 증식을 달성하셨습니다! 경제적 이성과 마케팅적 감성 모두 극대화된 최고 경영자이십니다. 보경이와 함께 경영 동업을 제안합니다! 👑💸";
        tierColor = 'hsl(45, 90%, 60%)';
    } else if (finalAssets >= 35000) {
        tier = "A등급: 트렌드를 읽는 천재 창업 마케터";
        tierDesc = "탁월한 자산 배분과 마케팅 조율력을 과시하셨습니다. 시장 경쟁 속에서 우수한 흑자 전환에 성공하셨네요. 마케팅학과 입학 시 A+ 확정입니다! 🚀";
        tierColor = 'hsl(180, 100%, 60%)';
    } else if (finalAssets >= 15000) {
        tier = "B등급: 준비된 똑똑한 경제 기획자";
        tierDesc = "리스크를 안정적으로 헤지하며 든든한 흑자를 방어해 냈습니다. 꼼꼼한 가계 금융과 레시피 조절 감각이 훌륭하군요. 훌륭한 자산 운용가형 사주입니다. 👍";
        tierColor = 'hsl(270, 80%, 70%)';
    } else {
        tier = "C등급: 열정 넘치는 경영 새내기";
        tierDesc = "초기 자금 대비 아슬아슬한 경영 상태를 맞이했거나 원자재 손실을 보셨군요! 날씨 정보에 맞는 기획과 주식 뉴스의 타이밍 매수법을 다시 연습해 도전하세요! 🌱";
        tierColor = 'hsl(340, 80%, 75%)';
    }

    const tVal = document.getElementById('final-tier-val');
    tVal.textContent = tier;
    tVal.style.color = tierColor;
    document.getElementById('final-tier-desc').textContent = tierDesc;
}

function restartGame() {
    startGame();
}


// --- GUESTBOOK LOGIC ---
function initGuestbook() {
    const localGb = localStorage.getItem('mystic_lounge_guestbook');
    if (localGb) {
        STATE.guestbook = JSON.parse(localGb);
    } else {
        // Pre-populate with a warm supportive seed
        STATE.guestbook = [
            {
                id: 'gb_seed_1',
                name: '진로쌤',
                mbti: 'ENFJ',
                content: '보경아! 사주와 타로라는 신비로운 특기를 마케팅 심리학과 세련되게 엮어낸 기획력이 정말 너무 멋지다. 훌륭한 고등학생 시절의 포트폴리오네! 원하는 경제학과 꼭 가길 쌤이 적극 응원할게! 🏫👍',
                date: '2026-06-01'
            }
        ];
        saveGuestbookToLocal();
    }

    renderGuestbookFeed();
}

function saveGuestbookToLocal() {
    localStorage.setItem('mystic_lounge_guestbook', JSON.stringify(STATE.guestbook));
}

function writeGuestbook(event) {
    event.preventDefault();
    
    const nameInput = document.getElementById('gbName');
    const mbtiInput = document.getElementById('gbMbti');
    const contentInput = document.getElementById('gbContent');
    
    const name = nameInput.value.trim();
    const mbti = mbtiInput.value;
    const content = contentInput.value.trim();
    
    if (!name || !content) return;

    const newPost = {
        id: 'gb_' + Date.now(),
        name: name,
        mbti: mbti,
        content: content,
        date: new Date().toISOString().split('T')[0]
    };

    STATE.guestbook.unshift(newPost); // Adds to front
    saveGuestbookToLocal();
    renderGuestbookFeed();

    // Reset fields
    nameInput.value = '';
    mbtiInput.value = '';
    contentInput.value = '';
}

function renderGuestbookFeed() {
    const feed = document.getElementById('guestbookFeed');
    feed.innerHTML = '';

    STATE.guestbook.forEach(post => {
        const card = document.createElement('div');
        card.className = 'guestbook-card';
        card.innerHTML = `
            <div class="gb-header">
                <div class="gb-user-info">
                    <span class="gb-user-name">${post.name}</span>
                    ${post.mbti ? `<span class="gb-user-mbti">${post.mbti}</span>` : ''}
                </div>
                <span class="gb-date">${post.date}</span>
            </div>
            <p class="gb-content-text">${post.content}</p>
            <button class="gb-delete-btn" onclick="deleteGuestbookPost('${post.id}')"><i data-lucide="x" style="width:14px;height:14px;"></i></button>
        `;
        feed.appendChild(card);
    });

    // Reinitialize dynamic Lucide icons inside feed
    lucide.createIcons();
}

function deleteGuestbookPost(id) {
    if (confirm("방명록 글을 삭제하시겠습니까?")) {
        STATE.guestbook = STATE.guestbook.filter(post => post.id !== id);
        saveGuestbookToLocal();
        renderGuestbookFeed();
    }
}
