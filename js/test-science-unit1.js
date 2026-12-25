// ================= MCQ SELECTION =================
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

// ================= HELPERS =================
function normalizeValue(v) {
    return v.trim().replace(/\s+/g, '').replace(/^ال/, '');
}

function checkInput(id, correctAnswers) {
    const input = document.getElementById(id);
    if (!input) return false;

    const nextSibling = input.nextElementSibling;
    if (nextSibling && nextSibling.classList.contains('feedback-text')) nextSibling.remove();

    const val = normalizeValue(input.value);
    let isCorrect = false;
    let displayAnswer = Array.isArray(correctAnswers) ? correctAnswers[0] : correctAnswers;

    if (Array.isArray(correctAnswers)) {
        isCorrect = correctAnswers.some(ans => {
            const cleanAns = normalizeValue(ans.toString());
            return val === cleanAns || (cleanAns.length >= 3 && val.includes(cleanAns));
        });
    } else {
        isCorrect = val === normalizeValue(correctAnswers.toString());
    }

    if (isCorrect) {
        input.classList.remove('wrong'); input.classList.add('correct');
        return true;
    } else {
        input.classList.remove('correct'); input.classList.add('wrong');
        if (input.tagName !== 'TEXTAREA') {
            const span = document.createElement('span');
            span.className = 'feedback-text';
            span.innerText = `(الصحيح: ${displayAnswer})`;
            input.insertAdjacentElement('afterend', span);
        }
        return false;
    }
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

    const nextSibling = select.nextElementSibling;
    if (nextSibling && nextSibling.classList.contains('feedback-text')) nextSibling.remove();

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

function showResult(section, score, total) {
    const banner = document.getElementById('res-' + section);
    banner.style.display = 'block';
    banner.innerText = `النتيجة: ${score} من أصل ${total}`;
    if (score === total) banner.style.background = '#2ECC71';
    else if (score >= total / 2) banner.style.background = '#F39C12';
    else banner.style.background = '#E74C3C';
    window.scrollTo({ top: 100, behavior: 'smooth' });
}

// ================= FREE DRAWING CANVAS =================
function setupFreeCanvas(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const drawBg = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#E8EDF2';
        ctx.lineWidth = 1;
        for (let x = 0; x <= canvas.width; x += 25) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
        }
        for (let y = 0; y <= canvas.height; y += 25) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
        }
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
    setupFreeCanvas('canvas-sci-q4');
    setupFreeCanvas('canvas-sci-q11');
});

