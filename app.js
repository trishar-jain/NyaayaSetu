function getApiUrl(endpoint) {
    if (window.location.protocol === 'file:') {
        return 'http://localhost:8000' + endpoint;
    }
    return endpoint;
}

// Theme Toggle
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    
    // Update iconic
    const btn = document.getElementById('theme-btn');
    if(newTheme === 'dark'){
        btn.innerHTML = '<i class="ri-sun-fill"></i>';
    } else {
        btn.innerHTML = '<i class="ri-moon-fill"></i>';
    }
}

let userRole = null;

// SPA Router Logic
window.navigateTo = function(screenId) {
    if (!userRole && screenId !== 'login') {
        screenId = 'login'; // Force login if not authenticated
    }

    const screens = ['login', 'library', 'game', 'storymode'];
    screens.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            if (id === screenId) {
                el.classList.add('active');
            } else {
                el.classList.remove('active');
            }
        }
    });

    if (screenId === 'game') {
        // Dispatch event for game.js to resize the canvas upon visibility
        window.dispatchEvent(new Event('gameScreenActivated'));
        const hud = document.getElementById('game-nav-hud');
        if (hud) hud.style.display = 'flex';
    } else {
        const hud = document.getElementById('game-nav-hud');
        if (hud) hud.style.display = 'none';
    }
    
    const nav = document.getElementById('main-nav');

    // Update nav visibility
    if(userRole) {
        if(nav) nav.style.display = 'flex';
        // When authenticated, make sure all nav buttons are displayed
        document.getElementById('nav-lib').style.display = 'inline-block';
        document.getElementById('nav-story').style.display = 'inline-block';
        document.getElementById('nav-game').style.display = 'inline-block';
        
        // Show greeting block
        document.getElementById('game-nav-hud').style.display = 'flex';

        // Teacher Exclusive
        if(userRole === 'Staff') {
            document.getElementById('nav-dashboard').style.display = 'inline-block';
        } else {
            document.getElementById('nav-dashboard').style.display = 'none';
        }
    } else {
        if(nav) nav.style.display = 'none'; // Hide navbar entirely if not authenticated
    }
};

window.showLoginStep2 = function(role) {
    pendingRole = role;
    document.getElementById('login-step-1').style.display = 'none';
    document.getElementById('login-step-2').style.display = 'block';
    
    // Toggle field visibility depending on role
    if (role === 'Student') {
        document.getElementById('login-student-fields').style.display = 'flex';
        document.getElementById('login-teacher-group').style.display = 'none';
    } else {
        document.getElementById('login-student-fields').style.display = 'none';
        document.getElementById('login-teacher-group').style.display = 'block';
    }

    const title = document.getElementById('step2-title');
    if (title) {
        title.innerHTML = role === 'Student' ? '🎓 Student Details' : '📝 Educator Details';
    }
};

window.cancelLogin = function() {
    pendingRole = null;
    document.getElementById('login-step-2').style.display = 'none';
    document.getElementById('login-step-1').style.display = 'block';
    document.getElementById('pin-error').style.display = 'none';
    document.getElementById('login-name').style.borderColor = '';
    document.getElementById('login-class').style.borderColor = '';
    document.getElementById('login-section').style.borderColor = '';
    document.getElementById('login-teacher-username').style.borderColor = '';
    document.getElementById('login-teacher-password').style.borderColor = '';
};

// Global Student Progress Sync function
window.syncStudentProgress = async function(studentData) {
    const badge = document.getElementById('sync-status-badge');
    try {
        const response = await fetch(getApiUrl('/api/save-progress'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(studentData)
        });
        const result = await response.json();
        if (result.success) {
            if (badge) {
                badge.innerHTML = '<i class="ri-checkbox-circle-fill"></i> Server Synced';
                badge.style.color = 'var(--color-green)';
            }
            return true;
        } else {
            throw new Error(result.error);
        }
    } catch (e) {
        console.warn("Failed to sync progress with server:", e);
        if (badge) {
            badge.innerHTML = '<i class="ri-wifi-off-line"></i> Offline (Local)';
            badge.style.color = 'var(--color-yellow)';
        }
        return false;
    }
};

