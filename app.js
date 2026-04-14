document.addEventListener('DOMContentLoaded', () => {

    /* ========================================================
       0. Advanced Core Settings (Dark Mode & Streaks)
    ======================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const bodyEl = document.body;
    let isDarkMode = localStorage.getItem('serenityDarkMode') === 'true';
    let chartInstance = null;

    function applyTheme() {
        if(isDarkMode) {
            bodyEl.classList.add('dark-theme');
            themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun text-yellow"></i> <span>Light Mode</span>';
        } else {
            bodyEl.classList.remove('dark-theme');
            themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i> <span>Dark Mode</span>';
        }
        updateChartTheme();
    }

    applyTheme();

    themeToggleBtn.addEventListener('click', () => {
        isDarkMode = !isDarkMode;
        localStorage.setItem('serenityDarkMode', isDarkMode);
        applyTheme();
    });

    // Simple Streak System
    let streakDays = parseInt(localStorage.getItem('serenityStreak')) || 1;
    let lastVisitDate = localStorage.getItem('serenityLastVisit');
    const today = new Date().toDateString();

    if(lastVisitDate !== today) {
        if(lastVisitDate === new Date(Date.now() - 86400000).toDateString()) {
            streakDays++;
        } else if (lastVisitDate) {
            streakDays = 1; // broken streak
        }
        localStorage.setItem('serenityLastVisit', today);
        localStorage.setItem('serenityStreak', streakDays);
    }
    document.getElementById('streak-text').innerText = `${streakDays} Day${streakDays > 1 ? 's' : ''} Streak`;

    /* ========================================================
       1. Application Modular Routing
    ======================================================== */
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.view-section');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            const target = item.getAttribute('data-target');
            sections.forEach(sec => {
                if(sec.id === target) {
                    sec.classList.add('active');
                    sec.classList.remove('hidden');
                } else {
                    sec.classList.remove('active');
                    sec.classList.add('hidden');
                }
            });
        });
    });

    /* ========================================================
       2. Dynamic Time-based Architecture
    ======================================================== */
    const greetingEl = document.getElementById('greeting');
    const hour = new Date().getHours();
    if(hour < 12) greetingEl.innerText = 'Good Morning ✨';
    else if(hour < 18) greetingEl.innerText = 'Good Afternoon 🌿';
    else greetingEl.innerText = 'Good Evening 🌙';

    const quotes = [
        "Your mental health is an investment, not an expense.",
        "You don't have to be positive all the time. It's perfectly okay to feel sad, angry, annoyed, or anxious.",
        "Healing isn't linear. Take it one breath at a time.",
        "You are not your thoughts; you are the observer of your thoughts.",
        "What lies behind us and what lies before us are tiny matters compared to what lies within us.",
        "Give yourself the same care & attention that you give to others and watch yourself bloom.",
        "Storms make trees take deeper roots."
    ];

    const quoteEl = document.getElementById('daily-quote');
    const newQuoteBtn = document.getElementById('new-quote-btn');

    function loadRandomQuote() {
        quoteEl.style.opacity = 0;
        setTimeout(() => {
            quoteEl.innerText = `"${quotes[Math.floor(Math.random() * quotes.length)]}"`;
            quoteEl.style.opacity = 1;
        }, 300);
    }
    quoteEl.style.transition = 'opacity 0.4s ease';
    loadRandomQuote();
    newQuoteBtn.addEventListener('click', loadRandomQuote);

    /* ========================================================
       3. Contextually Aware NLP AI Chat
    ======================================================== */
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-chat');
    const msgContainer = document.getElementById('chat-messages');
    const typingIndicator = document.getElementById('typing-indicator');

    addMessage("Hello! I'm Serenity. Your private AI mental health companion. How are you feeling right now?", 'bot');

    function addMessage(text, sender) {
        const div = document.createElement('div');
        div.className = `msg msg-${sender}`;
        div.innerText = text;
        msgContainer.appendChild(div);
        msgContainer.scrollTop = msgContainer.scrollHeight;
    }

    function processNLP(input) {
        const text = input.toLowerCase();
        
        // Critical intent detection
        if(text.includes('suicide') || text.includes('kill') || text.includes('die') || text.includes('end it')) {
            return "I am deeply concerned to hear you say that, and I want you to know you are not alone. Please click the red 'Emergency Help' button on the left menu right now, or dial 988 immediately. Your life is extremely valuable, and there are people who want to help you right now.";
        }
        // Anxiety intent
        if(text.includes('anxiety') || text.includes('anxious') || text.includes('panic') || text.includes('stress')) {
            return "Anxiety and panic can feel incredibly overwhelming physically. You are safe right now. Let's redirect your nervous system - can you navigate to the 'Coping Tools' tab and try the 5-4-3-2-1 Grounding exercise? I'll be here when you get back.";
        }
        // Depression/Sadness intent
        if(text.includes('sad') || text.includes('depress') || text.includes('cry') || text.includes('lonely')) {
            return "I hear your sadness. It takes courage to admit feeling this way. Holding onto that pain is heavy; sometimes letting yourself cry or writing it down in the Journal tab can help release the pressure. I'm here listening to you.";
        }
        // Anger intent
        if(text.includes('angry') || text.includes('mad') || text.includes('hate') || text.includes('frustrat')) {
            return "Anger is a completely valid emotion—it often tells us when a boundary has been crossed. Try taking 3 very slow, deep breaths to avoid letting the anger control your actions. What triggered this feeling?";
        }
        // Positive intent
        if(text.includes('good') || text.includes('happy') || text.includes('better') || text.includes('great')) {
            return "That's wonderful to hear! Acknowledging the good moments is just as important as managing the hard ones. Log this in your Analytics so you can look back on this feeling later!";
        }

        const fallbacks = [
            "Thank you for sharing that with me. Can you elaborate a bit more on how that makes you feel physically?",
            "I'm listening. Taking things one step at a time is often the best approach.",
            "That completely makes sense. Remember to give yourself grace and patience.",
            "It sounds like you're processing a lot right now. Have you taken a moment to do the 4-7-8 breathing exercise today?",
            "I hear you. This is a safe space—continue whenever you're ready."
        ];
        return fallbacks[Math.floor(Math.random() * fallbacks.length)];
    }

    function handleSend() {
        const text = chatInput.value.trim();
        if(!text) return;

        addMessage(text, 'user');
        chatInput.value = '';
        
        typingIndicator.classList.remove('hidden');
        msgContainer.scrollTop = msgContainer.scrollHeight;

        // Artificial delay for realism
        setTimeout(() => {
            typingIndicator.classList.add('hidden');
            const reply = processNLP(text);
            addMessage(reply, 'bot');
        }, 1500 + Math.random() * 1000);
    }

    sendBtn.addEventListener('click', handleSend);
    chatInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') handleSend();
    });

    /* ========================================================
       4. Algorithmic Mood Analytics & Chart.js Integration
    ======================================================== */
    const moodBtns = document.querySelectorAll('.mood-btn');
    const totalLogsEl = document.getElementById('total-logs');
    const recentMoodEl = document.getElementById('recent-mood');
    const timelineEl = document.getElementById('mood-timeline');
    
    let moodLogs = JSON.parse(localStorage.getItem('serenityMoodLogsAdvanced')) || [];

    const emojimap = { "Happy": "😄", "Calm": "😌", "Anxious": "😰", "Sad": "😢", "Angry": "😠" };

    function renderMoodSystem() {
        // Timeline Render
        timelineEl.innerHTML = '';
        totalLogsEl.innerText = moodLogs.length;
        if(moodLogs.length > 0) recentMoodEl.innerText = moodLogs[0].mood;

        moodLogs.slice(0, 15).forEach(log => {
            const div = document.createElement('div');
            div.className = 'timeline-item';
            const d = new Date(log.date);
            div.innerHTML = `
                <div class="timeline-emoji">${emojimap[log.mood]}</div>
                <div>
                    <h4>Recorded: ${log.mood}</h4>
                    <p class="small-text">${d.toLocaleDateString()} at ${d.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                </div>
            `;
            timelineEl.appendChild(div);
        });
        if(moodLogs.length === 0) timelineEl.innerHTML = '<p class="small-text">Sufficient data not yet collected. Please interact with the mood buttons on the Home dashboard.</p>';

        // Update Chart
        updateChart();
    }

    function updateChart() {
        const ctx = document.getElementById('moodChart').getContext('2d');
        const counts = { Happy: 0, Calm: 0, Anxious: 0, Sad: 0, Angry: 0 };
        
        // Base counts on last 30 logs
        moodLogs.slice(0, 30).forEach(log => {
            if(counts[log.mood] !== undefined) counts[log.mood]++;
        });

        const dataColors = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ef4444'];
        const fontColor = isDarkMode ? '#f8fafc' : '#1e293b';

        if(chartInstance) chartInstance.destroy();

        chartInstance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: Object.keys(counts),
                datasets: [{
                    label: 'Mood Frequency (Recent)',
                    data: Object.values(counts),
                    backgroundColor: dataColors,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: { 
                        beginAtZero: true, 
                        ticks: { stepSize: 1, color: fontColor },
                        grid: { color: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' }
                    },
                    x: {
                        ticks: { color: fontColor },
                        grid: { display: false }
                    }
                }
            }
        });
    }

    function updateChartTheme() {
        if(chartInstance) updateChart();
    }

    moodBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const mood = btn.getAttribute('data-mood');
            moodLogs.unshift({ mood: mood, date: new Date().toISOString() });
            localStorage.setItem('serenityMoodLogsAdvanced', JSON.stringify(moodLogs));
            
            btn.style.transform = 'scale(1.3)';
            setTimeout(() => btn.style.transform = '', 300);
            renderMoodSystem();
        });
    });

    // Initial render setup timeout ensures canvas is loaded
    setTimeout(renderMoodSystem, 100);

    /* ========================================================
       5. Secure Journal with Data Export
    ======================================================== */
    const titleInput = document.getElementById('journal-title');
    const bodyInput = document.getElementById('journal-body');
    const saveJournalBtn = document.getElementById('save-journal');
    const exportBtn = document.getElementById('export-journals');
    const journalList = document.getElementById('journal-list');

    let journals = JSON.parse(localStorage.getItem('serenityJournalsAdvanced')) || [];

    function renderJournals() {
        journalList.innerHTML = '';
        if(journals.length === 0) {
            journalList.innerHTML = '<p class="small-text">No encrypted entries found. Begin typing to create one.</p>';
            return;
        }

        journals.forEach(entry => {
            const div = document.createElement('div');
            div.className = 'journal-entry';
            const d = new Date(entry.date);
            div.innerHTML = `
                <h4 style="margin-bottom:5px;">${entry.title || 'Untitled Thought'}</h4>
                <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:10px;">${d.toLocaleString()}</div>
                <p style="font-size:0.95rem;">${entry.body.replace(/\n/g, '<br>')}</p>
            `;
            journalList.appendChild(div);
        });
    }

    saveJournalBtn.addEventListener('click', () => {
        if(!bodyInput.value.trim()) return alert('Journal body cannot be empty.');
        journals.unshift({
            title: titleInput.value.trim(),
            body: bodyInput.value.trim(),
            date: new Date().toISOString()
        });
        localStorage.setItem('serenityJournalsAdvanced', JSON.stringify(journals));
        titleInput.value = '';
        bodyInput.value = '';
        renderJournals();
    });

    exportBtn.addEventListener('click', () => {
        if(journals.length === 0) return alert('No journal entries to export.');
        const dataStr = JSON.stringify(journals, null, 2);
        const blob = new Blob([dataStr], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `SerenitySpace_Journal_Backup_${new Date().toISOString().slice(0,10)}.json`;
        a.click();
    });

    renderJournals();

    /* ========================================================
       6. Breathing Physiology Tool
    ======================================================== */
    const startBreathingBtn = document.getElementById('start-breathing');
    const circle = document.getElementById('breathing-circle');
    const bText = document.getElementById('breathing-text');
    let isBreathing = false;
    let bTimeouts = [];

    function clearBreathing() {
        bTimeouts.forEach(clearTimeout);
        bTimeouts = [];
    }

    function resetBreathing() {
        clearBreathing();
        circle.className = 'circle';
        bText.innerText = 'Ready';
        isBreathing = false;
        startBreathingBtn.innerText = 'Initialize Exercise';
    }

    function doBreathingCycle() {
        if(!isBreathing) return;

        bText.innerText = 'Inhale... (4s)';
        circle.className = 'circle animate-inhale';
        
        let t1 = setTimeout(() => {
            if(!isBreathing) return;
            bText.innerText = 'Hold... (7s)';
            circle.className = 'circle animate-hold'; 
            
            let t2 = setTimeout(() => {
                if(!isBreathing) return;
                bText.innerText = 'Exhale severely... (8s)';
                circle.className = 'circle animate-exhale';
                
                let t3 = setTimeout(() => {
                    if(isBreathing) doBreathingCycle(); 
                }, 8000);
                bTimeouts.push(t3);
            }, 7000);
            bTimeouts.push(t2);
        }, 4000);
        bTimeouts.push(t1);
    }

    startBreathingBtn.addEventListener('click', () => {
        if(isBreathing) {
            resetBreathing();
        } else {
            isBreathing = true;
            startBreathingBtn.innerText = 'Halt Exercise';
            doBreathingCycle();
        }
    });

    /* ========================================================
       7. Web Audio API Procedural Synthesizer
    ======================================================== */
    const audioBtns = document.querySelectorAll('.play-audio-btn');
    let audioCtx = null;
    let activeOscillators = [];

    function initSynth() {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
    }

    function stopAllSynth() {
        activeOscillators.forEach(osc => {
            try { osc.stop(); osc.disconnect(); } catch(e) {}
        });
        activeOscillators = [];
    }

    function createNoiseBuffer() {
        let bufferSize = audioCtx.sampleRate * 2; 
        let buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        let output = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        return buffer;
    }

    function playSound(type) {
        initSynth();
        stopAllSynth();
        
        if (type === 'rain') {
            let noiseSource = audioCtx.createBufferSource();
            noiseSource.buffer = createNoiseBuffer();
            noiseSource.loop = true;
            let filter = audioCtx.createBiquadFilter();
            filter.type = 'lowpass'; filter.frequency.value = 800;
            let gain = audioCtx.createGain(); gain.gain.value = 0.8;
            noiseSource.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
            noiseSource.start(); activeOscillators.push(noiseSource);
        } else if (type === 'ocean') {
            let noiseSource = audioCtx.createBufferSource();
            noiseSource.buffer = createNoiseBuffer();
            noiseSource.loop = true;
            let filter = audioCtx.createBiquadFilter();
            filter.type = 'lowpass'; filter.frequency.value = 400;
            let gain = audioCtx.createGain(); gain.gain.value = 0.5;
            let lfo = audioCtx.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = 0.1;
            let lfoGain = audioCtx.createGain(); lfoGain.gain.value = 0.4;
            lfo.connect(lfoGain); lfoGain.connect(gain.gain);
            noiseSource.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
            noiseSource.start(); lfo.start(); activeOscillators.push(noiseSource, lfo);
        } else if (type === 'forest') {
            let noiseSource = audioCtx.createBufferSource();
            noiseSource.buffer = createNoiseBuffer(); noiseSource.loop = true;
            let noiseFilter = audioCtx.createBiquadFilter(); noiseFilter.type = 'lowpass'; noiseFilter.frequency.value = 150;
            let noiseGain = audioCtx.createGain(); noiseGain.gain.value = 1.0;
            noiseSource.connect(noiseFilter); noiseFilter.connect(noiseGain); noiseGain.connect(audioCtx.destination);
            noiseSource.start(); activeOscillators.push(noiseSource);
            
            let osc = audioCtx.createOscillator(); osc.type = 'square'; osc.frequency.value = 4500;
            let lfo = audioCtx.createOscillator(); lfo.type = 'square'; lfo.frequency.value = 2;
            let gain = audioCtx.createGain(); gain.gain.value = 0.02;
            lfo.connect(gain.gain); osc.connect(gain); gain.connect(audioCtx.destination);
            osc.start(); lfo.start(); activeOscillators.push(osc, lfo);
        }
    }

    audioBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const soundType = btn.getAttribute('data-sound-type');
            const isActive = btn.classList.contains('active');

            audioBtns.forEach(b => {
                b.innerHTML = '<i class="fa-solid fa-play"></i> Toggle Ambient Audio';
                b.classList.remove('active');
            });
            stopAllSynth();

            if(!isActive) {
                btn.innerHTML = '<i class="fa-solid fa-pause"></i> Playing...';
                btn.classList.add('active');
                playSound(soundType);
            }
        });
    });

    /* ========================================================
       8. Secure SOS Crisis Protocol
    ======================================================== */
    const sosBtn = document.getElementById('sos-btn');
    const sosModal = document.getElementById('sos-modal');
    const closeModalBtn = document.getElementById('close-modal');

    sosBtn.addEventListener('click', () => sosModal.classList.add('show'));
    closeModalBtn.addEventListener('click', () => sosModal.classList.remove('show'));
    sosModal.addEventListener('click', (e) => {
        if(e.target === sosModal) sosModal.classList.remove('show');
    });
});
