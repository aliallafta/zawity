/* =========================================================
   ENGLISH – Grade 5, Semester One, Afternoon Session (Unit 2)
   Answers from official Marking Guide pages 10–12
   Listening answers NOT in the marking guide → self-assessed.
   ========================================================= */

const ENG2_ANSWERS = {
    // Listening 1 – NO OFFICIAL ANSWERS (self-assessed)
    // Listening 2 – NO OFFICIAL ANSWERS (self-assessed)
    // Vocabulary
    e2u3q1: 'keyboard', e2u3q2: 'planet', e2u3q3: 'astronaut',
    e2u3q4: 'wallet', e2u3q5: 'robot',
    // Grammar
    e2u4q6: 'than', e2u4q7: 'wrote', e2u4q8: 'which',
    e2u4q9: 'goodat', e2u4q10: 'did',
    // Reading 1
    e2u5q1: 'D', e2u5q2: 'A', e2u5q3: 'E', e2u5q4: 'B', e2u5q5: 'C',
    // Reading 2
    e2u6q6: 'false', e2u6q7: 'true', e2u6q8: 'true',
    e2u6q9: 'false', e2u6q10: 'true'
};

// ---------- Selection ----------
const selectedMCQ = {};
document.querySelectorAll('.options-group').forEach(group => {
    const qId = group.getAttribute('data-q');
    group.querySelectorAll('.mcq-option').forEach(opt => {
        opt.addEventListener('click', () => {
            group.querySelectorAll('.mcq-option').forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
            selectedMCQ[qId] = opt.getAttribute('data-val');
        });
    });
});

// ---------- Auto MCQ check ----------
function checkMCQ(qId) {
    const correctVal = ENG2_ANSWERS[qId];
    if (!correctVal) return false; // no answer key

    const correctEl = document.querySelector(`[data-q="${qId}"] [data-val="${correctVal}"]`);
    if (correctEl) correctEl.classList.add('correct');

    if (selectedMCQ[qId] === correctVal) return true;

    const selectedEl = document.querySelector(`[data-q="${qId}"] .selected`);
    if (selectedEl) selectedEl.classList.add('wrong');
    return false;
}

function showResult(section, score, total) {
    const banner = document.getElementById('res-' + section);
    if (!banner) return;
    banner.style.display = 'block';
    banner.innerText = `Score: ${score} / ${total}`;
    banner.style.background =
        score === total ? '#2ECC71' :
        score >= total / 2 ? '#F39C12' : '#E74C3C';
    window.scrollTo({ top: 100, behavior: 'smooth' });
}

// ---------- Word count ----------
function updateWordCount(textareaId, counterId) {
    const ta = document.getElementById(textareaId);
    const counter = document.getElementById(counterId);
    if (!ta || !counter) return 0;

    const words = ta.value.trim().split(/\s+/).filter(w => w.length > 0).length;
    counter.innerText = `Word count: ${words} (minimum 40)`;
    counter.classList.toggle('ok', words >= 40);
    return words;
}

window.addEventListener('load', () => {
    const w1 = document.getElementById('eng2-w1');
    const w2 = document.getElementById('eng2-w2');
    if (w1) w1.addEventListener('input', () => updateWordCount('eng2-w1', 'wc-e2w1'));
    if (w2) w2.addEventListener('input', () => updateWordCount('eng2-w2', 'wc-e2w2'));
});

// ---------- Audio segments ----------
// Single MP3 contains both listenings. Adjust the numbers to match your file.
const AUDIO_SEGMENTS = {
    'audio-eng2-1': { start: 0,   end: 120 },   // Listening 1: 0s → 120s (2:00)
    'audio-eng2-2': { start: 120, end: null }   // Listening 2: 120s → end
};

function setupAudioSegment(audioId, segment) {
    const audio = document.getElementById(audioId);
    if (!audio) return;

    audio.addEventListener('loadedmetadata', () => {
        audio.currentTime = segment.start;
    });

    audio.addEventListener('play', () => {
        const t = audio.currentTime;
        if (t < segment.start || (segment.end !== null && t >= segment.end)) {
            audio.currentTime = segment.start;
        }
    });

    if (segment.end !== null) {
        audio.addEventListener('timeupdate', () => {
            if (audio.currentTime >= segment.end) audio.pause();
        });
    }
}

window.addEventListener('load', () => {
    Object.entries(AUDIO_SEGMENTS).forEach(([id, seg]) => setupAudioSegment(id, seg));
});

// ---------- Sections ----------
function checkSection(section) {

    // LISTENING 1 — self-assessed
    if (section === 'eng2-1') {
        const g = document.querySelector('input[name="sge2l1"]:checked');
        const score = g ? parseInt(g.value, 10) : 0;
        showResult('eng2-1', score, 5);
    }

    // LISTENING 2 — self-assessed
    if (section === 'eng2-2') {
        const g = document.querySelector('input[name="sge2l2"]:checked');
        const score = g ? parseInt(g.value, 10) : 0;
        showResult('eng2-2', score, 5);
    }

    // VOCABULARY — auto
    if (section === 'eng2-3') {
        let score = 0;
        ['e2u3q1','e2u3q2','e2u3q3','e2u3q4','e2u3q5'].forEach(q => {
            if (checkMCQ(q)) score++;
        });
        showResult('eng2-3', score, 5);
    }

    // GRAMMAR — auto
    if (section === 'eng2-4') {
        let score = 0;
        ['e2u4q6','e2u4q7','e2u4q8','e2u4q9','e2u4q10'].forEach(q => {
            if (checkMCQ(q)) score++;
        });
        showResult('eng2-4', score, 5);
    }

    // READING 1 — auto
    if (section === 'eng2-5') {
        let score = 0;
        ['e2u5q1','e2u5q2','e2u5q3','e2u5q4','e2u5q5'].forEach(q => {
            if (checkMCQ(q)) score++;
        });
        showResult('eng2-5', score, 5);
    }

    // READING 2 — auto
    if (section === 'eng2-6') {
        let score = 0;
        ['e2u6q6','e2u6q7','e2u6q8','e2u6q9','e2u6q10'].forEach(q => {
            if (checkMCQ(q)) score++;
        });
        showResult('eng2-6', score, 5);
    }

    // WRITING — self-assessed
    if (section === 'eng2-7') {
        updateWordCount('eng2-w1', 'wc-e2w1');
        updateWordCount('eng2-w2', 'wc-e2w2');

        let score = 0;
        const g1 = document.querySelector('input[name="sge2w1"]:checked');
        const g2 = document.querySelector('input[name="sge2w2"]:checked');
        if (g1) score += parseInt(g1.value, 10);
        if (g2) score += parseInt(g2.value, 10);
        showResult('eng2-7', score, 10);
    }
}