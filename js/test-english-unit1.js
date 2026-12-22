/* =========================================================
   ENGLISH – Grade 5, Semester One, Unit 1
   Answers taken from the official Marking Guide (pages 9–12)
   ========================================================= */

// ---------- Correct answers ----------
const ENG_ANSWERS = {
    // Listening 1
    e1q1: 'D', e1q2: 'A', e1q3: 'B', e1q4: 'C', e1q5: 'F',
    // Listening 2
    e2q6: 'gift', e2q7: 'jeweller', e2q8: 'nine', e2q9: 'teddy', e2q10: 'icecream',
    // Vocabulary
    e3q1: 'hair', e3q2: 'experiment', e3q3: 'keyboard', e3q4: 'satellite', e3q5: 'gift',
    // Grammar
    e4q6: 'at', e4q7: 'didnt', e4q8: 'which', e4q9: 'how', e4q10: 'shorter',
    // Reading 1
    e5q1: 'B', e5q2: 'A', e5q3: 'E', e5q4: 'D', e5q5: 'C',
    // Reading 2
    e6q6: 'true', e6q7: 'false', e6q8: 'false', e6q9: 'false', e6q10: 'true'
};

// ---------- Selection handling ----------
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

// ---------- MCQ grading ----------
function checkMCQ(qId) {
    const correctVal = ENG_ANSWERS[qId];
    const correctEl = document.querySelector(`[data-q="${qId}"] [data-val="${correctVal}"]`);
    if (correctEl) correctEl.classList.add('correct');

    if (selectedMCQ[qId] === correctVal) return true;

    const selectedEl = document.querySelector(`[data-q="${qId}"] .selected`);
    if (selectedEl) selectedEl.classList.add('wrong');
    return false;
}

// ---------- Result banner ----------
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

// ---------- Word counter (Writing) ----------
function updateWordCount(textareaId, counterId) {
    const ta = document.getElementById(textareaId);
    const counter = document.getElementById(counterId);
    if (!ta || !counter) return 0;

    const words = ta.value.trim().split(/\s+/).filter(w => w.length > 0).length;
    counter.innerText = `Word count: ${words} (minimum 40)`;
    counter.classList.toggle('ok', words >= 40);
    return words;
}

// Live update while typing
window.addEventListener('load', () => {
    const w1 = document.getElementById('eng-w1');
    const w2 = document.getElementById('eng-w2');
    if (w1) w1.addEventListener('input', () => updateWordCount('eng-w1', 'wc-w1'));
    if (w2) w2.addEventListener('input', () => updateWordCount('eng-w2', 'wc-w2'));
});

// ---------- Section checkers ----------
function checkSection(section) {
    let score = 0;

    if (section === 'eng-1') {
        ['e1q1','e1q2','e1q3','e1q4','e1q5'].forEach(q => { if (checkMCQ(q)) score++; });
        showResult('eng-1', score, 5);
    }

    if (section === 'eng-2') {
        ['e2q6','e2q7','e2q8','e2q9','e2q10'].forEach(q => { if (checkMCQ(q)) score++; });
        showResult('eng-2', score, 5);
    }

    if (section === 'eng-3') {
        ['e3q1','e3q2','e3q3','e3q4','e3q5'].forEach(q => { if (checkMCQ(q)) score++; });
        showResult('eng-3', score, 5);
    }

    if (section === 'eng-4') {
        ['e4q6','e4q7','e4q8','e4q9','e4q10'].forEach(q => { if (checkMCQ(q)) score++; });
        showResult('eng-4', score, 5);
    }

    if (section === 'eng-5') {
        ['e5q1','e5q2','e5q3','e5q4','e5q5'].forEach(q => { if (checkMCQ(q)) score++; });
        showResult('eng-5', score, 5);
    }

    if (section === 'eng-6') {
        ['e6q6','e6q7','e6q8','e6q9','e6q10'].forEach(q => { if (checkMCQ(q)) score++; });
        showResult('eng-6', score, 5);
    }

    if (section === 'eng-7') {
        // Self-assessed writing
        updateWordCount('eng-w1', 'wc-w1');
        updateWordCount('eng-w2', 'wc-w2');

        const g1 = document.querySelector('input[name="sgw1"]:checked');
        const g2 = document.querySelector('input[name="sgw2"]:checked');

        if (g1) score += parseInt(g1.value, 10);
        if (g2) score += parseInt(g2.value, 10);

        showResult('eng-7', score, 10);
    }
}