// ================= SECTION CHECKS =================
function checkSection(section) {
    let score = 0;

    if (section === 'sci-1') {
        let total = 10;
        if (checkMCQ('s1q1', 'c')) score++; // البذرة

        let a1 = checkSelect('s1q2_1', 'qishra');
        let a2 = checkSelect('s1q2_2', 'famil');
        let a3 = checkSelect('s1q2_3', 'ghitha');
        let a4 = checkSelect('s1q2_4', 'janeen');
        if (a1 && a2 && a3 && a4) score++;

        if (checkMCQ('s1q3a', 'd')) score++; // الماء والدفء

        // Q3b official: متص البذرة الماء وتنفع
        if (checkInput('s1q3b', [
            'متص البذرة الماء', 'امتصت الماء', 'تنتفخ', 'انتفخت',
            'تمتص الماء', 'امتصاص الماء', 'ينشق', 'يظهر الجذر'
        ])) score++;

        // Q3c official: للاتصاص الماء من التربة واستمرار الإنبات والنمو / تثبيت النبتة
        if (checkInput('s1q3c', [
            'امتصاص الماء', 'الاتصاص', 'استمرار عملية الإنبات',
            'تثبيت النبتة', 'تثبيت', 'النمو'
        ])) score++;

        if (checkInput('s1q4a', 15)) score++;
        if (checkMCQ('s1q4b', 'c')) score++; // CORRECTED: official answer is D
        if (checkInput('s1q4c', 5)) score++;

        // Q5 official: لتنمو جيداً أو لصنع الغذاء بداخل أوراقها
        if (checkInput('s1q5', [
            'لتنمو', 'تنمو جيدا', 'صنع الغذاء', 'الغذاء',
            'البناء الضوئي', 'الأكسجين'
        ])) score++;

        if (checkMCQ('s1q6', 'd')) score++; // تساعد على التكاثر

        showResult('sci-1', score, total);
    }

    if (section === 'sci-2') {
        let total = 5;

        let b1 = checkSelect('s2q7_1', 'animal'); // الحيوانات أو الإنسان
        let b2 = checkSelect('s2q7_2', 'wind');   // الرياح
        if (b1 && b2) score++;

        // Q8 official: لأن البذور ستحصل على الضوء والماء والمساحة للنمو
        if (checkInput('s2q8', [
            'الضوء', 'الماء', 'المساحة', 'المنافسة', 'بعيدا'
        ])) score++;

        if (checkMCQ('s2q9a', 'true')) score++;
        if (checkMCQ('s2q9b', 'true')) score++;
        if (checkMCQ('s2q9c', 'false')) score++;

        showResult('sci-2', score, total);
    }

    if (section === 'sci-3') {
        let total = 5;

        if (checkMCQ('s3q10', 'd')) score++; // متك وخيط

        // Q11b official: سيقل تلقيح الأزهار / يؤثر على تكاثر النباتات / يقل إنتاج الثمار
        if (checkInput('s3q11b', [
            'يقل التلقيح', 'تلقيح الأزهار', 'تكاثر النباتات',
            'إنتاج الثمار', 'الثمار', 'التلقيح'
        ])) score++;

        if (checkMCQ('s3q12a', 'a')) score++; // زاهية وتنتج رحيق

        // Q12b official: تحول إلى ثمرة
        if (checkInput('s3q12b', [
            'تحول إلى ثمرة', 'ثمرة', 'المبيض'
        ])) score++;

        let c1 = checkSelect('s3q13_1', 'talqeeh');
        let c2 = checkSelect('s3q13_2', 'inbat');
        let c3 = checkSelect('s3q13_3', 'numuw');
        if (c1 && c2 && c3) score++;

        showResult('sci-3', score, total);
    }

    if (section === 'sci-4') {
        let total = 16;

        if (checkMCQ('s4q14', 'd')) score++; // مشمس وعاصف

        // Q15 official: تكسب جزيئات الماء في العرق طاقة حرارية فتبرد البشرة
        if (checkInput('s4q15', [
            'العرق', 'تبخر', 'التبخر', 'طاقة حرارية',
            'تبرد البشرة', 'التبريد', 'الحرارة'
        ])) score++;

        if (checkMCQ('s4q16a', 'a')) score++; // تبخر
        if (checkInput('s4q16b', [
            'بخار الماء', 'الهواء', 'البارد'
        ])) score++;

        let q17a1 = checkInput('s4q17a1', ['الملح', 'ملح']);
        let q17a2 = checkInput('s4q17a2', ['الماء', 'ماء']);
        if (q17a1 && q17a2) score++;

        let q17b1 = checkInput('s4q17b1', [
            'يتبخر', 'تبخر', 'يتحول إلى غاز', 'يتحول إلى بخار'
        ]);
        let q17b2 = checkInput('s4q17b2', [
            'يبقى', 'يترسب', 'يتبلور', 'بلورات', 'لا يتبخر', 'يتكون الملح'
        ]);
        if (q17b1 && q17b2) score++;

        if (checkMCQ('s4q18', 'a')) score++; // الوعاء (١)
        if (checkInput('s4q18b', [
            'مساحة السطح', 'السطح', 'أكبر', 'أوسع'
        ])) score++;

        if (checkMCQ('s4q19a', 'c')) score++; // 100

        let d1 = checkSelect('s4q19b1', 'gain');
        let d2 = checkSelect('s4q19b2', ['tabakhur']);
        let d3 = checkSelect('s4q19b3', 'gain');
        if (d1 && d2 && d3) score++;

        // ===== Q20: دورة الماء =====
        // Official: condensation -> ٢ ; needs heat -> ١ ; rain/snow -> ٣
        let q20_1 = checkInput('s4q20_1', ['٢', '2']);
        let q20_2 = checkInput('s4q20_2', ['١', '1']);
        let q20_3 = checkInput('s4q20_3', ['٣', '3']);

        let q20Correct = 0;
        if (q20_1) q20Correct++;
        if (q20_2) q20Correct++;
        if (q20_3) q20Correct++;

        // Official scoring: 3 correct = 2 marks, 2 correct = 1 mark, else 0
        if (q20Correct === 3) score += 2;
        else if (q20Correct === 2) score += 1;

        // ===== Q21: تغيرات الحالة =====
        // Official: أ. غاز ; ب. صلب
        if (checkInput('s4q21a', ['غاز', 'الغاز'])) score++;
        if (checkInput('s4q21b1', ['صلب', 'الصلب'])) score++;

        // Optional second blank in 21-b: solid + heat -> liquid
        const b2 = document.getElementById('s4q21b2');
        if (b2) {
            checkInput('s4q21b2', ['سائل', 'السائل']);
            // Not added to score because official key only lists "صلب"
        }

        showResult('sci-4', score, total);
    }
}
