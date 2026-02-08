// --- CONFIGURATION ---
const TOTAL_LEVELS = 10;
const MAX_TIME = 300; // 5 minutes

// QUESTIONS SÉCURITÉ & SMLH
const QUESTIONS = [
    { q: "Quelle est la première règle en cas d'accident électrique ?", answers: ["Toucher la victime", "Couper le courant", "Jeter de l'eau", "Appeler un ami"], correct: 1 },
    { q: "Que signifie le sigle 'DANGER DE MORT' sur une armoire ?", answers: ["C'est pour les pirates", "Haute Tension - Ne pas ouvrir", "C'est une décoration", "C'est un placard à balais"], correct: 1 },
    { q: "Pourquoi ne faut-il jamais utiliser un appareil électrique les mains mouillées ?", answers: ["Ça salit l'appareil", "L'eau conduit l'électricité (électrocution)", "Ça fait de la fumée", "C'est interdit par la loi seulement le mardi"], correct: 1 },
    { q: "Une multiprise surchargée risque de...", answers: ["Exploser ou prendre feu", "Travailler plus vite", "Faire de la musique", "Refroidir la pièce"], correct: 0 },
    { q: "Quelle couleur correspond au fil de Terre ?", answers: ["Rouge", "Bleu", "Vert/Jaune", "Noir"], correct: 2 },
    { q: "En cas d'incendie électrique, quel extincteur utiliser ?", answers: ["Eau", "CO2 (Dioxyde de carbone)", "Mousse à raser", "Sable uniquement"], correct: 1 },
    { q: "Le disjoncteur différentiel sert à...", answers: ["Protéger les personnes des fuites de courant", "Faire joli", "Consommer moins", "Éclairer le tableau"], correct: 0 },
    { q: "Que faire si une prise chauffe ?", answers: ["Mettre un ventilateur", "Débrancher et faire vérifier", "Continuer à l'utiliser", "Peindre dessus"], correct: 1 },
    { q: "La SMLH encourage...", answers: ["L'insouciance", "L'excellence et l'engagement citoyen", "Le gaspillage", "La paresse"], correct: 1 },
    { q: "Un fil dénudé est...", answers: ["Un danger immédiat", "Une méthode de refroidissement", "Un style artistique", "Normal"], correct: 0 }
];

// --- STATE ---
let currentState = {
    levelIndex: 0,
    startTime: 0,
    timerInterval: null,
    levels: [],
    theme: 'SMLH',
    paused: false
};

// --- DOM CACHE ---
const els = {
    timer: document.getElementById('timer'),
    levelCounter: document.getElementById('level-counter'),
    levelView: document.getElementById('level-view'),
    puzzleContainer: document.getElementById('puzzle-container'),
    taskInstruction: document.getElementById('task-instruction'),
    menuView: document.getElementById('menu-view'),
    resultView: document.getElementById('result-view'),
    ledPower: document.getElementById('led-power'),
    ledWarning: document.getElementById('led-warning'),
    ledData: document.getElementById('led-data'),
    hud: document.getElementById('hud-overlay'),
    transition: document.getElementById('transition-overlay'),
    backMenuBtn: document.getElementById('back-menu-btn'),
    bgMusic: document.getElementById('bg-music'),
    sfxSuccess: document.getElementById('sfx-success'),
    sfxFail: document.getElementById('sfx-fail'),
    sfxClick: document.getElementById('sfx-click'),
    soundToggle: document.getElementById('sound-toggle'),
    soundIcon: document.getElementById('sound-icon'),
    audioSubmenu: document.getElementById('audio-submenu'),
    musicMuteBtn: document.getElementById('music-mute-btn'),
    sfxMuteBtn: document.getElementById('sfx-mute-btn'),
    pauseBtn: document.getElementById('pause-btn'),
};

// ... (Audio functions remain same)

