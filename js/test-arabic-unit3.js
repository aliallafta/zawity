/* =========================================================
   ARABIC – Grade 5, Semester One, Unit 3 (الدور الثاني / Resit)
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
    s = s.replace(/[\u064B-\u0652\u0670]/g, '');          // strip tashkeel
    s = s.replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
    return s.replace(/\s+/g, '').replace(/^ال/, '');
}

// ---------- Text input ----------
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

// Multiple keywords — ANY must match
function checkKeywords(id, keywords) {
    const input = document.getElementById(id);
    if (!input) return false;
    const val = normalizeValue(input.value);
    const ok = keywords.some(kw => val.includes(normalizeValue(kw)));
    input.classList.remove('correct','wrong');
    input.classList.add(ok ? 'correct' : 'wrong');
    return ok;
}

// Multiple keywords — ALL must match
function checkMultiKeywords(id, requiredKeywords) {
    const input = document.getElementById(id);
    if (!input) return false;
    const val = normalizeValue(input.value);
    const ok = requiredKeywords.every(kw => val.includes(normalizeValue(kw)));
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

// ---------- Section checks ----------
function checkSection(section) {
    let score = 0;

    // ============ Q1: READING (10 marks) ============
    if (section === 'ar3-1') {
        let total = 10;

        if (checkMCQ('ar3u1q1a', 'c')) score++;          // المبادئ
        if (checkMCQ('ar3u1q1b', 'a')) score++;          // سبب ونتيجة

        // 2a: paragraph 4
        if (checkInput('ar3u1q2a', ['4', '٤'])) score++;
        // 2b: paragraph 5
        if (checkInput('ar3u1q2b', ['5', '٥'])) score++;

        // 3: two manifestations of horsemanship
        const mKw = ['ركوب الخيل', 'الرمي بالنشاب', 'النشاب', 'الرمي', 'اللعب بالرمح', 'الرمح'];
        if (checkKeywords('ar3u1q3a', mKw)) score++;
        if (checkKeywords('ar3u1q3b', mKw)) score++;

        // 4: two traits of the skilled horseman
        const tKw = ['القوة الجسدية', 'الجسدية والعقلية', 'رجاحة العقل', 'موازنة الأمور',
                     'الشرف', 'الخلق', 'الحلم', 'الصبر', 'كره الغدر', 'الخديعة', 'القوة العقلية'];
        if (checkKeywords('ar3u1q4a', tKw)) score++;
        if (checkKeywords('ar3u1q4b', tKw)) score++;

        // 5a: importance of horsemanship
        const impKw = ['العروبة', 'صفات', 'الأخلاق', 'الحميدة', 'تربي', 'النشء',
                       'الشجاعة', 'الفروسية', 'القوة', 'الصبر', 'الإقدام'];
        if (checkKeywords('ar3u1q5a', impKw)) score++;

        // 5b: suggestion
        const sgKw = ['مسابقات', 'ناد', 'المدارس', 'ممارسة', 'الفروسية', 'تشجيع', 'دورات'];
        if (checkKeywords('ar3u1q5b', sgKw)) score++;

        showResult('ar3-1', score, total);
    }

    // ============ Q2: LITERARY (10 marks) ============
    if (section === 'ar3-2') {
        let total = 10;

        if (checkMCQ('ar3u2q1a', 'b')) score++;          // الوفاة
        if (checkMCQ('ar3u2q1b', 'a')) score++;          // أبي بكر الصديق

        // 2: صورة جمالية في "لم ننقض عرى"
        const imgKw = ['الميثاق', 'ميثاق', 'مربوط', 'شبه', 'تشبيه', 'عرى', 'العهد', 'ربط'];
        if (checkKeywords('ar3u2q2', imgKw)) score++;

        // 3: three characters
        // Row 1: عمرو بن العاص — role
        const amrKw = ['رسول', 'تبليغ', 'الدعوة', 'يدعو', 'داعية'];
        if (checkKeywords('ar3u2q3a', amrKw)) score++;

        // Row 2: student fills character = ابنا الجلندى / جيفر وعبد / الجلندى
        if (checkInput('ar3u2q3b', ['ابنا الجلندى', 'جيفر وعبد', 'الجلندى', 'جيفر وعبد ابني الجلندى'])) score++;

        // Row 3: مازن بن غضوبة — role
        const maznKw = ['أول من أسلم', 'وفد', 'الرسول', 'قبل الدعوة', 'أسلم'];
        if (checkKeywords('ar3u2q3c', maznKw)) score++;

        // 4: verse number → الخامس
        if (checkInput('ar3u2q4', ['5', '٥', 'الخامس', 'الخامسة'])) score++;

        // 5: from verse 5 → لم نتريث / مسرعين
        if (checkInput('ar3u2q5', ['لم نتريث', 'نتريث', 'مسرعين'])) score++;

        // 6: two Quranic examples
        const qKw = ['خير المرسلين', 'ثاني اثنين', 'الحق المبين'];
        let q6count = 0;
        if (checkKeywords('ar3u2q6a', qKw)) q6count++;
        if (checkKeywords('ar3u2q6b', qKw)) q6count++;
        score += q6count;

        showResult('ar3-2', score, total);
    }

    // ============ Q3: MEMORIZATION (self-assessed, 2 marks) ============
    if (section === 'ar3-3') {
        const g = document.querySelector('input[name="sg-ar3u3"]:checked');
        const sc = g ? parseInt(g.value, 10) : 0;
        showResult('ar3-3', sc, 2);
    }

    // ============ Q4: GRAMMAR (10 marks) ============
    if (section === 'ar3-4') {
        let total = 10;

        // 1a: حرف جر (1 mark)
        if (checkInput('ar3u4q1a', ['عن', 'لكل', 'لِكل', 'على', 'بالعلم', 'إلى', 'به', 'بـ'])) score++;

        // 1b: اسم مبني (1 mark)
        if (checkInput('ar3u4q1b', ['بين', 'متى', 'ذلك'])) score++;

        // 2a: إعراب العلم (1 mark)
        if (checkMultiKeywords('ar3u4q2a', ['مبتدأ', 'مرفوع'])) score++;

        // 2b: إعراب قلوب (1 mark)
        if (checkMultiKeywords('ar3u4q2b', ['مفعول', 'منصوب'])) score++;

        // 3a: تنوين الضم (½)
        if (checkMCQ('ar3u4q3a', 'b')) score += 0.5;

        // 3b: الضمة (½)
        if (checkMCQ('ar3u4q3b', 'a')) score += 0.5;

        // 4a, 4b, 4c: each 1 mark
        if (checkMCQ('ar3u4q4a', 'c')) score++;        // جاء هذا البطل
        if (checkMCQ('ar3u4q4b', 'b')) score++;        // اسماً منصوباً
        if (checkMCQ('ar3u4q4c', 'b')) score++;        // من

        // 5: الفاعل = الواقعة
        if (checkInput('ar3u4q5', ['الواقعة'])) score++;

        // 6: تصحيح لا تكسل
        const q6el = document.getElementById('ar3u4q6');
        const q6raw = q6el.value.trim();
        const q6norm = normalizeValue(q6raw);
        const q6ok =
            q6norm.includes('تكسل') && (
                q6raw.includes('تكسلْ') ||          // with sukoon
                q6norm.includes(normalizeValue('السكون')) ||
                q6norm.includes(normalizeValue('مجزوم')) ||
                q6raw.includes('لا تكسلْ')
            );
        q6el.classList.remove('correct','wrong');
        q6el.classList.add(q6ok ? 'correct' : 'wrong');
        if (q6ok) score++;

        showResult('ar3-4', score, total);
    }

    // ============ Q5: SPELLING (8 marks) ============
    if (section === 'ar3-5') {
        let total = 8;

        // 1a, 1b: punctuation (2 marks — 1 each)
        if (checkInput('ar3u5q1a', ['،', ',', '؛', ';'])) score++;   // comma (accept comma/semicolon)
        if (checkInput('ar3u5q1b', ['.', '!', '؟'])) score++;        // period

        // 2a: همزة محذوفة → بن
        if (checkInput('ar3u5q2a', ['بن'])) score++;

        // 2b: همزة قطع → إبعادهم / أن
        if (checkInput('ar3u5q2b', ['إبعادهم', 'ابعادهم', 'أن', 'ان'])) score++;

        // 3a: ابن (option 2)
        if (checkMCQ('ar3u5q3a', 'b')) score++;

        // 3b: أجمل (option 1)
        if (checkMCQ('ar3u5q3b', 'a')) score++;

        // 3c: ادفع (option 1)
        if (checkMCQ('ar3u5q3c', 'a')) score++;

        // 4: تصويب بن + سبب وقعت بين علمين
        const corrOk = checkInput('ar3u5q4_correct', ['بن', 'بن محمد', 'عبدالله بن محمد']);
        const reasonOk = checkInput('ar3u5q4_reason', [
            'بين علمين', 'بين اسمين علمين', 'علمين',
            'لأنها وقعت بين', 'بين اسمين'
        ]);
        if (corrOk) score += 0.5;
        if (reasonOk) score += 0.5;

        showResult('ar3-5', score, total);
    }
}