// ================= MCQ SELECTION LOGIC =================
let selectedMCQ = {};
document.querySelectorAll('.options-group').forEach(group => {
    const qId = group.getAttribute('data-q');
    group.querySelectorAll('.mcq-option, .symbol-option').forEach(opt => {
        opt.addEventListener('click', () => {
            group.querySelectorAll('.mcq-option, .symbol-option').forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
            selectedMCQ[qId] = opt.getAttribute('data-val');
        });
    });
});

// ================= CHECKING HELPERS =================
function checkInput(id, correctAnswers) {
    const input = document.getElementById(id);
    if(!input) return false;
    
    const nextSibling = input.nextElementSibling;
    if (nextSibling && nextSibling.classList.contains('feedback-text')) nextSibling.remove();

    let val = input.value.trim().replace(/\s+/g, '').replace(/^ال/, '');
    let isCorrect = false;
    let displayAnswer = Array.isArray(correctAnswers) ? correctAnswers[0] : correctAnswers;

    if (Array.isArray(correctAnswers)) {
        isCorrect = correctAnswers.some(ans => {
            let cleanAns = ans.replace(/\s+/g, '').replace(/^ال/, '');
            // Also check if user answer contains the correct keyword for essays
            return val === cleanAns || (cleanAns.length > 3 && val.includes(cleanAns));
        });
    } else {
        isCorrect = (val === correctAnswers.toString().replace(/\s+/g, '').replace(/^ال/, ''));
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
    
    if (selectedMCQ[qId] === correctVal) {
        return true;
    } else {
        const selectedEl = document.querySelector(`[data-q="${qId}"] .selected`);
        if (selectedEl) selectedEl.classList.add('wrong');
        return false;
    }
}

function checkSelect(id, correctVal) {
    const select = document.getElementById(id);
    if(!select) return false;
    const nextSibling = select.nextElementSibling;
    if (nextSibling && nextSibling.classList.contains('feedback-text')) nextSibling.remove();

    if (select.value === correctVal) {
        select.classList.remove('wrong'); select.classList.add('correct');
        return true;
    } else {
        select.classList.remove('correct'); select.classList.add('wrong');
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

function showResult(section, score, total) {
    const banner = document.getElementById('res-' + section);
    banner.style.display = 'block';
    banner.innerText = `النتيجة: ${score} من أصل ${total}`;
    if (score === total) banner.style.background = '#2ECC71';
    else if (score >= total / 2) banner.style.background = '#F39C12';
    else banner.style.background = '#E74C3C';
    window.scrollTo({ top: 100, behavior: 'smooth' });
}

// ================= SECTION LOGIC =================
function checkSection(section) {
    let score = 0;

    if (section === 'ss3-1') {
        let total = 12;
        if(checkMCQ('u3q1', 'd')) score++;
        if(checkMCQ('u3q2', 'b')) score++;
        if(checkMCQ('u3q3', 'b')) score++;
        if(checkMCQ('u3q4', 'c')) score++;
        if(checkMCQ('u3q5', 'a')) score++;
        if(checkMCQ('u3q6', 'd')) score++;
        if(checkMCQ('u3q7', 'a')) score++;
        if(checkMCQ('u3q8', 'c')) score++;
        if(checkMCQ('u3q9', 'a')) score++;
        if(checkMCQ('u3q10', 'b')) score++;
        if(checkMCQ('u3q11', 'c')) score++;
        if(checkMCQ('u3q12', 'b')) score++;
        showResult('ss3-1', score, total);
    }

    if (section === 'ss3-2') {
        let total = 8;
        if(checkInput('u3_2_1', ['الانهيارات الأرضية'])) score++;
        if(checkInput('u3_2_2', ['تدهور الغطاء النباتي', 'قطع الأشجار'])) score++;
        
        // Renewable resources
        let ren1 = checkInput('u3_2_ren1', ['طاقة الرياح', 'الرياح']);
        let ren2 = checkInput('u3_2_ren2', ['طاقة الشمس', 'الشمس']);
        if(ren1) score++;
        if(ren2) score++;
        
        // Non-renewable
        let non1 = checkInput('u3_2_non1', 'النفط');
        let non2 = checkInput('u3_2_non2', 'الفحم');
        if(non1) score++;
        if(non2) score++;

        // Plant relation (essay)
        if(checkInput('u3_2_3a', ['تمتص جذور النباتات المعادن', 'المعادن في التربة', 'تساعدها على النمو'])) score++;
        // Solution for acid rain
        if(checkInput('u3_2_3b', ['التقليل من الانبعاثات', 'الطاقة الشمسية', 'طاقة الرياح', 'استخدام الطاقة النظيفة'])) score++;

        showResult('ss3-2', score, total);
    }

    if (section === 'ss3-3') {
        let total = 8;
        if(checkInput('u3_3_1', ['إنتاج الغذاء'])) score++;
        if(checkInput('u3_3_2', ['مصدر للدخل', 'مصد للدخل'])) score++;
        
        if(checkInput('u3_3_w1', 'التبخر')) score++;
        if(checkInput('u3_3_w2', ['التساقط', 'هطول الأمطار'])) score++;

        if(checkInput('u3_3_b1', ['بسبب المسافة البعيدة بينه وبين الشمس', 'بعده عن الشمس'])) score++;
        if(checkInput('u3_3_b2', ['لضمان توفير حقوقهم', 'حمايتهم من أي ضرر'])) score++;
        
        if(checkInput('u3_3_c1', ['استقبال الوفود', 'مقر للقيادة', 'مكان الاجتماعات'])) score++;
        if(checkInput('u3_3_c2', ['الأوس والخزرج', 'المهاجرين والأنصار'])) score++;

        showResult('ss3-3', score, total);
    }

    if (section === 'ss3-4') {
        let total = 6;
        if(checkInput('u3_4_1', 'صالح بن المتوكل')) score++;
        if(checkInput('u3_4_2', 'أبو صفرة العتكي')) score++;
        
        if(checkInput('u3_4_2a', 'صحار')) score++;
        if(checkInput('u3_4_2b', ['تؤام', 'توام', 'واحة زراعية', 'طرق التجارة'])) score++;
        
        if(checkInput('u3_4_3a', ['الرصد وتلقى البلاغات', 'الرصد', 'تلقى البلاغات'])) score++;
        if(checkInput('u3_4_3b', ['١٧ أكتوبر', '17 أكتوبر'])) score++;

        showResult('ss3-4', score, total);
    }

    if (section === 'ss3-5') {
        let total = 6;
        if(checkInput('u3_5_1a', ['الكتب التي أنزلها الله', 'أنزلها الله على رسله', 'هداية الناس'])) score++;
        if(checkInput('u3_5_1b', ['حمل الرسائل', 'التبليغ عن الإسلام', 'المشاركة في الفتوحات', 'الاستشارة', 'القيادة'])) score++;
        
        if(checkMCQ('u3q5a', 'huquq')) score++;
        if(checkInput('u3_5_2b', 'شمال الباطنة')) score++;
        
        if(checkSelect('u3_5_3a', 'khadamia')) score++;
        if(checkSelect('u3_5_3b', 'amnia')) score++;

        showResult('ss3-5', score, total);
    }
}