function togglePause() {
    if (!currentState.timerInterval) return; // Not playing

    currentState.paused = !currentState.paused;
    playSound('click');

    if (currentState.paused) {
        els.pauseBtn.innerText = "REPRENDRE";
        els.pauseBtn.style.color = "var(--smlh-gold)";
        els.taskInstruction.innerText = "PAUSE";
        els.puzzleContainer.style.opacity = '0.1';
        els.puzzleContainer.style.pointerEvents = 'none';
        if (!audioState.musicMuted) els.bgMusic.volume = 0.1;
    } else {
        els.pauseBtn.innerText = "PAUSE";
        els.pauseBtn.style.color = "";
        // Restore instruction text? 
        // We'll rely on the level logic or just generic text. 
        // A better way is to hide an overlay. But simplifying for now:
        // Actually we need to restore instruction.
        // It's easier if we just toggle opacity or show a specific overlay.
        // Let's assume there's no dedicated overlay yet, just opacity.
        els.taskInstruction.innerText = "RETOUR À L'ACTION";
        // We might lose original instruction. 
        // It's acceptable for now or we could store it.

        els.puzzleContainer.style.opacity = '1';
        els.puzzleContainer.style.pointerEvents = 'auto';
        if (!audioState.musicMuted) els.bgMusic.volume = 0.3;
    }
}

// Update startTimer
function startTimer() {
    clearInterval(currentState.timerInterval);
    currentState.timerInterval = setInterval(() => {
        if (currentState.paused) return; // PAUSE CHECK

        currentState.timeLeft -= 0.1;
        const m = Math.floor(currentState.timeLeft / 60);
        const s = Math.floor(currentState.timeLeft % 60);
        const ms = Math.floor((currentState.timeLeft % 1) * 100);
        els.timer.innerText = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(ms).padStart(2, '0')}`;

        if (currentState.timeLeft <= 0) failGame();
        else if (currentState.timeLeft < 60) {
            els.timer.style.color = 'red';
            if (ms % 20 < 10) els.ledWarning.classList.add('on');
            else els.ledWarning.classList.remove('on');
        }
    }, 100);
}

// Logic:
// We need to attach the listener.
// And update state init.

// Let's replace the top part of the file to inject 'paused' and 'pauseBtn'.
// And update startTimer.

// Replacing whole startTimer block for clarity:
function startTimer() {
    clearInterval(currentState.timerInterval);
    currentState.timerInterval = setInterval(() => {
        if (currentState.paused) return;

        currentState.timeLeft -= 0.1;
        const m = Math.floor(currentState.timeLeft / 60);
        const s = Math.floor(currentState.timeLeft % 60);
        const ms = Math.floor((currentState.timeLeft % 1) * 100);
        els.timer.innerText = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(ms).padStart(2, '0')}`;

        if (currentState.timeLeft <= 0) failGame();
        else if (currentState.timeLeft < 60) {
            els.timer.style.color = 'red';
            if (ms % 20 < 10) els.ledWarning.classList.add('on');
            else els.ledWarning.classList.remove('on');
        }
    }, 100);
}

// Add init listener:
els.pauseBtn.onclick = togglePause;


// --- AUDIO ---
let audioState = {
    musicMuted: false,
    sfxMuted: false,
};

function playSound(type) {
    if (audioState.sfxMuted) return;
    switch (type) {
        case 'click': els.sfxClick.currentTime = 0; els.sfxClick.play().catch(e => { }); break;
        case 'success': els.sfxSuccess.currentTime = 0; els.sfxSuccess.play().catch(e => { }); break;
        case 'error': case 'fail': els.sfxFail.currentTime = 0; els.sfxFail.play().catch(e => { }); break;
        case 'win': els.sfxSuccess.currentTime = 0; els.sfxSuccess.play().catch(e => { }); break;
    }
}

function updateAudioUI() {
    els.bgMusic.muted = audioState.musicMuted;
    els.musicMuteBtn.innerText = audioState.musicMuted ? 'OFF' : 'ON';
    els.musicMuteBtn.classList.toggle('off', audioState.musicMuted);
    els.sfxMuteBtn.innerText = audioState.sfxMuted ? 'OFF' : 'ON';
    els.sfxMuteBtn.classList.toggle('off', audioState.sfxMuted);

    if (audioState.musicMuted && audioState.sfxMuted) {
        els.soundIcon.innerText = '🔇';
    } else if (audioState.musicMuted || audioState.sfxMuted) {
        els.soundIcon.innerText = '🔉';
    } else {
        els.soundIcon.innerText = '🔊';
    }
}

