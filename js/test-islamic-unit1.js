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

function toggleAnswer(id) {
    const el = document.getElementById(id);
    if (el) {
        el.style.display = (el.style.display === 'block') ? 'none' : 'block';
    }
}

// ================= SECTION CHECKS =================
function checkSection(section) {
    let score = 0;

    if (section === 'is-1') {
        let total = 8;

        // Self-assessment Q1-a
        const sg1a = document.querySelector('input[name="sg1a"]:checked');
        if (sg1a) score += parseInt(sg1a.value);

        // Self-assessment Q1-b
        const sg1b = document.querySelector('input[name="sg1b"]:checked');
        if (sg1b) score += parseInt(sg1b.value);

        showResult('is-1', score, total);
    }

    if (section === 'is-2') {
        let total = 12;

        if (checkInput('is2q3', ['الإظهار الشفوي', 'اظهار شفوي'])) score++;

        if (checkMCQ('is2q4a', 'a')) score++;
        if (checkMCQ('is2q4b', 'd')) score++;
        if (checkMCQ('is2q4c', 'a')) score++;

        if (checkInput('is2q5a', ['البراق'])) score++;
        if (checkInput('is2q5b', ['التعاون'])) score++;
        if (checkInput('is2q5c', ['الأمانة', 'الامانة'])) score++;
        if (checkInput('is2q5d', ['غير جائز', 'حرام', 'غير جائزة', 'محرم'])) score++;

        if (checkMCQ('is2q6a', 'true')) score++;
        if (checkMCQ('is2q6b', 'false')) score++;
        if (checkInput('is2q6b_correct', ['السكينة', 'الطمأنينة', 'الراحة'])) score++;
        if (checkMCQ('is2q6c', 'false')) score++;
        if (checkInput('is2q6c_correct', ['أربع', 'اربعة', 'أربع ركعات', '4'])) score++;
        if (checkMCQ('is2q6d', 'true')) score++;

        showResult('is-2', score, total);
    }

    if (section === 'is-3') {
        let total = 6;

        if (checkInput('is3q7', ['التحسين', 'الإتقان', 'التحسين والإتقان'])) score++;

        let a = checkInput('is3q8a', ['القيام', 'الركوع', 'السجود', 'الجلوس للتشهد', 'التشهد', 'القراءة']);
        let b = checkInput('is3q8b', ['القيام', 'الركوع', 'السجود', 'الجلوس للتشهد', 'التشهد', 'القراءة']);
        // Ensure both are valid but not the same
        const v1 = normalizeValue(document.getElementById('is3q8a').value);
        const v2 = normalizeValue(document.getElementById('is3q8b').value);
        if (a && b && v1 !== v2) {
            score += 2;
        } else if (a || b) {
            score += 1;
        }

        if (checkInput('is3q9', ['شجاعتها', 'شجاعة', 'قوة إيمانها'])) score++;

        if (checkInput('is3q10', ['الجنين', 'رحم', 'مدة الحمل', 'وقتا معلوما', 'محدد'])) score++;

        showResult('is-3', score, total);
    }

    if (section === 'is-4') {
        let total = 7;

        if (checkInput('is4q11', ['بتمهل', 'تدبر', 'بيان', 'التجويد', 'ترتيل', 'تمهل'])) score++;

        if (checkInput('is4q12a', ['بوجه بشوش', 'بشوش', 'أبتسم', 'ابتسم', 'ضحكة'])) score++;
        if (checkInput('is4q12b', ['الراحة', 'السرور', 'الغضب', 'العلاقة', 'ابتسم', 'صدقة'])) score++;

        if (checkInput('is4q13a', ['أرفع يدي', 'ارفع يدي', 'أستأذن', 'استأذن', 'رفع اليد', 'اليد'])) score++;
        if (checkInput('is4q13b', ['أسامحه', 'أسامح', 'أعفو', 'أصفح', 'أدعو له', 'أصبر', 'الهداية'])) score++;
        if (checkInput('is4q13c', ['ركعتين', 'أقصر', 'اقصر', 'أجمع', 'الظهر ركعتين', 'قصر الصلاة'])) score++;

        showResult('is-4', score, total);
    }

    if (section === 'is-5') {
        let total = 7;

        // Q14: 4 dropdowns (2 marks total, half mark each)
        let q14correct = 0;
        if (checkSelect('is5q14a', 'sharia')) q14correct++;
        if (checkSelect('is5q14b', 'tib')) q14correct++;
        if (checkSelect('is5q14c', 'handasa')) q14correct++;
        if (checkSelect('is5q14d', 'mihania')) q14correct++;
        if (q14correct === 4) score += 2;
        else if (q14correct >= 2) score += 1;

        // Q15 (2 marks total)
        if (checkInput('is5q15a', ['رفع الجبهة', 'الجبهة والأنف', 'الأنف', 'رفع الرأس', 'لم يسجد على الجبهة', 'عدم السجود على الجبهة'])) score++;
        if (checkInput('is5q15b', ['السجود على الجبهة والأنف', 'الجبهة والأنف', 'الأنف مع الجبهة', 'يضع جبهته وأنفه على الأرض'])) score++;

        // Q16 (3 marks)
        if (checkInput('is5q16a', ['الثقة بالنفس', 'الثقة', 'ثقة'])) score++;

        let b1 = checkInput('is5q16b1', ['الإيمان', 'الايمان', 'المعرفة', 'البحث', 'العمل', 'التفاؤل', 'ترك الكسل']);
        let b2 = checkInput('is5q16b2', ['الإيمان', 'الايمان', 'المعرفة', 'البحث', 'العمل', 'التفاؤل', 'ترك الكسل']);
        const b1v = normalizeValue(document.getElementById('is5q16b1').value);
        const b2v = normalizeValue(document.getElementById('is5q16b2').value);
        if (b1 && b2 && b1v !== b2v) {
            score += 2;
        } else if (b1 || b2) {
            score += 1;
        }

        showResult('is-5', score, total);
    }
}