window.loginUser = async function() {
    let name = "";
    let dbEntry = { name: "", score: 0, class: '-', section: '-', role: pendingRole };

    // Reset input borders
    document.getElementById('login-name').style.borderColor = '';
    document.getElementById('login-teacher-username').style.borderColor = '';
    document.getElementById('login-teacher-password').style.borderColor = '';
    document.getElementById('pin-error').style.display = 'none';

    if (pendingRole === 'Staff') {
        const usernameInput = document.getElementById('login-teacher-username');
        const passwordInput = document.getElementById('login-teacher-password');
        const u = usernameInput.value.trim();
        const p = passwordInput.value;

        if (!u) {
            usernameInput.style.borderColor = 'var(--color-pink)';
            return;
        }
        if (!p) {
            passwordInput.style.borderColor = 'var(--color-pink)';
            return;
        }

        // Validate via API
        let success = false;
        try {
            const response = await fetch(getApiUrl('/api/teacher-login'), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: u, password: p })
            });
            const result = await response.json();
            success = result.success;
        } catch (e) {
            console.warn("Auth server offline, falling back to local verification:", e);
            // Local fallback matching credentials
            success = (u === "educator_setu_admin" && p === "NyaaySetu_Secure_2026_Educator");
        }

        if (!success) {
            passwordInput.style.borderColor = 'var(--color-pink)';
            document.getElementById('pin-error').style.display = 'block';
            return;
        }

        name = u;
        dbEntry.name = u;
    } else {
        const nameInput = document.getElementById('login-name');
        name = nameInput.value.trim();
        if (!name) {
            nameInput.style.borderColor = 'var(--color-pink)';
            return; 
        }
        dbEntry.name = name;
        dbEntry.class = document.getElementById('login-class').value || '-';
        dbEntry.section = document.getElementById('login-section').value || '-';
    }
    
    userRole = pendingRole;
    window.currentUser = dbEntry;

    // Greeting Message
    let greetingTxt = "";
    if (userRole === 'Staff') {
        greetingTxt = `Hello Teacher ${name} 👋`;
    } else {
        greetingTxt = `Hello ${name}, Class ${dbEntry.class} Sec ${dbEntry.section} 🚀`;
    }
    document.getElementById('nav-greeting').textContent = greetingTxt;
    
    // Save student profile to localStorage if they don't exist
    if (userRole === 'Student') {
        let students = [];
        try {
            students = JSON.parse(localStorage.getItem('nyaaysetu_students') || '[]');
            if (!Array.isArray(students)) students = [];
        } catch (err) {
            students = [];
        }
        let exists = students.find(s => s.name === name);
        if (!exists) {
            students.push(dbEntry);
            localStorage.setItem('nyaaysetu_students', JSON.stringify(students));
        } else {
            window.currentUser.score = exists.score;
        }
        
        // Sync to database
        await window.syncStudentProgress(window.currentUser);
    }
    
    if (userRole === 'Staff') {
        navigateTo('dashboard');
        refreshDashboard();
    } else {
        navigateTo('game');
    }
    
    document.getElementById('login-name').value = '';
    document.getElementById('login-class').value = '5';
    document.getElementById('login-section').value = 'A';
    document.getElementById('login-teacher-username').value = '';
    document.getElementById('login-teacher-password').value = '';
    cancelLogin(); 
};

window.logout = function() {
    userRole = null;
    window.currentUser = null;
    if(document.getElementById('main-nav')) {
        document.getElementById('main-nav').style.display = 'none';
    }
    navigateTo('login');
};

// Teacher Dashboard Logic
window.refreshDashboard = async function() {
    let tbody = document.getElementById('dashboard-table-body');
    if (!tbody) return;
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 2rem;">Loading data from server...</td></tr>';
    
    let students = [];
    let synced = false;
    try {
        const response = await fetch(getApiUrl('/api/get-students'));
        students = await response.json();
        synced = true;
        // Update local storage backup with server data
        localStorage.setItem('nyaaysetu_students', JSON.stringify(students));
    } catch (e) {
        console.warn("Failed to fetch students from server, falling back to local cache:", e);
        try {
            students = JSON.parse(localStorage.getItem('nyaaysetu_students') || '[]');
            if (!Array.isArray(students)) students = [];
        } catch (err) {
            students = [];
        }
    }
    
    tbody.innerHTML = '';
    if(students.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding: 2rem;">No students have played yet. ${synced ? '' : '(Server offline)'}</td></tr>`;
        return;
    }
    
    students.forEach(s => {
        let tr = document.createElement('tr');
        tr.style.borderBottom = '2px solid rgba(0,0,0,0.1)';
        tr.innerHTML = `
            <td style="padding: 1rem;">${s.name}</td>
            <td style="padding: 1rem;">${s.class || '-'}</td>
            <td style="padding: 1rem;">${s.section || '-'}</td>
            <td style="padding: 1rem; font-weight: bold; color: var(--color-green);">${s.score || 0}</td>
            <td style="padding: 1rem;">${(s.score || 0) >= 5 ? '🌟 Champion' : '📚 Learning'}</td>
        `;
        tbody.appendChild(tr);
    });
};

