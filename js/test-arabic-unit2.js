/* =========================================================
   ARABIC – Grade 5, Semester One, Unit 2 (Afternoon Session)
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
    // Strip tashkeel & normalize hamza forms
    s = s.replace(/[\u064B-\u0652\u0670]/g, '');
    s = s.replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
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

function checkKeywords(id, keywords) {
    const input = document.getElementById(id);
    if (!input) return false;
    const val = normalizeValue(input.value);
    const ok = keywords.some(kw => val.includes(normalizeValue(kw)));
    input.classList.remove('correct','wrong');
    input.classList.add(ok ? 'correct' : 'wrong');
    return ok;
}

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

// ---------- Check all sections ----------
function checkSection(section) {
    let score = 0;

    // ============ Q1: READING (10 marks) ============
    if (section === 'ar2-1') {
        let total = 10;
        if (checkMCQ('ar2u1q1a', 'b')) score++;          // كثيرة
        if (checkMCQ('ar2u1q1b', 'd')) score++;          // تعليلية

        // 2a: paragraph 1
        if (checkInput('ar2u1q2a', ['1', '١'])) score++;
        // 2b: paragraph 4
        if (checkInput('ar2u1q2b', ['4', '٤'])) score++;

        // 3a: physical benefit
        const physKw = ['العضلات', 'القلب', 'الرئتين', 'الأمراض', 'السكري', 'السرطان', 'تقوي', 'تحسن', 'تقلل'];
        if (checkKeywords('ar2u1q3a', physKw)) score++;

        // 3b: psychological benefit
        const psyKw = ['التوتر', 'الاكتئاب', 'المزاج', 'الثقة', 'الذاكرة', 'التركيز', 'تقليل', 'تحسين', 'زيادة'];
        if (checkKeywords('ar2u1q3b', psyKw)) score++;

        // 4a: aerobic exercise
        if (checkInput('ar2u1q4a', ['هوائية', 'تمارين هوائية'])) score++;
        // 4b: strength exercise
        if (checkInput('ar2u1q4b', ['القوة', 'تمارين القوة'])) score++;

        // 5a: opinion
        const opKw = ['خطأ', 'سيئ', 'خاطئ', 'غير صحيح', 'لا يتناسب', 'لا أوافق', 'إهمال', 'يجب', 'ضرر', 'لا يصح'];
        if (checkKeywords('ar2u1q5a', opKw)) score++;

        // 5b: suggestion
        const sgKw = ['وقت', 'برنامج', 'المشي', 'ممارسة', 'المسابقات', 'خطة', 'جدول', 'تشجيع', 'تنظيم', 'اقتناع'];
        if (checkKeywords('ar2u1q5b', sgKw)) score++;

        showResult('ar2-1', score, total);
    }

    // ============ Q2: LITERARY (10 marks) ============
    if (section === 'ar2-2') {
        let total = 10;
        if (checkMCQ('ar2u2q1a', 'a')) score++;          // الذكاء
        if (checkMCQ('ar2u2q1b', 'd')) score++;          // الوضوح

        // 2a: أسلوب أمر
        if (checkInput('ar2u2q2a', ['أمر', 'امر', 'أسلوب أمر', 'أسلوب امر'])) score++;
        // 2b: قف / تأمله
        if (checkInput('ar2u2q2b', ['قف', 'تأمله', 'قف على', 'تأمّلْه'])) score++;

        // 3: title meaning
        const t3Kw = ['عظمة', 'مكانة', 'الماضي', 'الحاضر', 'تاريخ', 'مجد', 'أصالة'];
        if (checkKeywords('ar2u2q3', t3Kw)) score++;

        // 4: صورة جمالية - شبه عمان بالأم
        const t4Kw = ['الأم', 'الام', 'تشبيه', 'شبه', 'استعارة'];
        const t4val = normalizeValue(document.getElementById('ar2u2q4').value);
        const t4ok = (t4val.includes(normalizeValue('الام')) || t4val.includes(normalizeValue('الأم')))
                   && (t4val.includes(normalizeValue('عمان')) || t4val.includes(normalizeValue('شبه')) || t4val.includes(normalizeValue('تشبيه')));
        const t4el = document.getElementById('ar2u2q4');
        t4el.classList.remove('correct','wrong');
        t4el.classList.add(t4ok ? 'correct' : 'wrong');
        if (t4ok) score++;

        // 5a & 5b: Quran influence
        const q5Kw = ['قدرة الباري', 'البارئ', 'الخالقين', 'الحق المبين', 'خير الخالقين', 'تدبر', 'المبين', 'الحق'];
        if (checkKeywords('ar2u2q5a', q5Kw)) score++;
        if (checkKeywords('ar2u2q5b', q5Kw)) score++;

        // 6: verse about first Muslim
        if (checkMultiKeywords('ar2u2q6', ['مازن', 'الطائي'])) score++;

        // 7: pronoun
        if (checkInput('ar2u2q7', ['نا', 'وفدنا', 'تبلغنا', 'ضمير نا'])) score++;

        showResult('ar2-2', score, total);
    }

    // ============ Q3: MEMORIZATION (self-assessed, 2 marks) ============
    if (section === 'ar2-3') {
        const g = document.querySelector('input[name="sg-ar2u3"]:checked');
        const sc = g ? parseInt(g.value, 10) : 0;
        showResult('ar2-3', sc, 2);
    }

    // ============ Q4: GRAMMAR (10 marks) ============
    if (section === 'ar2-4') {
        let total = 10;

        // 1a: اسم مبني
        if (checkInput('ar2u4q1a', ['الذي', 'هنا', 'قد', 'الذي/هنا'])) score++;

        // 1b: اسم مجرور
        if (checkInput('ar2u4q1b', ['دروسه', 'دراسة', 'دراسته', 'أول', 'أدائها', 'أداء', 'تحقيق'])) score++;

        // 2a: إعراب الطالب
        if (checkMultiKeywords('ar2u4q2a', ['مبتدأ', 'مرفوع'])) score++;

        // 2b: إعراب الأعمال
        if (checkMultiKeywords('ar2u4q2b', ['مفعول', 'منصوب'])) score++;

        // 3a: في العمل
        if (checkMCQ('ar2u4q3a', 'd')) score++;
        // 3b: ذلك
        if (checkMCQ('ar2u4q3b', 'b')) score++;
        // 3c: الله
        if (checkMCQ('ar2u4q3c', 'a')) score++;

        // 4a: تنوين الضم
        if (checkMCQ('ar2u4q4a', 'b')) score += 0.5;
        // 4b: الضمة
        if (checkMCQ('ar2u4q4b', 'c')) score += 0.5;

        // 5: sentence with القرآن as object
        const q5val = document.getElementById('ar2u4q5').value.trim();
        const q5ok = normalizeValue(q5val).includes(normalizeValue('القرآن'))
                  && q5val.split(/\s+/).length >= 3;
        const q5el = document.getElementById('ar2u4q5');
        q5el.classList.remove('correct','wrong');
        q5el.classList.add(q5ok ? 'correct' : 'wrong');
        if (q5ok) score++;

        // 6: تصحيح أحمد — must have damma on the end
        const q6el = document.getElementById('ar2u4q6');
        const q6raw = q6el.value.trim();
        const q6ok = (q6raw.includes('أحمدُ') || q6raw.includes('احمدُ') ||
                      q6raw.includes('الضمة') || q6raw.includes('الضم') ||
                      q6raw.includes('أحمدُ ') ||
                      (normalizeValue(q6raw) === normalizeValue('أحمدُ')));
        q6el.classList.remove('correct','wrong');
        q6el.classList.add(q6ok ? 'correct' : 'wrong');
        if (q6ok) score++;

        showResult('ar2-4', score, total);
    }

    // ============ Q5: SPELLING (8 marks) ============
    if (section === 'ar2-5') {
        let total = 8;

        // 1a, 1b: Arabic comma
        if (checkInput('ar2u5q1a', ['،', ','])) score++;
        if (checkInput('ar2u5q1b', ['،', ','])) score++;

        // 2a: همزة قطع
        if (checkInput('ar2u5q2a', ['ألقى', 'القى', 'ألقى '])) score++;
        // 2b: همزة وصل
        if (checkInput('ar2u5q2b', ['الطابور', 'المحافظة'])) score++;

        // 3a: مفتوحة ومضمومة
        if (checkMCQ('ar2u5q3a', 'c')) score++;
        // 3b: سبقت بياء النداء
        if (checkMCQ('ar2u5q3b', 'd')) score++;
        // 3c: ابن البيطار عالم كبير
        if (checkMCQ('ar2u5q3c', 'b')) score++;

        // 4: تصويب + سبب
        const corrOk = checkInput('ar2u5q4_correct', ['بن', 'بن أحمد', 'الخليل بن أحمد']);
        const reasonOk = checkInput('ar2u5q4_reason', ['بين علمين', 'بين اسمين علمين', 'علمين', 'اسمين علمين']);
        if (corrOk) score += 0.5;
        if (reasonOk) score += 0.5;

        showResult('ar2-5', score, total);
    }
}