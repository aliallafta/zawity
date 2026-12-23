/* =========================================================
   ARABIC – Grade 5, Semester One, Unit 1
   All answers from official Marking Guide
   ========================================================= */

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

// ---------- Normalization ----------
function normalizeValue(v) {
    if (!v) return '';
    const arabicNums = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
    const engNums    = ['0','1','2','3','4','5','6','7','8','9'];
    let s = v.trim();
    for (let i = 0; i < arabicNums.length; i++) {
        s = s.replace(new RegExp(arabicNums[i], 'g'), engNums[i]);
    }
    // Normalize hamza forms and alef maqsura
    s = s.replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي');
    return s.replace(/\s+/g, '').replace(/^ال/, '');
}

// ---------- Text input checker ----------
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

// Require ALL keywords to appear (for complex answers)
function checkMultiKeywords(id, requiredKeywords) {
    const input = document.getElementById(id);
    if (!input) return false;
    const val = normalizeValue(input.value);

    const ok = requiredKeywords.every(kw => val.includes(normalizeValue(kw)));
    if (ok) {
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

    if (selectedMCQ[qId] === correctVal) return true;

    const selectedEl = document.querySelector(`[data-q="${qId}"] .selected`);
    if (selectedEl) selectedEl.classList.add('wrong');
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

function toggleAnswer(id) {
    const el = document.getElementById(id);
    if (el) el.style.display = (el.style.display === 'block') ? 'none' : 'block';
}

// ---------- Check all sections ----------
function checkSection(section) {
    let score = 0;

    // ============ Q1: READING (10 marks) ============
    if (section === 'ar-1') {
        let total = 10;
        if (checkMCQ('ar1q1', 'b')) score++;           // كبير العمر
        if (checkMCQ('ar1q2', 'c')) score++;           // تعليلية

        // 3a: paragraph 1
        if (checkInput('ar1q3a', ['1', '١'])) score++;
        // 3b: paragraph 4
        if (checkInput('ar1q3b', ['4', '٤'])) score++;

        // 4: two traits (any of these)
        const traitKeywords = ['تدقيق', 'الملاحظة', 'قياس', 'المسافات', 'الدقيقة',
                               'إحكام', 'ضبط', 'الأشكال', 'ضجيج', 'لا يشغله', 'لا يلهيه', 'حديث'];
        const t1 = traitKeywords.some(k => normalizeValue(document.getElementById('ar1q4a').value).includes(normalizeValue(k)));
        const t2 = traitKeywords.some(k => normalizeValue(document.getElementById('ar1q4b').value).includes(normalizeValue(k)));
        ['ar1q4a','ar1q4b'].forEach(id => {
            const el = document.getElementById(id);
            const v = normalizeValue(el.value);
            const ok = traitKeywords.some(k => v.includes(normalizeValue(k)));
            el.classList.remove('correct','wrong');
            el.classList.add(ok ? 'correct' : 'wrong');
        });
        if (t1) score++;
        if (t2) score++;

        // 5a: فنان -> يرسم الأشكال على الخشب
        if (checkInput('ar1q5a', ['يرسم الأشكال', 'يرسم الأشكال على الخشب', 'يرسم'])) score++;
        // 5b: نحات -> ينحت تلك الأشكال
        if (checkInput('ar1q5b', ['ينحت تلك الأشكال', 'ينحت الأشكال', 'ينحت'])) score++;

        // 6: opinion about lazy friend
        const opKeywords = ['خطأ', 'سيئ', 'خاطئ', 'إهمال', 'يؤجل', 'تقصير',
                            'لا يجوز', 'مرفوض', 'لا أوافق', 'غير صحيح', 'سلبي', 'غير مناسب'];
        const opVal = normalizeValue(document.getElementById('ar1q6').value);
        const opOk = opKeywords.some(k => opVal.includes(normalizeValue(k)));
        document.getElementById('ar1q6').classList.remove('correct','wrong');
        document.getElementById('ar1q6').classList.add(opOk ? 'correct' : 'wrong');
        if (opOk) score++;

        // 7: suggestion
        const sgKeywords = ['وقت', 'جدول', 'تنظيم', 'مذاكرة', 'أولاً بأول', 'أولا بأول',
                            'برنامج', 'خطة', 'تخصيص', 'بدون تأجيل', 'لا تؤجل', 'تنظيم الوقت'];
        const sgVal = normalizeValue(document.getElementById('ar1q7').value);
        const sgOk = sgKeywords.some(k => sgVal.includes(normalizeValue(k)));
        document.getElementById('ar1q7').classList.remove('correct','wrong');
        document.getElementById('ar1q7').classList.add(sgOk ? 'correct' : 'wrong');
        if (sgOk) score++;

        showResult('ar-1', score, total);
    }

    // ============ Q2: LITERARY (10 marks) ============
    if (section === 'ar-2') {
        let total = 10;
        if (checkMCQ('ar2q1a', 'a')) score++;          // لا يخاف
        if (checkMCQ('ar2q1b', 'b')) score++;          // القيادة

        // 2: two courage words from verse 1
        const crKeywords = ['عزم', 'قوة', 'لا تغلب', 'لا تُغلب'];
        const c1 = crKeywords.some(k => normalizeValue(document.getElementById('ar2q2a').value).includes(normalizeValue(k)));
        const c2 = crKeywords.some(k => normalizeValue(document.getElementById('ar2q2b').value).includes(normalizeValue(k)));
        ['ar2q2a','ar2q2b'].forEach(id => {
            const el = document.getElementById(id);
            const v = normalizeValue(el.value);
            const ok = crKeywords.some(k => v.includes(normalizeValue(k)));
            el.classList.remove('correct','wrong');
            el.classList.add(ok ? 'correct' : 'wrong');
        });
        if (c1) score++;
        if (c2) score++;

        // 3: verse about sacrifice for homeland
        // Must contain "ينثني" and "يجتني" or "للوطن"
        checkMultiKeywords('ar2q3', ['ينثني', 'للوطن']);
        if (checkMultiKeywords('ar2q3', ['ينثني', 'للوطن'])) score++;

        // 4: imagery
        const imKeywords = ['الدابة', 'دابة', 'يركب', 'تشبيه', 'شبه', 'يمطيه', 'استعارة'];
        // require at least "دابة" OR "يركب"
        const imVal = normalizeValue(document.getElementById('ar2q4').value);
        const imOk = (imVal.includes(normalizeValue('دابة')) || imVal.includes(normalizeValue('يركب')));
        document.getElementById('ar2q4').classList.remove('correct','wrong');
        document.getElementById('ar2q4').classList.add(imOk ? 'correct' : 'wrong');
        if (imOk) score++;

        // 5: two negation structures
        if (checkInput('ar2q5a', ['لا يهاب', 'لا يخاف'])) score++;
        if (checkInput('ar2q5b', ['لا ينثني', 'لا يجتني'])) score++;

        // 6: emphasis word
        if (checkInput('ar2q6', ['إن', 'ان'])) score++;

        // 7: link to title
        const lkKeywords = ['قيمة', 'مكانة', 'أهمية', 'حب', 'حبّ', 'العمل', 'رفعة', 'تشريف'];
        const lkVal = normalizeValue(document.getElementById('ar2q7').value);
        const lkOk = lkKeywords.some(k => lkVal.includes(normalizeValue(k)));
        document.getElementById('ar2q7').classList.remove('correct','wrong');
        document.getElementById('ar2q7').classList.add(lkOk ? 'correct' : 'wrong');
        if (lkOk) score++;

        showResult('ar-2', score, total);
    }

    // ============ Q3: MEMORIZATION (self-assessed, 2 marks) ============
    if (section === 'ar-3') {
        const g = document.querySelector('input[name="sg-ar3"]:checked');
        const sc = g ? parseInt(g.value, 10) : 0;
        showResult('ar-3', sc, 2);
    }

    // ============ Q4: GRAMMAR (10 marks) ============
    if (section === 'ar-4') {
        let total = 10;

        // 1a: مبتدأ
        if (checkInput('ar4q1a', ['السلام', 'جملة السلام', 'جملة', 'السلام عليكم'])) score++;
        // 1b: فاعل
        if (checkInput('ar4q1b', ['الإسلام', 'تبديل', 'هذه'])) score++;

        // 2a: إعراب المسلم — require both "مفعول" and "منصوب"
        if (checkMultiKeywords('ar4q2a', ['مفعول', 'منصوب'])) score++;

        // 2b: إعراب أسباب — require both "اسم" and "مجرور"
        if (checkMultiKeywords('ar4q2b', ['اسم', 'مجرور'])) score++;

        // 3a: في
        if (checkMCQ('ar4q3a', 'c')) score++;
        // 3b: في شرف
        if (checkMCQ('ar4q3b', 'b')) score++;
        // 3c: سعيد
        if (checkMCQ('ar4q3c', 'a')) score++;

        // 4a: الضمة — half mark
        if (checkMCQ('ar4q4a', 'b')) score += 0.5;
        // 4b: تنوين الضم — half mark
        if (checkMCQ('ar4q4b', 'a')) score += 0.5;

        // 5: correction — المطر (without shadda)
        if (checkInput('ar4q5', ['المطر', 'مطر', 'المطر بغزارة', 'يهطل المطر بغزارة'])) score++;

        // 6: sentence with رفع + object
        const q6val = document.getElementById('ar4q6').value.trim();
        const q6ok = q6val.includes('رفع') && q6val.split(/\s+/).length >= 3;
        document.getElementById('ar4q6').classList.remove('correct','wrong');
        document.getElementById('ar4q6').classList.add(q6ok ? 'correct' : 'wrong');
        if (q6ok) score++;

        showResult('ar-4', score, total);
    }

    // ============ Q5: SPELLING (8 marks) ============
    if (section === 'ar-5') {
        let total = 8;

        // 1a, 1b: Arabic comma (،)
        if (checkInput('ar5q1a', ['،'])) score++;
        if (checkInput('ar5q1b', ['،'])) score++;

        // 2a: همزة قطع
        if (checkInput('ar5q2a', ['أخذ', 'أول', 'أَخذ', 'أَوَّل'])) score++;
        // 2b: همزة وصل
        if (checkInput('ar5q2b', ['الزمان', 'الإنسان', 'الطيور', 'الريش'])) score++;

        // 3a: وقعت في بداية السطر
        if (checkMCQ('ar5q3a', 'b')) score++;
        // 3b: أنواعا (option a — without tanween on alif)
        // Note: option 'd' (أنواعاً) looks similar. Official answer = "أنواعا" = option a
        if (checkMCQ('ar5q3b', 'a')) score++;
        // 3c: عمر بن عبدالعزيز
        if (checkMCQ('ar5q3c', 'c')) score++;

        // 4: correction "بن" + reason "بياء النداء"
        const corrOk = checkInput('ar5q4_correct', ['بن', 'يا بن', 'يا بن الأكرمين']);
        const reasonOk = checkInput('ar5q4_reason', ['بياء النداء', 'ياء النداء', 'النداء', 'يا النداء']);
        if (corrOk) score += 0.5;
        if (reasonOk) score += 0.5;

        showResult('ar-5', score, total);
    }
}