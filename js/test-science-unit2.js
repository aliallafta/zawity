/* =========================================================
   SCIENCE – Grade 5, Semester One, Unit 2 (الدور الأول)
   ✅ All answers verified against official answer key (answers2.pdf)
   Total: 40 marks across 6 sections
   ========================================================= */

// ---------- Selection handlers ----------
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

// Q3 fruit cards
document.querySelectorAll('#s2q3-options .fruit-option').forEach(opt => {
    opt.addEventListener('click', () => {
        document.querySelectorAll('#s2q3-options .fruit-option').forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        selectedMCQ['s2q3'] = opt.getAttribute('data-val');
    });
});

// Q16 shirts
document.querySelectorAll('#s2q16-options .fruit-option').forEach(opt => {
    opt.addEventListener('click', () => {
        document.querySelectorAll('#s2q16-options .fruit-option').forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        selectedMCQ['s2q16'] = opt.getAttribute('data-val');
    });
});

// Q19 thermometers
document.querySelectorAll('#s2q19-options .fruit-option').forEach(opt => {
    opt.addEventListener('click', () => {
        document.querySelectorAll('#s2q19-options .fruit-option').forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        selectedMCQ['s2q19'] = opt.getAttribute('data-val');
    });
});

// Q6 plant images
document.querySelectorAll('.plant-options img').forEach(img => {
    img.addEventListener('click', () => {
        document.querySelectorAll('.plant-options img').forEach(o => o.classList.remove('selected'));
        img.classList.add('selected');
        selectedMCQ['s2q6'] = img.getAttribute('data-val');
    });
});

// ---------- Normalization ----------
function normalizeValue(v) {
    if (!v) return '';
    const arabicNums = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
    const engNums    = ['0','1','2','3','4','5','6','7','8','9'];
    let s = v.trim();
    for (let i = 0; i < arabicNums.length; i++) {
        s = s.replace(new RegExp(arabicNums[i], 'g'), engNums[i]);
    }
    s = s.replace(/[\u064B-\u0652\u0670]/g, '');
    s = s.replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
    return s.replace(/\s+/g, '').replace(/^ال/, '');
}

// ---------- Checkers ----------
function checkInput(id, correctAnswers) {
    const input = document.getElementById(id);
    if (!input) return false;

    const next = input.nextElementSibling;
    if (next && next.classList.contains('feedback-text')) next.remove();

    const val = normalizeValue(input.value);
    const list = Array.isArray(correctAnswers) ? correctAnswers : [correctAnswers];
    const display = list[0];

    const isCorrect = list.some(ans => {
        const cleanAns = normalizeValue(ans.toString());
        return val === cleanAns || (cleanAns.length >= 3 && val.includes(cleanAns));
    });

    if (isCorrect) {
        input.classList.remove('wrong'); input.classList.add('correct');
        return true;
    } else {
        input.classList.remove('correct'); input.classList.add('wrong');
        if (input.tagName !== 'TEXTAREA') {
            const span = document.createElement('span');
            span.className = 'feedback-text';
            span.innerText = `(الصحيح: ${display})`;
            input.insertAdjacentElement('afterend', span);
        }
        return false;
    }
}

function checkKeywords(id, keywords) {
    const input = document.getElementById(id);
    if (!input) return false;
    const val = normalizeValue(input.value);
    const ok = keywords.some(kw => val.includes(normalizeValue(kw)));
    input.classList.remove('correct','wrong');
    input.classList.add(ok ? 'correct' : 'wrong');
    return ok;
}

function checkMCQ(qId, correctVal) {
    const correctEl = document.querySelector(`[data-q="${qId}"] [data-val="${correctVal}"]`);
    if (correctEl) correctEl.classList.add('correct');

    if (selectedMCQ[qId] === correctVal) return true;

    const selectedEl = document.querySelector(`[data-q="${qId}"] .selected`);
    if (selectedEl) selectedEl.classList.add('wrong');
    return false;
}