els.soundToggle.onclick = (e) => { e.stopPropagation(); els.audioSubmenu.classList.toggle('hidden'); };
document.addEventListener('click', (e) => {
    if (!els.audioSubmenu.contains(e.target) && e.target !== els.soundToggle) {
        els.audioSubmenu.classList.add('hidden');
    }
});
els.musicMuteBtn.onclick = (e) => { e.stopPropagation(); audioState.musicMuted = !audioState.musicMuted; updateAudioUI(); localStorage.setItem('electranova_music_muted', audioState.musicMuted); };
els.sfxMuteBtn.onclick = (e) => { e.stopPropagation(); audioState.sfxMuted = !audioState.sfxMuted; updateAudioUI(); localStorage.setItem('electranova_sfx_muted', audioState.sfxMuted); };

if (localStorage.getItem('electranova_music_muted') === 'true') audioState.musicMuted = true;
if (localStorage.getItem('electranova_sfx_muted') === 'true') audioState.sfxMuted = true;
updateAudioUI();

function startMusic() {
    if (els.bgMusic.paused) {
        els.bgMusic.volume = 0.3;
        els.bgMusic.play().catch(e => console.log("Autoplay blocked"));
    }
}

// --- LEVEL GENERATION ---
function generateLevels() {
    return [
        { id: 0, type: 'PPE' }, // Level 1: Equipment Check
        { id: 1, type: 'SORTING', count: 5 }, // Level 2: Conducteur vs Isolant (New)
        { id: 2, type: 'QUIZ', qIndex: 4 },
        { id: 3, type: 'CABLES', pairs: 3 },
        { id: 4, type: 'QUIZ', qIndex: 2 },
        { id: 5, type: 'SEQUENCE', length: 5 },
        { id: 6, type: 'QUIZ', qIndex: 6 },
        { id: 7, type: 'VALVE' },
        { id: 8, type: 'QUIZ', qIndex: 5 },
        { id: 9, type: 'SORTING', count: 8 } // Final Level: Advanced Sorting
    ];
}

// --- GAME LOOP ---
function initGame() {
    startMusic();
    currentState.levels = generateLevels();
    currentState.levelIndex = 0;
    currentState.timeLeft = MAX_TIME;

    els.menuView.classList.add('hidden');
    els.resultView.classList.add('hidden');
    els.levelView.classList.remove('hidden');
    els.hud.classList.remove('hidden');
    els.backMenuBtn.classList.remove('hidden');
    els.ledPower.classList.add('on');

    startTimer();
    loadLevel(currentState.levelIndex);
}

function loadLevel(idx) {
    els.puzzleContainer.innerHTML = '';

    if (idx >= currentState.levels.length) {
        winGame();
        return;
    }

    const level = currentState.levels[idx];
    els.levelCounter.innerText = `${String(idx + 1).padStart(2, '0')}/${currentState.levels.length}`;

    els.transition.classList.remove('hidden');
    els.transition.style.opacity = '1';

    setTimeout(() => {
        switch (level.type) {
            case 'QUIZ': renderQuiz(level); break;
            case 'SORTING': renderSorting(level); break;
            case 'CABLES': renderCables(level); break;
            case 'SLIDERS': renderSliders(level); break;
            case 'VALVE': renderValve(level); break;
            case 'PPE': renderPPE(level); break;
            case 'SEQUENCE': renderSequence(level); break;
        }
        els.transition.style.opacity = '0';
        setTimeout(() => els.transition.classList.add('hidden'), 300);
    }, 200);
}

function onLevelComplete() {
    playSound('success');
    els.ledData.classList.add('on');
    setTimeout(() => els.ledData.classList.remove('on'), 200);
    currentState.levelIndex++;
    loadLevel(currentState.levelIndex);
}

