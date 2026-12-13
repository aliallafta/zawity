// MCQ Selection Logic
let selectedMCQ = {};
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

// Drawing Grid Logic
const gridBoard = document.getElementById('drawing-grid');
let isDrawing = false;
const drawnCells = new Set();

if (gridBoard) {
    for (let i = 0; i < 100; i++) {
        const cell = document.createElement('div');
        cell.classList.add('grid-cell');
        cell.dataset.index = i;
        
        cell.addEventListener('mousedown', () => { isDrawing = true; toggleCell(cell); });
        cell.addEventListener('mouseenter', () => { if (isDrawing) toggleCell(cell); });
        cell.addEventListener('mouseup', () => { isDrawing = false; });
        cell.addEventListener('mouseleave', () => { isDrawing = false; });
        
        cell.addEventListener('touchstart', (e) => { e.preventDefault(); isDrawing = true; toggleCell(cell); });
        cell.addEventListener('touchmove', (e) => {
            e.preventDefault();
            if (!isDrawing) return;
            const touch = e.touches[0];
            const element = document.elementFromPoint(touch.clientX, touch.clientY);
            if (element && element.classList.contains('grid-cell')) toggleCell(element);
        });
        cell.addEventListener('touchend', () => { isDrawing = false; });

        gridBoard.appendChild(cell);
    }
    document.addEventListener('mouseup', () => { isDrawing = false; });
}

function toggleCell(cell) {
    if (cell.classList.contains('painted')) {
        cell.classList.remove('painted');
        drawnCells.delete(cell.dataset.index);
    } else {
        cell.classList.add('painted');
        drawnCells.add(cell.dataset.index);
    }
    document.getElementById('drawn-area').innerText = drawnCells.size;
}

// Answer Checking Helper Functions
function checkInput(id, correctAnswer, isNumeric = true, allowAlt = false) {
    const input = document.getElementById(id);
    let val = input.value;
    let isCorrect = false;

    if (isNumeric) {
        val = normalizeText(val); // Uses function from utils.js
        if (val === correctAnswer) isCorrect = true;
        if (allowAlt && val === allowAlt) isCorrect = true;
    } else {
        let cleanVal = val.replace(/\s+/g, '').replace(/^ال/, '');
        let cleanAns = correctAnswer.replace(/\s+/g, '').replace(/^ال/, '');
        isCorrect = (cleanVal === cleanAns);
    }

    if (isCorrect) {
        input.classList.remove('wrong'); input.classList.add('correct');
        return true;
    } else {
        input.classList.remove('correct'); input.classList.add('wrong');
        return false;
    }
}

function checkMCQ(qId, correctVal) {
    const correctEl = document.querySelector(`[data-q="${qId}"] [data-val="${correctVal}"]`);
    if (correctEl) correctEl.classList.add('correct');
    
    if (selectedMCQ[qId] === correctVal) {
        return true;
    } else {
        const selectedEl = document.querySelector(`[data-q="${qId}"] .selected`);
        if (selectedEl) selectedEl.classList.add('wrong');
        return false;
    }
}

function showResult(section, score, total) {
    const banner = document.getElementById('res-' + section);
    banner.style.display = 'block';
    banner.innerText = `النتيجة: ${score} من أصل ${total}`;
    if (score === total) banner.style.background = '#2ECC71';
    else if (score >= total / 2) banner.style.background = '#F39C12';
    else banner.style.background = '#E74C3C';
    window.scrollTo({ top: 100, behavior: 'smooth' });
}

// Section Checkers
function checkSection(section) {
    let score = 0;

    if (section === 'mass') {
        let total = 12;
        if(checkInput('m1', 4.2)) score++;
        if(checkInput('m2_1', "الطماطم", false) && checkInput('m2_2', "الملفوف", false) && checkInput('m2_3', "الخيار", false)) score++;
        if(checkInput('m3', 1600)) score++;
        if(checkMCQ('m4', '1400')) score++;
        if(checkInput('m5', 827)) score++;
        if(checkInput('m6', 5)) score++;
        if(checkInput('m7', 25)) score++;
        if(checkInput('m8_1', 3215) && checkInput('m8_2', 3324) && checkInput('m8_3', 4400)) score++;
        if(checkInput('m9a', 0.4) && checkInput('m9b', 1500)) score++;
        if(checkMCQ('m10', '2.35')) score++;
        if(checkInput('m11', 500)) score++;
        if(checkMCQ('m12', '3000')) score++;
        showResult('mass', score, total);
    }

    if (section === 'time') {
        let total = 7;
        if(checkInput('t1', "1:30", false)) score++;
        if(checkInput('t2', "16:30", false) || checkInput('t2', "4:30", false)) score++;
        if(checkInput('t3', "07:10", false)) score++;
        if(checkMCQ('t4', '6')) score++;
        if(checkInput('t5a', "7:35", false) && checkInput('t5b', "2:00", false)) score++;
        if(checkMCQ('t6', 'no')) score++;
        if(checkInput('t7', "15:55", false)) score++;
        showResult('time', score, total);
    }

    if (section === 'timetables') {
        let total = 11;
        if(checkInput('tt1_h', 1) && checkInput('tt1_m', 30)) score++;
        if(checkInput('tt2', "9:45", false)) score++;
        if(checkInput('tt3', "12:05", false)) score++;
        if(checkInput('tt4_h', 1) && checkInput('tt4_m', 30)) score++;
        if(checkInput('tt5', "13:36", false)) score++;
        if(checkInput('tt6', 50)) score++;
        if(checkInput('tt7', "12:15", false)) score++;
        if(checkInput('tt8_w', 3) && checkInput('tt8_d', 6)) score++;
        if(checkInput('tt9_h', 2) && checkInput('tt9_m', 21)) score++;
        if(checkInput('tt10_h', 1) && checkInput('tt10_m', 6)) score++;
        if(checkInput('tt11', "5:30", false)) score++;
        showResult('timetables', score, total);
    }

    if (section === 'area') {
        let total = 7;
        if(checkInput('a1', 20)) score++;
        if(checkInput('a2', 60)) score++;
        if(checkInput('a3', 56)) score++;
        if(checkMCQ('a4', 'no')) score++;
        if(checkInput('a5_col', 4)) score++;
        if(checkInput('a6_l', 9) && checkInput('a6_w', 4)) score++;
        
        if (drawnCells.size === 10) {
            score++;
            gridBoard.style.border = "3px solid #2ECC71";
        } else {
            gridBoard.style.border = "3px solid #E74C3C";
        }
        showResult('area', score, total);
    }
}