function checkSelect(id, correctVals) {
    const select = document.getElementById(id);
    if (!select) return false;

    const next = select.nextElementSibling;
    if (next && next.classList.contains('feedback-text')) next.remove();

    const correctList = Array.isArray(correctVals) ? correctVals : [correctVals];

    if (correctList.includes(select.value)) {
        select.classList.remove('wrong'); select.classList.add('correct');
        return true;
    } else {
        select.classList.remove('correct'); select.classList.add('wrong');
        const correctOption = select.querySelector(`option[value="${correctList[0]}"]`);
        if (correctOption) {
            const span = document.createElement('span');
            span.className = 'feedback-text';
            span.innerText = `(الصحيح: ${correctOption.innerText})`;
            span.style.display = 'block';
            span.style.marginTop = '5px';
            select.insertAdjacentElement('afterend', span);
        }
        return false;
    }
}

function checkRadio(name, correctVal) {
    const radios = document.querySelectorAll(`input[name="${name}"]`);
    let selected = null;
    radios.forEach(r => {
        const td = r.parentElement;
        td.classList.remove('radio-correct', 'radio-wrong');
        if (r.value === correctVal) td.classList.add('radio-correct');
        if (r.checked) selected = r;
    });
    if (selected && selected.value === correctVal) return true;
    if (selected) selected.parentElement.classList.add('radio-wrong');
    return false;
}

function showResult(section, score, total) {
    const banner = document.getElementById('res-' + section);
    if (!banner) return;
    banner.style.display = 'block';
    banner.innerText = `النتيجة: ${score} من أصل ${total}`;
    banner.style.background =
        score === total ? '#2ECC71' :
        score >= total / 2 ? '#F39C12' : '#E74C3C';
    window.scrollTo({ top: 100, behavior: 'smooth' });
}

// ---------- Drawing canvas ----------
function setupFreeCanvas(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const drawBg = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#E8EDF2';
        ctx.lineWidth = 1;
        for (let x = 0; x <= canvas.width; x += 30) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
        }
        for (let y = 0; y <= canvas.height; y += 30) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
        }
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(40, canvas.height - 40); ctx.lineTo(canvas.width - 10, canvas.height - 40); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(40, canvas.height - 40); ctx.lineTo(40, 10); ctx.stroke();
    };
    drawBg();

    let drawing = false;
    const getPos = (e) => {
        const r = canvas.getBoundingClientRect();
        const cx = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
        const cy = (e.touches ? e.touches[0].clientY : e.clientY) - r.top;
        return { x: cx, y: cy };
    };
    const start = (e) => { drawing = true; const p = getPos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); };
    const move = (e) => {
        if (!drawing) return;
        e.preventDefault();
        const p = getPos(e);
        ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = '#4A90E2';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
    };
    const end = () => { drawing = false; };

    canvas.addEventListener('mousedown', start);
    canvas.addEventListener('mousemove', move);
    canvas.addEventListener('mouseup', end);
    canvas.addEventListener('mouseleave', end);
    canvas.addEventListener('touchstart', (e) => { e.preventDefault(); start(e); }, { passive: false });
    canvas.addEventListener('touchmove', (e) => { e.preventDefault(); move(e); }, { passive: false });
    canvas.addEventListener('touchend', end);

    canvas.clearDrawing = function () { drawBg(); };
}

function clearCanvas(id) {
    const c = document.getElementById(id);
    if (c && c.clearDrawing) c.clearDrawing();
}

window.addEventListener('load', () => {
    setupFreeCanvas('canvas-sci2-q12');
});