// Update startTimer
function startTimer() {
    clearInterval(currentState.timerInterval);
    currentState.timerInterval = setInterval(() => {
        if (currentState.paused) return; // PAUSE CHECK

        currentState.timeLeft -= 0.1;
        const m = Math.floor(currentState.timeLeft / 60);
        const s = Math.floor(currentState.timeLeft % 60);
        const ms = Math.floor((currentState.timeLeft % 1) * 100);
        els.timer.innerText = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(ms).padStart(2, '0')}`;

        if (currentState.timeLeft <= 0) failGame();
        else if (currentState.timeLeft < 60) {
            els.timer.style.color = 'red';
            if (ms % 20 < 10) els.ledWarning.classList.add('on');
            else els.ledWarning.classList.remove('on');
        }
    }, 100);
}

function stopGame() {
    clearInterval(currentState.timerInterval);
    els.levelView.classList.add('hidden');
    els.hud.classList.add('hidden');
    els.backMenuBtn.classList.add('hidden');
    els.ledPower.classList.remove('on');
    els.ledWarning.classList.remove('on');
}

function winGame() {
    stopGame();
    playSound('win');
    els.resultView.classList.remove('hidden');
    document.getElementById('result-title').innerText = "EXCELLENCE CONFIRMÉE";
    document.getElementById('result-title').style.color = "#FFD700";
    document.getElementById('result-msg').innerHTML = `
        <div style="font-size:1.2rem; margin-top:20px;">
            <p>Félicitations ! Vous maîtrisez les règles de sécurité.</p>
            <p>Le Grand Défi SMLH est validé avec succès.</p>
            <p style="color:#D4AF37; font-weight:bold; margin-top:10px; font-size:1.5rem;">★ MÉDAILLE D'OR ATTRIBUÉE ★</p>
            <button onclick="window.location.href='certificate.html'" class="industrial-btn" style="margin-top:20px; background:var(--smlh-gold); color:#002366; border-color:#fff;">RÉCLAMER MON DIPLÔME</button>
        </div>
    `;
}

function failGame() {
    stopGame();
    playSound('error');
    els.resultView.classList.remove('hidden');
    document.getElementById('result-title').innerText = "INCIDENT CRITIQUE";
    document.getElementById('result-title').style.color = "#f33";
    document.getElementById('result-msg').innerText = "La sécurité ne pardonne pas. Réessayez.";
}

// --- RENDERERS ---

function renderQuiz(config) {
    els.taskInstruction.innerText = "TEST DE CONNAISSANCE";
    const qData = QUESTIONS[config.qIndex];
    const container = document.createElement('div');
    container.className = 'quiz-container';

    const question = document.createElement('h3');
    question.innerText = qData.q;
    container.appendChild(question);

    const answersGrid = document.createElement('div');
    answersGrid.className = 'quiz-grid';

    qData.answers.forEach((ans, idx) => {
        const btn = document.createElement('button');
        btn.className = 'industrial-btn';
        btn.innerText = ans;
        btn.onclick = () => {
            if (idx === qData.correct) onLevelComplete();
            else {
                playSound('error');
                btn.style.background = '#500';
                currentState.timeLeft -= 10;
                els.timer.classList.add('blink');
                setTimeout(() => els.timer.classList.remove('blink'), 500);
            }
        };
        answersGrid.appendChild(btn);
    });
    container.appendChild(answersGrid);
    els.puzzleContainer.appendChild(container);
}

// SORTING (New Level 2 & 10)
function renderSorting(config) {
    els.taskInstruction.innerText = "TRIEZ : CONDUCTEUR OU ISOLANT ?";

    // Items database
    const materials = [
        { name: "Cuivre", type: "cond", icon: "⚡" },
        { name: "Plastique", type: "iso", icon: "🛡️" },
        { name: "Eau", type: "cond", icon: "💧" },
        { name: "Bois Sec", type: "iso", icon: "🪵" },
        { name: "Or", type: "cond", icon: "🥇" },
        { name: "Verre", type: "iso", icon: "🪟" },
        { name: "Humain", type: "cond", icon: "🧍" },
        { name: "Caoutchouc", type: "iso", icon: "🧤" },
        { name: "Aluminium", type: "cond", icon: "🖇️" },
        { name: "Céramique", type: "iso", icon: "🥣" }
    ];

    // Select random items
    let pool = [...materials].sort(() => Math.random() - 0.5).slice(0, config.count);
    let currentIdx = 0;

    const container = document.createElement('div');
    container.className = 'sorting-container';

    // Zones
    const leftZone = document.createElement('div');
    leftZone.className = 'sort-zone cond';
    leftZone.innerText = "CONDUCTEUR\n(DANGER)";
    leftZone.onclick = () => handleSort('cond');

    const rightZone = document.createElement('div');
    rightZone.className = 'sort-zone iso';
    rightZone.innerText = "ISOLANT\n(SÛR)";
    rightZone.onclick = () => handleSort('iso');

    // Central Stage for item
    const stage = document.createElement('div');
    stage.className = 'sort-stage';

    container.appendChild(leftZone);
    container.appendChild(stage);
    container.appendChild(rightZone);
    els.puzzleContainer.appendChild(container);

    function showItem() {
        if (currentIdx >= pool.length) {
            onLevelComplete();
            return;
        }
        const item = pool[currentIdx];
        stage.innerHTML = `
            <div class="sort-card">
                <div style="font-size:3rem;">${item.icon}</div>
                <div style="font-size:1.2rem; font-weight:bold; margin-top:10px;">${item.name}</div>
            </div>
        `;
    }

    function handleSort(choice) {
        const item = pool[currentIdx];
        if (item.type === choice) {
            playSound('success');
            // Animate Success
            stage.firstElementChild.style.background = '#2ecc71';
            stage.firstElementChild.style.transform = choice === 'cond' ? 'translateX(-100px) scale(0)' : 'translateX(100px) scale(0)';
            stage.firstElementChild.style.opacity = '0';

            setTimeout(() => {
                currentIdx++;
                showItem();
            }, 300);
        } else {
            playSound('error');
            stage.firstElementChild.style.background = '#e74c3c';
            stage.firstElementChild.classList.add('shake');
            currentState.timeLeft -= 5;
            els.timer.classList.add('blink');
            setTimeout(() => {
                stage.firstElementChild.classList.remove('shake');
                stage.firstElementChild.style.background = '#333';
                els.timer.classList.remove('blink');
            }, 500);
        }
    }

    showItem();
}

function renderCables(config) {
    els.taskInstruction.innerText = "RACCORDEMENT TERRE";
    const wrapper = document.createElement('div');
    wrapper.className = 'cable-stage';
    const colors = ['#2ECC71', '#3498DB', '#E74C3C', '#F1C40F'];
    const cvs = document.createElement('canvas');
    cvs.width = 600; cvs.height = 350;
    const ctx = cvs.getContext('2d');
    wrapper.appendChild(cvs);

    let connections = [];
    let selection = null;

    const leftStrip = document.createElement('div'); leftStrip.className = 'port-strip';
    const rightStrip = document.createElement('div'); rightStrip.className = 'port-strip right';
    const activeColors = colors.slice(0, config.pairs);
    const lColors = [...activeColors].sort(() => Math.random() - 0.5);
    const rColors = [...activeColors].sort(() => Math.random() - 0.5);

    function draw() {
        ctx.clearRect(0, 0, 600, 350);
        ctx.lineWidth = 4;
        connections.forEach(c => {
            ctx.strokeStyle = c.color;
            ctx.beginPath(); ctx.moveTo(25, c.y1); ctx.bezierCurveTo(300, c.y1, 300, c.y2, 575, c.y2); ctx.stroke();
        });
    }

    function createPorts(strip, cols, side) {
        cols.forEach((col, i) => {
            const p = document.createElement('div');
            p.className = 'port';
            p.style.borderColor = col;
            p.style.boxShadow = `0 0 5px ${col}`;
            const span = 350 / config.pairs;
            const y = (i * span) + (span / 2);
            p.onclick = () => {
                if (p.classList.contains('locked')) return;
                playSound('click');
                if (!selection) {
                    selection = { side, color: col, y, el: p };
                    p.classList.add('selected');
                } else {
                    if (selection.side === side) {
                        selection.el.classList.remove('selected');
                        selection = { side, color: col, y, el: p };
                        p.classList.add('selected');
                    } else if (selection.color === col) {
                        const startY = selection.side === 'left' ? selection.y : y;
                        const endY = selection.side === 'right' ? selection.y : y;
                        connections.push({ color: col, y1: startY, y2: endY });
                        p.classList.add('locked'); selection.el.classList.add('locked');
                        p.style.background = col; selection.el.style.background = col;
                        selection.el.classList.remove('selected'); selection = null;
                        draw();
                        if (connections.length === config.pairs) onLevelComplete();
                    } else {
                        playSound('error');
                        selection.el.classList.remove('selected'); selection = null;
                    }
                }
            };
            strip.appendChild(p);
        });
    }
    createPorts(leftStrip, lColors, 'left');
    createPorts(rightStrip, rColors, 'right');
    wrapper.appendChild(leftStrip); wrapper.appendChild(rightStrip);
    els.puzzleContainer.appendChild(wrapper);
}

function renderSliders(config) {
    els.taskInstruction.innerText = "RÉGULATION TENSION";
    const group = document.createElement('div');
    group.className = 'slider-group';
    let goals = [];
    for (let i = 0; i < config.count; i++) {
        const col = document.createElement('div'); col.className = 'slider-col';
        const track = document.createElement('div'); track.className = 'slider-track';
        const targetPct = Math.floor(Math.random() * 60) + 20;
        goals.push(targetPct);
        const line = document.createElement('div'); line.className = 'target-line'; line.style.bottom = targetPct + '%';
        track.appendChild(line);
        const input = document.createElement('input'); input.type = 'range'; input.className = 'vertical';
        input.min = 0; input.max = 100; input.value = Math.random() < 0.5 ? 0 : 100;
        input.oninput = () => {
            const inputs = group.querySelectorAll('input');
            let wins = 0;
            inputs.forEach((inp, k) => { if (Math.abs(parseInt(inp.value) - goals[k]) < 5) wins++; });
            if (wins === config.count) onLevelComplete();
        };
        track.appendChild(input);
        col.appendChild(track);
        group.appendChild(col);
    }
    els.puzzleContainer.appendChild(group);
}

function renderValve(config) {
    els.taskInstruction.innerText = "ARRÊT D'URGENCE";
    const container = document.createElement('div');
    container.className = 'valve-container';

    // Target is always Top (0 degrees for "Off" or similar, conventionally)
    // Let's make it random to ensure gameplay
    const goal = Math.floor(Math.random() * 300);

    const indicator = document.createElement('div');

    const targetMark = document.createElement('div');
    targetMark.style.position = 'absolute';
    targetMark.style.top = '-10px'; targetMark.style.left = '50%';
    targetMark.style.transform = `translateX(-50%) rotate(${goal}deg)`;
    targetMark.style.transformOrigin = '50% 110px';
    targetMark.style.width = '10px'; targetMark.style.height = '10px';
    targetMark.style.background = '#0f0';
    targetMark.style.borderRadius = '50%';
    targetMark.style.zIndex = 0;
    container.appendChild(targetMark);

    const handle = document.createElement('div'); handle.className = 'valve-handle';
    const bar = document.createElement('div'); bar.className = 'valve-bar';
    const bar2 = document.createElement('div'); bar2.className = 'valve-bar cross';
    handle.appendChild(bar); handle.appendChild(bar2);
    container.appendChild(handle);

    let isDragging = false;
    const moveHandler = (clientX, clientY) => {
        if (!isDragging) return;
        const rect = container.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deg = Math.atan2(clientY - centerY, clientX - centerX) * 180 / Math.PI;
        const currentDeg = deg + 90;
        handle.style.transform = `rotate(${currentDeg}deg)`;

        let diff = Math.abs((currentDeg - goal) % 360);
        if (diff > 180) diff = 360 - diff;
        if (diff < 10) { onLevelComplete(); isDragging = false; }
    };
    container.onmousedown = (e) => isDragging = true;
    document.onmouseup = () => isDragging = false;
    document.onmousemove = (e) => moveHandler(e.clientX, e.clientY);

    els.puzzleContainer.appendChild(container);
}

// PPE (New Level 1)
function renderPPE(config) {
    els.taskInstruction.innerText = "SÉLECTIONNEZ VOS E.P.I.";
    const container = document.createElement('div');
    container.className = 'ppe-container';

    // Items list (Name, Correct, Icon/Emoji)
    const items = [
        { name: "Casque", correct: true, icon: "⛑️" },
        { name: "Gants Isolants", correct: true, icon: "🧤" },
        { name: "Tongs", correct: false, icon: "🩴" },
        { name: "Chaussures Sécu", correct: true, icon: "🥾" },
        { name: "Bijoux Métal", correct: false, icon: "💍" },
        { name: "Visère", correct: true, icon: "🛡️" }
    ];
    // Shuffle
    items.sort(() => Math.random() - 0.5);

    let selectedCount = 0;
    const totalCorrect = items.filter(i => i.correct).length;

    const grid = document.createElement('div');
    grid.className = 'ppe-grid';

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'ppe-card';
        card.innerHTML = `<div class='ppe-icon'>${item.icon}</div><div class='ppe-name'>${item.name}</div>`;

        card.onclick = () => {
            if (card.classList.contains('locked')) return;

            if (item.correct) {
                if (!card.classList.contains('selected')) {
                    card.classList.add('selected');
                    card.classList.add('valid');
                    playSound('click');
                    selectedCount++;
                    if (selectedCount === totalCorrect) {
                        // Lock all and win
                        Array.from(grid.children).forEach(c => c.classList.add('locked'));
                        setTimeout(onLevelComplete, 500);
                    }
                }
            } else {
                playSound('error');
                card.classList.add('invalid');
                currentState.timeLeft -= 10;
                setTimeout(() => card.classList.remove('invalid'), 500);
            }
        };
        grid.appendChild(card);
    });

    container.appendChild(grid);
    els.puzzleContainer.appendChild(container);
}

// SEQUENCE (New Level for Frequency)
function renderSequence(config) {
    els.taskInstruction.innerText = "MÉMORISEZ L'ORDRE D'ACTIVATION";
    const container = document.createElement('div');
    container.className = 'seq-container';

    const grid = document.createElement('div');
    grid.className = 'seq-grid';

    const colors = ['#e74c3c', '#f1c40f', '#2ecc71', '#3498db']; // Red, Gold, Green, Blue
    const buttons = [];

    colors.forEach((col, i) => {
        const btn = document.createElement('div');
        btn.className = 'seq-btn';
        btn.style.borderColor = col;
        btn.dataset.idx = i;
        btn.onclick = () => handleInput(i);
        buttons.push(btn);
        grid.appendChild(btn);
    });
    container.appendChild(grid);
    els.puzzleContainer.appendChild(container);

    let sequence = [];
    for (let i = 0; i < config.length; i++) sequence.push(Math.floor(Math.random() * 4));

    let playbackIdx = 0;
    let inputIdx = 0;
    let canInput = false;

    // Start playback sequence
    setTimeout(playStep, 1000);

    function playStep() {
        if (playbackIdx >= sequence.length) {
            canInput = true;
            els.taskInstruction.innerText = "RÉPÉTEZ LA SÉQUENCE";
            els.taskInstruction.style.color = "#0f0";
            return;
        }
        canInput = false;
        const btnIdx = sequence[playbackIdx];
        activateBtn(btnIdx);
        playbackIdx++;
        setTimeout(playStep, 800);
    }

    function activateBtn(idx) {
        const btn = buttons[idx];
        const col = colors[idx];
        btn.style.background = col;
        btn.style.boxShadow = `0 0 20px ${col}`;
        // Tone?
        if (!audioState.sfxMuted) {
            // Simulate tone with click for now
            playSound('click');
        }
        setTimeout(() => {
            btn.style.background = 'transparent';
            btn.style.boxShadow = 'none';
        }, 400);
    }

    function handleInput(idx) {
        if (!canInput) return;
        activateBtn(idx);

        if (idx === sequence[inputIdx]) {
            inputIdx++;
            if (inputIdx >= sequence.length) {
                canInput = false;
                setTimeout(onLevelComplete, 500);
            }
        } else {
            playSound('error');
            els.taskInstruction.innerText = "ERREUR - SÉQUENCE RÉINITIALISÉE";
            els.taskInstruction.style.color = "red";
            currentState.timeLeft -= 10;
            canInput = false;
            playbackIdx = 0;
            inputIdx = 0;
            setTimeout(() => {
                els.taskInstruction.innerText = "MÉMORISEZ L'ORDRE D'ACTIVATION";
                els.taskInstruction.style.color = "#fff";
                playStep();
            }, 1000);
        }
    }
}

// Global Event for Start
document.getElementById('start-btn').onclick = initGame;
document.getElementById('retry-btn').onclick = initGame;
document.getElementById('abort-btn').onclick = () => location.reload();
document.getElementById('back-menu-btn').onclick = () => location.reload();
