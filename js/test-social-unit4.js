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
        input.classList.remove('wrong');
        input.classList.add('correct');
        return true;
    } else {
        input.classList.remove('correct');
        input.classList.add('wrong');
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

function checkSelect(id, correctVal) {
    const select = document.getElementById(id);
    if (!select) return false;

    const nextSibling = select.nextElementSibling;
    if (nextSibling && nextSibling.classList.contains('feedback-text')) nextSibling.remove();

    if (select.value === correctVal) {
        select.classList.remove('wrong');
        select.classList.add('correct');
        return true;
    } else {
        select.classList.remove('correct');
        select.classList.add('wrong');
        const correctOption = select.querySelector(`option[value="${correctVal}"]`);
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

function checkResourceSet(ids, validAnswers) {
    let values = ids.map(id => normalizeValue(document.getElementById(id).value));
    let validNormalized = validAnswers.map(v => normalizeValue(v));

    let allValid = values.every(v => validNormalized.includes(v));
    let unique = new Set(values).size === ids.length;

    ids.forEach((id, index) => {
        const input = document.getElementById(id);
        const ok = validNormalized.includes(values[index]) && unique;
        input.classList.remove('correct', 'wrong');
        input.classList.add(ok ? 'correct' : 'wrong');
    });

    return allValid && unique;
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

// ================= SECTION CHECKS =================
function checkSection(section) {
    let score = 0;

    if (section === 'u4-1') {
        let total = 12;
        if (checkMCQ('u4q1', 'a')) score++;
        if (checkMCQ('u4q2', 'a')) score++;
        if (checkMCQ('u4q3', 'd')) score++;
        if (checkMCQ('u4q4', 'b')) score++;
        if (checkMCQ('u4q5', 'd')) score++;
        if (checkMCQ('u4q6', 'c')) score++;
        if (checkMCQ('u4q7', 'c')) score++;
        if (checkMCQ('u4q8', 'b')) score++;
        if (checkMCQ('u4q9', 'c')) score++;
        if (checkMCQ('u4q10', 'a')) score++;
        if (checkMCQ('u4q11', 'c')) score++;
        if (checkMCQ('u4q12', 'a')) score++;
        showResult('u4-1', score, total);
    }

    if (section === 'u4-2') {
        let total = 8;
        if (checkInput('u4_2_1', ['الموارد غير المتجددة', 'موارد غير متجددة'])) score++;
        if (checkInput('u4_2_2', ['الكتب السماوية', 'كتب سماوية'])) score++;
        if (checkInput('u4_2_3', ['الحقوق', 'حقوق'])) score++;

        if (checkInput('u4_2_4', ['الدفاع عن النفس', 'رد العدوان', 'نشر الإسلام', 'حماية الدولة', 'الدفاع'])) score++;
        if (checkInput('u4_2_5', ['لقربه من الشمس', 'قربه من الشمس', 'القرب من الشمس', 'لأنه قريب من الشمس'])) score++;

        // Flexible answers for the power station image
        if (checkInput('u4_2_6a', ['الطاقة الشمسية', 'طاقة الشمس', 'الشمس', 'طاقة الرياح', 'الرياح'])) score++;
        if (checkInput('u4_2_6b', ['2022', '2021', '2020', '2019'])) score++;
        if (checkInput('u4_2_6c', ['الظاهرة', 'ظفار', 'محافظة الظاهرة', 'محافظة ظفار'])) score++;

        showResult('u4-2', score, total);
    }

    if (section === 'u4-3') {
        let total = 11;
        if (checkInput('u4_3_1a', ['الغلاف المائي', 'المائي', 'الغلاف الصخري', 'الصخري'])) score++;
        if (checkInput('u4_3_1b', ['المياه', 'الماء', 'التربة'])) score++;
        if (checkMCQ('u4q3c', 'renew')) score++;

        if (checkInput('u4_3_2a', ['القتال', 'الجهاد', 'الدفاع', 'قتال'])) score++;
        if (checkInput('u4_3_2b', ['النصر', 'نصرهم', 'وإن الله لنصرهم'])) score++;

        if (checkResourceSet(['u4_3_ren1', 'u4_3_ren2', 'u4_3_ren3'], ['الحيوانات', 'الرياح', 'المياه'])) score++;
        if (checkResourceSet(['u4_3_non1', 'u4_3_non2', 'u4_3_non3'], ['النفط', 'الغاز الطبيعي', 'الفحم'])) score++;

        showResult('u4-3', score, total);
    }

    if (section === 'u4-4') {
        let total = 10;
        if (checkInput('u4_4_1a', ['البريمي', 'توام', 'تؤام'])) score++;
        if (checkInput('u4_4_1b', ['صحار'])) score++;
        if (checkInput('u4_4_1c', ['المدينة المنورة', 'المدينة'])) score++;
        if (checkInput('u4_4_1d', ['1', '١'])) score++;

        if (checkInput('u4_4_2a', ['البحر الأحمر', 'بحر الأحمر'])) score++;
        if (checkInput('u4_4_2b', ['الخليج العربي', 'خليج العربي'])) score++;

        if (checkInput('u4_4_3a', ['صحار'])) score++;
        if (checkInput('u4_4_3b', ['مرباط'])) score++;

        if (checkInput('u4_4_4a', ['احترامه', 'الوقوف', 'عدم العبث', 'الاستماع', 'تقديره', 'احترام النشيد'])) score++;
        if (checkInput('u4_4_4b', ['المحافظة عليه', 'ارتداؤه', 'احترامه', 'الاعتزاز به', 'عدم إهماله'])) score++;

        showResult('u4-4', score, total);
    }

    if (section === 'u4-5') {
        let total = 7;
        if (checkInput('u4_5_1a', ['خاطئ', 'غير صحيح', 'سلوك سيئ', 'إفساد', 'الإضرار', 'البيئة', 'المرافق', 'عدم احترام', 'النظام'])) score++;
        if (checkInput('u4_5_1b', ['عدم قطف', 'المحافظة على', 'الاعتذار', 'عدم إفساد', 'نصيحة'])) score++;

        if (checkSelect('u4_5_2a', 'khadamia')) score++;
        if (checkSelect('u4_5_2b', 'qadaia')) score++;

        if (checkInput('u4_5_3a', ['تلوث المياه', 'تلوث البيئة البحرية', 'تلوث البحار', 'تلوث الماء'])) score++;
        if (checkInput('u4_5_3b', ['الغلاف المائي', 'المائي', 'الغلاف المائي'])) score++;

        showResult('u4-5', score, total);
    }
}