// Render Rights Cards
function renderRights() {
    const grid = document.getElementById('rights-grid');
    grid.innerHTML = '';

    window.activeRightsData.forEach((right, index) => {
        const cardHtml = `
            <div class="right-card" onclick="if(!event.target.closest('button')) this.classList.toggle('flipped')">
                <div class="card-inner">
                    <div class="card-front">
                        <div class="card-cover" style="background-image: url('../assets/${right.id === 1 ? "education" : right.id === 2 ? "safety" : right.id === 3 ? "childline" : "freedom"}_cover.png')"></div>
                        <div class="card-content-area">
                            <div class="card-icon" style="background-color: ${right.color}; box-shadow: 0 10px 20px ${right.color}66;">
                                <i class="${right.icon}"></i>
                            </div>
                            <h3>${right.title}</h3>
                            <p>${right.shortDesc}</p>
                            <p class="text-muted mt-3" style="font-size: 0.9rem;"><i class="ri-refresh-line"></i> Click to flip</p>
                        </div>
                    </div>
                    <div class="card-back" style="background-color: ${right.color}; border: 4px solid white; display: flex; flex-direction: column; justify-content: space-between;">
                        <div>
                            <h3>${right.title}</h3>
                            <p class="mt-3" style="color: white; font-size: 1.05rem;">${right.detail}</p>
                        </div>
                        <button class="btn btn-outline-round" style="margin-top: 1rem; width: 100%; border: 2px solid white; color: white; background: rgba(0,0,0,0.15); font-weight: 600;" onclick="event.stopPropagation(); openLearningQuiz(${index})">
                            Take Knowledge Quiz <i class="ri-quill-pen-line"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        grid.innerHTML += cardHtml;
    });
}

// Learning Quiz Logic
let currentLearningData = null;
let currentLearningIndex = 0;
let learningScore = 0;

function openLearningQuiz(rightIndex) {
    currentLearningData = window.activeRightsData[rightIndex];
    currentLearningIndex = 0;
    learningScore = 0;
    
    document.getElementById('learning-quiz-island-badge').style.background = currentLearningData.color;
    document.getElementById('learning-quiz-island-badge').innerHTML = `<i class="${currentLearningData.icon}"></i> ${currentLearningData.title}`;
    
    document.getElementById('learning-victory-screen').style.display = 'none';
    document.getElementById('learning-quiz-box').style.display = 'block';
    document.getElementById('learning-quiz-overlay').style.display = 'flex';
    
    loadLearningQuestion();
}

function loadLearningQuestion() {
    const qz = currentLearningData.flashcardQuiz[currentLearningIndex];
    
    document.getElementById('learning-quiz-tag').textContent = `Question ${currentLearningIndex + 1} of ${currentLearningData.flashcardQuiz.length}`;
    document.getElementById('learning-quiz-question').textContent = qz.q;

    const opts = document.getElementById('learning-quiz-options');
    opts.innerHTML = '';

    qz.options.forEach((opt, idx) => {
        const b = document.createElement('button');
        b.className = 'q-opt';
        b.textContent = opt;
        b.onclick = () => selectLearningAnswer(idx, b, qz);
        opts.appendChild(b);
    });

    document.getElementById('learning-quiz-feedback').textContent = '';
    document.getElementById('learning-quiz-feedback').className = '';
    
    const nextBtn = document.getElementById('learning-quiz-next-btn');
    nextBtn.style.display = 'none';
    nextBtn.onclick = () => nextLearningQuestion();
}

function selectLearningAnswer(idx, btn, qz) {
    const allBtns = document.getElementById('learning-quiz-options').querySelectorAll('.q-opt');
    allBtns.forEach(b => b.disabled = true);

    const fb = document.getElementById('learning-quiz-feedback');

    if (idx === qz.a) {
        btn.classList.add('correct');
        fb.textContent = "✨ Correct!";
        fb.style.color = "#00b894";
        learningScore++;
    } else {
        btn.classList.add('wrong');
        allBtns[qz.a].classList.add('correct');
        fb.textContent = "❌ Not quite!";
        fb.style.color = "#d63031";
    }

    const nextBtn = document.getElementById('learning-quiz-next-btn');
    if (currentLearningIndex < currentLearningData.flashcardQuiz.length - 1) {
        nextBtn.textContent = "➡️ Next Question";
    } else {
        nextBtn.textContent = "🏁 See Results";
    }
    nextBtn.style.display = 'block';
}

function nextLearningQuestion() {
    currentLearningIndex++;
    if (currentLearningIndex < currentLearningData.flashcardQuiz.length) {
        loadLearningQuestion();
    } else {
        finishLearningQuiz();
    }
}

function finishLearningQuiz() {
    document.getElementById('learning-quiz-box').style.display = 'none';
    
    const percentage = learningScore / currentLearningData.flashcardQuiz.length;
    let msg = "Great Try!";
    if (percentage === 1) msg = "Perfect Score! 🏆";
    else if (percentage >= 0.5) msg = "Good Job! 🌟";
    
    document.getElementById('learning-victory-title').textContent = msg;
    document.getElementById('learning-victory-score').textContent = `You scored ${learningScore} out of ${currentLearningData.flashcardQuiz.length}`;
    document.getElementById('learning-victory-screen').style.display = 'none';
    document.getElementById('learning-quiz-box').style.display = 'block';
}

function closeLearningQuiz() {
    document.getElementById('learning-quiz-overlay').style.display = 'none';
}

// --------------------------------------------------------
// Audio Story Books Logic (Text-to-Speech)
// --------------------------------------------------------
let currentUtterance = null;
let currentStoryText = "";
let currentStoryIndex = 0;

function renderStories() {
    const grid = document.getElementById('stories-grid');
    if(!grid) return;
    grid.innerHTML = '';
    
    window.activeRightsData.forEach((right, index) => {
        const hasStory = right.story && right.story.trim() !== "";
        if(!hasStory) return;

        const cardHtml = `
        <div class="right-card" onclick="openAudioPlayer(${index})">
            <div class="card-inner" style="transform: rotateY(0deg);">
                <div class="card-front" style="border-color: ${right.color}; box-shadow: 0 10px 30px ${right.color}40; display: flex; flex-direction: column;">
                    <div class="card-cover" style="background-image: url('../assets/${right.id === 1 ? "education" : right.id === 2 ? "safety" : right.id === 3 ? "childline" : "freedom"}_cover.png')"></div>
                    <div class="card-content-area">
                        <div class="card-icon" style="background-color: ${right.color}; box-shadow: 0 10px 20px ${right.color}66;">
                            <i class="ri-headphone-line"></i>
                        </div>
                        <h3>${right.title}</h3>
                        <p>${right.shortDesc}</p>
                        <button class="btn btn-primary mt-3" style="width: 100%; background: ${right.color};">▶️ Listen to Story</button>
                    </div>
                </div>
            </div>
        </div>
        `;
        grid.innerHTML += cardHtml;
    });
}

window.openAudioPlayer = function(index) {
    const right = window.activeRightsData[index];
    if (!right || !right.story) return;

    currentStoryText = right.story;
    currentStoryIndex = index;
    document.getElementById('audio-title').textContent = "📖 " + right.title;
    document.getElementById('audio-text').textContent = currentStoryText;

    // Set the cover image in the split player UI
    const coverUrl = `../assets/${right.id === 1 ? "education" : right.id === 2 ? "safety" : right.id === 3 ? "childline" : "freedom"}_cover.png`;
    document.getElementById('audio-player-cover').style.backgroundImage = `url('${coverUrl}')`;

    document.getElementById('audio-player-overlay').style.display = 'flex';
    
    // Automatically prepare but don't play until user clicks play
    if (window.speechSynthesis) {
        window.speechSynthesis.cancel(); 
    }
};

window.closeAudioPlayer = function() {
    window.stopAudioStory();
    document.getElementById('audio-player-overlay').style.display = 'none';
};

window.playAudioStory = function() {
    if (!window.speechSynthesis) {
        alert("Sorry, your browser doesn't support audio reading!");
        return;
    }
    
    // If paused, just resume
    if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        return;
    }

    // Otherwise stop any existing and start new
    window.speechSynthesis.cancel();
    
    // Try to find a friendly voice
    const voices = window.speechSynthesis.getVoices();
    const activeLang = localStorage.getItem('nyaaysetu_lang') || 'english';
    
    let locale = 'en-US';
    let voiceKeyword = 'female';
    if (activeLang === 'hindi') {
        locale = 'hi-IN';
        voiceKeyword = 'hindi';
    } else if (activeLang === 'kannada') {
        locale = 'kn-IN';
        voiceKeyword = 'kannada';
    }
    
    let hasVoice = false;
    let match = null;
    if (activeLang !== 'english') {
        match = voices.find(v => {
            const vLang = v.lang.toLowerCase();
            const vName = v.name.toLowerCase();
            return vLang.includes(locale.toLowerCase()) || 
                   vLang.includes(locale.split('-')[0]) || 
                   vName.includes(voiceKeyword);
        });
        if (match) hasVoice = true;
    }
    
    let speakText = currentStoryText;
    if (activeLang !== 'english' && !hasVoice) {
        console.warn(`No native voice found for ${activeLang}. Falling back to English audio story.`);
        locale = 'en-US';
        voiceKeyword = 'female';
        
        const mainRights = window.rightsData || (typeof rightsData !== 'undefined' ? rightsData : null);
        if (mainRights && mainRights[currentStoryIndex]) {
            speakText = mainRights[currentStoryIndex].story;
        }
        
        match = voices.find(v => {
            const vLang = v.lang.toLowerCase();
            const vName = v.name.toLowerCase();
            return vLang.includes('en-us') || vLang.includes('en') || vName.includes('female') || vName.includes('zira') || vName.includes('david');
        });
    }
    
    currentUtterance = new SpeechSynthesisUtterance(speakText);
    currentUtterance.rate = 0.9; // slightly slower for kids
    currentUtterance.pitch = 1.1;
    currentUtterance.lang = locale;
    if (match) currentUtterance.voice = match;

    window.speechSynthesis.speak(currentUtterance);
};

window.pauseAudioStory = function() {
    if (window.speechSynthesis && window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
    }
};

window.stopAudioStory = function() {
    if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
    }
};

// Expose learning methods globally
window.openLearningQuiz = openLearningQuiz;
window.closeLearningQuiz = closeLearningQuiz;
window.renderRights = renderRights;
window.renderStories = renderStories;

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Force synthesis voices to load early
    if (window.speechSynthesis) {
        window.speechSynthesis.getVoices();
        if (window.speechSynthesis.onvoiceschanged !== undefined) {
            window.speechSynthesis.onvoiceschanged = () => {
                window.speechSynthesis.getVoices();
            };
        }
    }
    
    renderRights();
    renderStories();
    navigateTo('login');

    const savedLang = localStorage.getItem('nyaaysetu_lang') || 'english';
    changeLanguage(savedLang);
});

window.changeLanguage = function(lang) {
    window.setLanguage(lang);
    
    // Update select element value
    const select = document.getElementById('lang-select');
    if (select) select.value = lang;
    
    // Re-render components
    if (typeof renderRights === 'function') renderRights();
    if (typeof renderStories === 'function') renderStories();
    if (typeof buildAllIslands === 'function') {
        buildAllIslands();
        let t = 0;
        window.activeIslandsData.forEach(isl => { t += isl.sections.length; });
        totalQuizzes = t;
        const scoreTotal = document.getElementById('score-total');
        if (scoreTotal) scoreTotal.textContent = t;
    }
    
    // Translate static DOM elements
    translateDOM(lang);
};

function translateDOM(lang) {
    const dict = {
        english: {
            badge: "🛡️ SECURE PORTAL 🛡️",
            title1: "NYAAYSETU",
            sub1: "Tell us who you are to begin!",
            btnStudent: "<i class=\"ri-user-smile-fill\"></i> I AM A STUDENT",
            btnTeacher: "<i class=\"ri-file-user-fill\"></i> I AM A TEACHER",
            title2Student: "🎓 Student Details",
            title2Teacher: "📝 Educator Details",
            labelName: "<i class=\"ri-user-3-fill\"></i> Full Name",
            labelClass: "<i class=\"ri-building-4-fill\"></i> Class / Grade",
            labelSec: "<i class=\"ri-group-fill\"></i> Section",
            labelUser: "<i class=\"ri-user-smile-fill\"></i> Educator Username",
            labelPass: "<i class=\"ri-lock-2-fill\"></i> Educator Password",
            btnPlay: "<i class=\"ri-rocket-fill\"></i> PLAY NOW",
            greeting: "Welcome, Explorer!",
            sync: "<i class=\"ri-checkbox-circle-fill\"></i> Server Synced",
            scorePrefix: "⚖️ Mastered: ",
            hud: "W/A/S/D to Move · E to Explore",
            btnDashboard: "<i class=\"ri-dashboard-fill\"></i> Educator Dashboard",
            navLib: "Rights",
            navStory: "Stories",
            navGame: "City Explorer",
            navLogout: "<i class=\"ri-logout-box-r-line\"></i> Logout",
            libTitle: "<i class=\"ri-book-read-line\"></i> The Rights Library",
            libDesc: "Quick flashcards and quizzes on your super rights!",
            storyTitle: "<i class=\"ri-headphone-line\"></i> Audio Story Portal",
            storyDesc: "Listen to stories about children discovering their rights",
            dashTitle: "Educator Control Panel",
            dashDesc: "Live Student Progress Monitoring",
            thName: "Student Name",
            thClass: "Class",
            thSec: "Section",
            thScore: "Quizzes Mastered",
            thStatus: "Status",
            classOptions: ["Class 1", "Class 2", "Class 3", "Class 4", "Class 5", "Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12"],
            secOptions: ["Sec A", "Sec B", "Sec C", "Sec D", "Sec E"]
        },
        hindi: {
            badge: "🛡️ सुरक्षित पोर्टल 🛡️",
            title1: "न्यायसेतु",
            sub1: "शुरू करने के लिए हमें बताएं कि आप कौन हैं!",
            btnStudent: "<i class=\"ri-user-smile-fill\"></i> मैं एक छात्र हूँ",
            btnTeacher: "<i class=\"ri-file-user-fill\"></i> मैं एक शिक्षक हूँ",
            title2Student: "🎓 छात्र का विवरण",
            title2Teacher: "📝 शिक्षक का विवरण",
            labelName: "<i class=\"ri-user-3-fill\"></i> पूरा नाम",
            labelClass: "<i class=\"ri-building-4-fill\"></i> कक्षा / ग्रेड",
            labelSec: "<i class=\"ri-group-fill\"></i> सेक्शन",
            labelUser: "<i class=\"ri-user-smile-fill\"></i> शिक्षक उपयोगकर्ता नाम",
            labelPass: "<i class=\"ri-lock-2-fill\"></i> शिक्षक पासवर्ड",
            btnPlay: "<i class=\"ri-rocket-fill\"></i> अभी खेलें",
            greeting: "स्वागत है, खोजकर्ता!",
            sync: "<i class=\"ri-checkbox-circle-fill\"></i> सर्वर सिंक किया गया",
            scorePrefix: "⚖️ मास्टर्ड: ",
            hud: "चलने के लिए W/A/S/D · तलाशने के लिए E",
            btnDashboard: "<i class=\"ri-dashboard-fill\"></i> शिक्षक डैशबोर्ड",
            navLib: "अधिकार",
            navStory: "कहानियां",
            navGame: "सिटी एक्सप्लोरर",
            navLogout: "<i class=\"ri-logout-box-r-line\"></i> लॉगआउट",
            libTitle: "<i class=\"ri-book-read-line\"></i> अधिकार पुस्तकालय",
            libDesc: "आपके सुपर अधिकारों पर त्वरित फ्लैशकार्ड और क्विज़!",
            storyTitle: "<i class=\"ri-headphone-line\"></i> ऑडियो कहानी पोर्टल",
            storyDesc: "अपने अधिकारों की खोज करने वाले बच्चों की कहानियाँ सुनें",
            dashTitle: "शिक्षक नियंत्रण कक्ष",
            dashDesc: "लाइव छात्र प्रगति की निगरानी",
            thName: "छात्र का नाम",
            thClass: "कक्षा",
            thSec: "सेक्शन",
            thScore: "मास्टर्ड क्विज़",
            thStatus: "स्थिति",
            classOptions: ["कक्षा 1", "कक्षा 2", "कक्षा 3", "कक्षा 4", "कक्षा 5", "कक्षा 6", "कक्षा 7", "कक्षा 8", "कक्षा 9", "कक्षा 10", "कक्षा 11", "कक्षा 12"],
            secOptions: ["सेक्शन A", "सेक्शन B", "सेक्शन C", "सेक्शन D", "सेक्शन E"]
        },
        kannada: {
            badge: "🛡️ ಸುರಕ್ಷಿತ ಪೋರ್ಟಲ್ 🛡️",
            title1: "ನ್ಯಾಯಸೇತು",
            sub1: "ಪ್ರಾರಂಭಿಸಲು ನೀವು ಯಾರೆಂದು ನಮಗೆ ತಿಳಿಸಿ!",
            btnStudent: "<i class=\"ri-user-smile-fill\"></i> ನಾನು ವಿದ್ಯಾರ್ಥಿ",
            btnTeacher: "<i class=\"ri-file-user-fill\"></i> ನಾನು ಶಿಕ್ಷಕ",
            title2Student: "🎓 ವಿದ್ಯಾರ್ಥಿ ವಿವರ",
            title2Teacher: "📝 ಶಿಕ್ಷಕ ವಿವರ",
            labelName: "<i class=\"ri-user-3-fill\"></i> ಪೂರ್ಣ ಹೆಸರು",
            labelClass: "<i class=\"ri-building-4-fill\"></i> ತರಗತಿ / ಗ್ರೇಡ್",
            labelSec: "<i class=\"ri-group-fill\"></i> ವಿಭಾಗ",
            labelUser: "<i class=\"ri-user-smile-fill\"></i> ಶಿಕ್ಷಕರ ಬಳಕೆದಾರ ಹೆಸರು",
            labelPass: "<i class=\"ri-lock-2-fill\"></i> ಶಿಕ್ಷಕರ ಪಾಸ್‌ವರ್ಡ್",
            btnPlay: "<i class=\"ri-rocket-fill\"></i> ಈಗ ಆಟವಾಡಿ",
            greeting: "ಸ್ವಾಗತ, ಅನ್ವೇಷಕ!",
            sync: "<i class=\"ri-checkbox-circle-fill\"></i> ಸರ್ವರ್ ಸಿಂಕ್ ಆಗಿದೆ",
            scorePrefix: "ಮಾಸ್ಟರಿಂಗ್: ",
            hud: "ಚಲಿಸಲು W/A/S/D · ಅನ್ವೇಷಿಸಲು E",
            btnDashboard: "<i class=\"ri-dashboard-fill\"></i> ಶಿಕ್ಷಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
            navLib: "ಹಕ್ಕುಗಳು",
            navStory: "ಕಥೆಗಳು",
            navGame: "ನಗರ ಅನ್ವೇಷಕ",
            navLogout: "<i class=\"ri-logout-box-r-line\"></i> ಲಾಗ್ ಔಟ್",
            libTitle: "<i class=\"ri-book-read-line\"></i> ಹಕ್ಕುಗಳ ಗ್ರಂಥಾಲಯ",
            libDesc: "ನಿಮ್ಮ ಸೂಪರ್ ಹಕ್ಕುಗಳ ಬಗ್ಗೆ ತ್ವರಿತ ಫ್ಲ್ಯಾಶ್‌ಕಾರ್ಡ್‌ಗಳು ಮತ್ತು ರಸಪ್ರಶ್ನೆಗಳು!",
            storyTitle: "<i class=\"ri-headphone-line\"></i> ಆಡಿಯೋ ಕಥೆಗಳ ಪೋರ್ಟಲ್",
            storyDesc: "ಮಕ್ಕಳು ತಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ಕಂಡುಕೊಳ್ಳುವ ಕಥೆಗಳನ್ನು ಆಲಿಸಿ",
            dashTitle: "ಶಿಕ್ಷಕರ ನಿಯಂತ್ರಣ ಫಲಕ",
            dashDesc: "ಲೈವ್ ವಿದ್ಯಾರ್ಥಿ ಪ್ರಗತಿ ಮೇಲ್ವಿಚಾರಣೆ",
            thName: "ವಿದ್ಯಾರ್ಥಿ ಹೆಸರು",
            thClass: "ತರಗತಿ",
            thSec: "ವಿಭಾಗ",
            thScore: "ರಸಪ್ರಶ್ನೆಗಳು",
            thStatus: "ಸ್ಥಿತಿ",
            classOptions: ["ತರಗತಿ 1", "ತರಗತಿ 2", "ತರಗತಿ 3", "ತರಗತಿ 4", "ತರಗತಿ 5", "ತರಗತಿ 6", "ತರಗತಿ 7", "ತರಗತಿ 8", "ತರಗತಿ 9", "ತರಗತಿ 10", "ತರಗತಿ 11", "ತರಗತಿ 12"],
            secOptions: ["ವಿಭಾಗ A", "ವಿಭಾಗ B", "ವಿಭಾಗ C", "ವಿಭಾಗ D", "ವಿಭಾಗ E"]
        }
    };

    const t = dict[lang] || dict.english;

    // Start overlay
    const step1 = document.getElementById('login-step-1');
    if (step1) {
        const badge = step1.querySelector('.badge-pill');
        if (badge) badge.textContent = t.badge;
        
        const h1 = step1.querySelector('h1');
        if (h1) h1.textContent = t.title1;
        
        const p = step1.querySelector('p');
        if (p) p.textContent = t.sub1;

        const buttons = step1.querySelectorAll('button');
        if (buttons[0]) buttons[0].innerHTML = t.btnStudent;
        if (buttons[1]) buttons[1].innerHTML = t.btnTeacher;
    }

    const step2 = document.getElementById('login-step-2');
    if (step2) {
        const title = document.getElementById('step2-title');
        if (title) {
            const isStudent = document.getElementById('login-student-fields').style.display !== 'none';
            title.textContent = isStudent ? t.title2Student : t.title2Teacher;
        }

        const studentFields = document.getElementById('login-student-fields');
        if (studentFields) {
            const labels = studentFields.querySelectorAll('label');
            if (labels[0]) labels[0].innerHTML = t.labelName;
            if (labels[1]) labels[1].innerHTML = t.labelClass;
            if (labels[2]) labels[2].innerHTML = t.labelSec;
        }

        const teacherFields = document.getElementById('login-teacher-group');
        if (teacherFields) {
            const labels = teacherFields.querySelectorAll('label');
            if (labels[0]) labels[0].innerHTML = t.labelUser;
            if (labels[1]) labels[1].innerHTML = t.labelPass;
        }

        const playBtn = step2.querySelector('button[onclick*="loginUser"]');
        if (playBtn) playBtn.innerHTML = t.btnPlay;
    }

    // Navbar
    const greeting = document.getElementById('nav-greeting');
    if (greeting) greeting.textContent = t.greeting;

    const sync = document.getElementById('sync-status-badge');
    if (sync) sync.innerHTML = t.sync;

    const scoreDisplay = document.getElementById('score-display');
    if (scoreDisplay) {
        const numSpan = document.getElementById('score-num');
        const totalSpan = document.getElementById('score-total');
        scoreDisplay.innerHTML = `${t.scorePrefix} <span id="score-num">${numSpan ? numSpan.textContent : '0'}</span> / <span id="score-total">${totalSpan ? totalSpan.textContent : '0'}</span>`;
    }

    const hud = document.querySelector('.hud-instructions');
    if (hud) hud.textContent = t.hud;

    const dashboardBtn = document.getElementById('nav-dashboard');
    if (dashboardBtn) dashboardBtn.innerHTML = t.btnDashboard;

    const navLib = document.getElementById('nav-lib');
    if (navLib) navLib.textContent = t.navLib;

    const navStory = document.getElementById('nav-story');
    if (navStory) navStory.textContent = t.navStory;

    const navGame = document.getElementById('nav-game');
    if (navGame) navGame.innerHTML = t.navGame;

    const navLogout = document.getElementById('nav-logout');
    if (navLogout) navLogout.innerHTML = t.navLogout;

    // Section Headers
    const libHeader = document.querySelector('#library .section-header');
    if (libHeader) {
        const h2 = libHeader.querySelector('h2');
        if (h2) h2.innerHTML = t.libTitle;
        const p = libHeader.querySelector('p');
        if (p) p.textContent = t.libDesc;
    }

    const storyHeader = document.querySelector('#storymode .section-header');
    if (storyHeader) {
        const h2 = storyHeader.querySelector('h2');
        if (h2) h2.innerHTML = t.storyTitle;
        const p = storyHeader.querySelector('p');
        if (p) p.textContent = t.storyDesc;
    }

    const dashHeader = document.querySelector('#dashboard .section-header');
    if (dashHeader) {
        const h2 = dashHeader.querySelector('h2');
        if (h2) h2.textContent = t.dashTitle;
        const p = dashHeader.querySelector('p');
        if (p) p.textContent = t.dashDesc;
    }

    // Dashboard Table Headers
    const table = document.querySelector('#dashboard table');
    if (table) {
        const ths = table.querySelectorAll('thead th');
        if (ths[0]) ths[0].textContent = t.thName;
        if (ths[1]) ths[1].textContent = t.thClass;
        if (ths[2]) ths[2].textContent = t.thSec;
        if (ths[3]) ths[3].textContent = t.thScore;
        if (ths[4]) ths[4].textContent = t.thStatus;
    }

    // Class Select
    const classSelect = document.getElementById('login-class');
    if (classSelect) {
        const val = classSelect.value;
        classSelect.innerHTML = '';
        for (let i = 1; i <= 12; i++) {
            const opt = document.createElement('option');
            opt.value = i;
            opt.textContent = t.classOptions[i - 1];
            if (Number(val) === i) opt.selected = true;
            classSelect.appendChild(opt);
        }
    }

    // Section Select
    const secSelect = document.getElementById('login-section');
    if (secSelect) {
        const val = secSelect.value;
        secSelect.innerHTML = '';
        const secLetters = ["A", "B", "C", "D", "E"];
        secLetters.forEach((letter, idx) => {
            const opt = document.createElement('option');
            opt.value = letter;
            opt.textContent = t.secOptions[idx];
            if (val === letter) opt.selected = true;
            secSelect.appendChild(opt);
        });
    }
}
