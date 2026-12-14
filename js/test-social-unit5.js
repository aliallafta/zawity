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

    if (section === 'u5-1') {
        let total = 12;
        if (checkMCQ('u5q1', 'b')) score++;
        if (checkMCQ('u5q2', 'c')) score++;
        if (checkMCQ('u5q3', 'd')) score++;
        if (checkMCQ('u5q4', 'a')) score++;
        if (checkMCQ('u5q5', 'd')) score++;
        if (checkMCQ('u5q6', 'b')) score++;
        if (checkMCQ('u5q7', 'd')) score++;
        if (checkMCQ('u5q8', 'c')) score++;
        if (checkMCQ('u5q9', 'b')) score++;
        if (checkMCQ('u5q10', 'c')) score++;
        if (checkMCQ('u5q11', 'b')) score++;
        if (checkMCQ('u5q12', 'd')) score++;
        showResult('u5-1', score, total);
    }

    if (section === 'u5-2') {
        let total = 8;
        if (checkInput('u5_2_1a', ['الغلاف الحيوي', 'الحيوي'])) score++;
        if (checkInput('u5_2_1b', ['الغلاف الصخري', 'الصخري'])) score++;

        if (checkInput('u5_2_2a1', ['ظفار', 'محافظة ظفار'])) score++;
        if (checkInput('u5_2_2a2', ['توليد الكهرباء', 'للطاقة', 'طاقة نظيفة'])) score++;

        if (checkInput('u5_2_2b1', ['الموارد المتجددة', 'الطاقة المتجددة', 'الاستفادة من الموارد المتجددة'])) score++;
        if (checkInput('u5_2_2b2', ['تقليل الاعتماد', 'القوانين', 'المحافظة على الموارد'])) score++;

        if (checkInput('u5_2_3a', ['نظام بيئي متكامل', 'علاقات تفاعلية', 'مكون من أغلفة عديدة'])) score++;
        if (checkInput('u5_2_3b', ['التآكل', 'التعرية', 'الأودية', 'الشلالات', 'الكثبان'])) score++;

        showResult('u5-2', score, total);
    }

    if (section === 'u5-3') {
        let total = 8;
        if (checkInput('u5_3_1a', ['مسقط', 'محافظة مسقط'])) score++;
        if (checkInput('u5_3_1b', ['المائية', 'المياه', 'الموارد المائية'])) score++;

        if (checkInput('u5_3_2a', ['حركة المياه', 'استمراريتها', 'النظام الأرضي', 'دورة الماء'])) score++;
        if (checkInput('u5_3_2b', ['حفظ الأمن', 'الرخاء', 'حماية الوطن'])) score++;

        if (checkMCQ('u5q3a', 'sea')) score++;
        if (checkInput('u5_3_3b', ['توفر الظروف الطبيعية', 'الظروف الطبيعية الملائمة'])) score++;

        if (checkInput('u5_3_4a', ['مرباط'])) score++;
        if (checkInput('u5_3_4b', ['صحار'])) score++;
        if (checkInput('u5_3_4c', ['البريمي'])) score++;
        if (checkInput('u5_3_4d', ['سمائل'])) score++;

        showResult('u5-3', score, total);
    }

    if (section === 'u5-4') {
        let total = 6;
        if (checkInput('u5_4_1a', ['الكتب السماوية', 'كتب سماوية'])) score++;
        if (checkInput('u5_4_1b', ['القرآن', 'القرآن الكريم', 'التوراة', 'الإنجيل', 'الزبور', 'الصحف'])) score++;

        if (checkInput('u5_4_2a', ['صحار', 'عمان'])) score++;
        if (checkInput('u5_4_2b', ['1', '١'])) score++;

        if (checkInput('u5_4_3a', ['١٧ أكتوبر', '17 أكتوبر', 'يوم المرأة', 'تمكين المرأة', 'المجلس الأعلى'])) score++;
        if (checkInput('u5_4_3b', ['اتفاقية حقوق الطفل', 'حماية الطفل', 'الرعاية الصحية', 'التعليم', 'مؤسسات الطفولة'])) score++;

        showResult('u5-4', score, total);
    }

    if (section === 'u5-5') {
        let total = 6;
        if (checkInput('u5_5_1a', ['المهلب', 'المهلب بن أبي صفرة', 'المهلب بن أبي صفرة العتكي'])) score++;
        if (checkInput('u5_5_1b', ['الشجاعة', 'الإخلاص', 'القيادة', 'الكرم', 'الفصاحة', 'البلاغة'])) score++;

        if (checkInput('u5_5_2a', ['ما يحصل عليه المواطن', 'الدولة والمجتمع', 'وفقاً للقانون', 'حقوق المواطن'])) score++;
        if (checkInput('u5_5_2b', ['الرصد', 'تلقى البلاغات', 'متابعة أوضاع حقوق الإنسان', 'نشر ثقافة حقوق الإنسان'])) score++;

        if (checkMCQ('u5q5a', 'huquq')) score++;
        if (checkInput('u5_5_3b', ['تقديم الخدمات', 'حفظ حقوق المواطنين', 'حفظ الأمن', 'الرخاء', 'تلبية احتياجات'])) score++;

        showResult('u5-5', score, total);
    }
}