// ---------- Section checks ----------
function checkSection(section) {
    let score = 0;

    // ============ SECTION 1: Q1–Q3 (4 marks) ============
    if (section === 'sci2-1') {
        let total = 4;

        if (checkMCQ('s2q1', 'a')) score++;                   // لإنتاج نباتات جديدة

        if (checkSelect('s2q2_1', 'protect')) score++;        // يحمي البذرة
        if (checkSelect('s2q2_2', 'connect')) score++;        // يربط البذرة بالثمرة

        if (checkMCQ('s2q3', 'b')) score++;                   // مانجو

        showResult('sci2-1', score, total);
    }

    // ============ SECTION 2: Q4–Q7 (6 marks) ============
    if (section === 'sci2-sec2' || section === 'sci2-2') {
        let total = 6;

        // Q4 — germination order: 2, 3, 1, 4 (all must be correct for the mark)
        let q4correct = 0;
        if (checkInput('s2q4_1', ['2', '٢'])) q4correct++;
        if (checkInput('s2q4_2', ['3', '٣'])) q4correct++;
        if (checkInput('s2q4_3', ['1', '١'])) q4correct++;
        if (checkInput('s2q4_4', ['4', '٤'])) q4correct++;
        if (q4correct === 4) score++;

        // Q5 — 3 T/F (partial credit: 3✓=2, 2✓=1)
        let q5correct = 0;
        if (checkRadio('s2q5a', 'true')) q5correct++;
        if (checkRadio('s2q5b', 'false')) q5correct++;
        if (checkRadio('s2q5c', 'true')) q5correct++;
        if (q5correct === 3) score += 2;
        else if (q5correct === 2) score += 1;

        // Q6 — plant choice (0.5) + why (0.5) = 1 mark total
        if (checkMCQ('s2q6', 'a')) score += 0.5;              // النبات أ (الذابل)
        const whyKw = ['البناء الضوئي', 'الغذاء', 'الضوء', 'الطاقة',
                       'يذبل', 'يضعف', 'ساق', 'قوية', 'أوراق', 'ثابتة', 'ينمو'];
        if (checkKeywords('s2q6_why', whyKw)) score += 0.5;

        // Q7 — 2 stages
        if (checkSelect('s2q7a', 'stored')) score++;          // من الغذاء المخزون
        if (checkSelect('s2q7b', 'sunlight')) score++;        // من ضوء الشمس

        showResult('sci2-sec2', score, total);
    }

    // ============ SECTION 3: Q8–Q12 (10 marks) ============
    if (section === 'sci2-sec3') {
        let total = 10;

        // Q8 — 3 matches (partial: 3✓=2, 2✓=1)
        let q8correct = 0;
        if (checkSelect('s2q8a', 'wind')) q8correct++;        // الشوكية → الرياح
        if (checkSelect('s2q8b', 'explosion')) q8correct++;   // القرن → الانفجار
        if (checkSelect('s2q8c', 'water')) q8correct++;       // جوز الهند → الماء
        if (q8correct === 3) score += 2;
        else if (q8correct === 2) score += 1;

        // Q9-أ — 4 blanks (partial: 4✓=2, 2-3✓=1)
        let q9acorrect = 0;
        if (checkSelect('s2q9a1', 'female')) q9acorrect++;    // أنثوية
        if (checkSelect('s2q9a2', 'carpel')) q9acorrect++;    // كربلة
        if (checkSelect('s2q9b1', 'male')) q9acorrect++;      // ذكرية
        if (checkSelect('s2q9b2', 'stamen')) q9acorrect++;    // سداة
        if (q9acorrect === 4) score += 2;
        else if (q9acorrect >= 2) score += 1;

        // Q9-ب — explanation
        const q9bKw = ['المبيض', 'كربلة', 'ذكرية', 'البويضة', 'لا تحتوي'];
        if (checkKeywords('s2q9b_why', q9bKw)) score++;

        // Q10 — التكاثر
        if (checkMCQ('s2q10', 'a')) score++;

        // Q11 — حبوب اللقاح من ٢ إلى ١
        if (checkMCQ('s2q11', 'd')) score++;

        // Q12-أ — graph values 3 and 7 (1 mark each)
        if (checkInput('s2q12a1', ['3', '٣'])) score++;
        if (checkInput('s2q12a2', ['7', '٧'])) score++;

        // Q12-ب — conclusion
        const q12bKw = ['الحشرات', 'التلقيح', 'الثمار', 'تزيد', 'تساعد', 'المكشوف', 'أكثر'];
        if (checkKeywords('s2q12b', q12bKw)) score++;

        showResult('sci2-sec3', score, total);
    }

    // ============ SECTION 4: Q13–Q14 (4 marks) ============
    if (section === 'sci2-sec4') {
        let total = 4;

        // Q13-أ — يموت
        if (checkMCQ('s2q13a', 'c')) score++;

        // Q13-ب — pollination won't happen
        const q13bKw = ['البتلات', 'الحشرات', 'التلقيح', 'السبلات',
                        'لا تجذب', 'الرياح', 'لن يحدث'];
        if (checkKeywords('s2q13b', q13bKw)) score++;

        // Q14 — 4 cycle stages (partial: 3-4✓=2, 2✓=1)
        let q14correct = 0;
        if (checkSelect('s2q14a', 'disperse')) q14correct++;   // انتشار البذور
        if (checkSelect('s2q14b', 'germinate')) q14correct++;  // الإنبات
        if (checkSelect('s2q14c', 'grow')) q14correct++;       // النمو
        if (checkSelect('s2q14d', 'pollinate')) q14correct++;  // التلقيح والإخصاب
        if (q14correct >= 3) score += 2;
        else if (q14correct === 2) score += 1;

        showResult('sci2-sec4', score, total);
    }

    // ============ SECTION 5: Q15–Q17 (8 marks) ============
    if (section === 'sci2-sec5') {
        let total = 8;

        // Q15-أ — اسم العملية (س) = تبخر
        if (checkMCQ('s2q15a', 'evaporation')) score++;

        // Q15-ب — 3 blanks (partial: 3✓=2, 2✓=1)
        let q15bcorrect = 0;
        if (checkInput('s2q15b1', ['سائلة', 'السائلة'])) q15bcorrect++;
        if (checkInput('s2q15b2', ['غازية', 'الغازية'])) q15bcorrect++;
        if (checkInput('s2q15b3', ['100', '١٠٠'])) q15bcorrect++;
        if (q15bcorrect === 3) score += 2;
        else if (q15bcorrect === 2) score += 1;

        // Q16 — sunny + windy (d)
        if (checkMCQ('s2q16', 'd')) score++;

        // Q17-أ — المذاب والمذيب (2 marks)
        if (checkInput('s2q17a1', ['الملح', 'ملح'])) score++;
        if (checkInput('s2q17a2', ['الماء', 'ماء'])) score++;

        // Q17-ب — explanation
        const q17bKw = ['جزئيات', 'تتحرك', 'بين', 'الماء', 'تختفي', 'صغيرة', 'ذاب'];
        if (checkKeywords('s2q17b', q17bKw)) score++;

        // Q17-ج — evaporation
        if (checkInput('s2q17c', ['التبخير', 'التبخر', 'تبخير', 'تبخر', 'بالتخير'])) score++;

        showResult('sci2-sec5', score, total);
    }

    // ============ SECTION 6: Q18–Q21 (8 marks) ============
    if (section === 'sci2-sec6') {
        let total = 8;

        // Q18 — 3 blanks (partial: 3✓=2, 2✓=1)
        let q18correct = 0;
        if (checkInput('s2q18a', ['يتبخر'])) q18correct++;
        if (checkInput('s2q18b', ['يتكثف'])) q18correct++;
        if (checkInput('s2q18c', ['هطول', 'الهطول'])) q18correct++;
        if (q18correct === 3) score += 2;
        else if (q18correct === 2) score += 1;

        // Q19 — 0°C (a)
        if (checkMCQ('s2q19', 'a')) score++;

        // Q20 — 3 T/F (partial: 3✓=2, 2✓=1)
        let q20correct = 0;
        if (checkRadio('s2q20a', 'true')) q20correct++;       // صلب + حرارة ← سائل = صح
        if (checkRadio('s2q20b', 'false')) q20correct++;      // تفقد جزيئات... = خطأ
        if (checkRadio('s2q20c', 'false')) q20correct++;      // تتشابه جميع المواد = خطأ
        if (q20correct === 3) score += 2;
        else if (q20correct === 2) score += 1;

        // Q21-أ — pattern
        const q21aKw = ['يزيد', 'يتزايد', 'مع الوقت', 'مع مرور', 'يزداد'];
        if (checkKeywords('s2q21a', q21aKw)) score++;

        // Q21-ب — 200 ml
        if (checkInput('s2q21b', ['200', '٢٠٠'])) score++;

        // Q21-ج — 2 dropdowns (partial: both = 1, one = 0.5)
        let q21ccorrect = 0;
        if (checkSelect('s2q21c1', 'decrease')) q21ccorrect++;
        if (checkSelect('s2q21c2', 'increase')) q21ccorrect++;
        if (q21ccorrect === 2) score++;
        else if (q21ccorrect === 1) score += 0.5;

        showResult('sci2-sec6', score, total);
    }
}
