// ================= MCQ SELECTION LOGIC =================
let selectedMCQ = {};
document.querySelectorAll('.options-group').forEach(group => {
    const qId = group.getAttribute('data-q');
    
    // Handle image selection for Q12
    const isImageGroup = group.classList.contains('gps-options');
    
    group.querySelectorAll(isImageGroup ? 'img' : '.mcq-option').forEach(opt => {
        opt.addEventListener('click', () => {
            group.querySelectorAll(isImageGroup ? 'img' : '.mcq-option').forEach(o => o.classList.remove('selected'));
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

    // Normalize: remove spaces and "ال" prefix
    let val = input.value.trim().replace(/\s+/g, '').replace(/^ال/, '');
    let isCorrect = false;
    let displayAnswer = Array.isArray(correctAnswers) ? correctAnswers[0] : correctAnswers;

    if (Array.isArray(correctAnswers)) {
        isCorrect = correctAnswers.some(ans => val === ans.replace(/\s+/g, '').replace(/^ال/, ''));
    } else {
        isCorrect = (val === correctAnswers.toString().replace(/\s+/g, '').replace(/^ال/, ''));
    }

    if (isCorrect) {
        input.classList.remove('wrong'); input.classList.add('correct');
        return true;
    } else {
        input.classList.remove('correct'); input.classList.add('wrong');
        if (input.tagName !== 'TEXTAREA') { // Don't show full correct answer for long essays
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

    if (section === 'ss2-1') {
        let total = 12;
        if(checkMCQ('q1', 'b')) score++;
        if(checkMCQ('q2', 'c')) score++;
        if(checkMCQ('q3', 'a')) score++;
        if(checkMCQ('q4', 'c')) score++;
        if(checkMCQ('q5', 'd')) score++;
        if(checkMCQ('q6', 'd')) score++;
        
        // Q7 is split into lat/long
        let lat = checkInput('q7_lat', ['٢٣ جنوباً', '23 جنوبا', '23 south']);
        let long = checkInput('q7_long', ['٤٠ غرباً', '40 غربا', '40 west']);
        if (lat && long) score++;
        else if (lat) score += 0.5; // Partial credit
        else if (long) score += 0.5;

        if(checkMCQ('q8', 'c')) score++;
        if(checkMCQ('q9', 'a')) score++;
        if(checkMCQ('q10', 'b')) score++;
        if(checkMCQ('q11', 'b')) score++;
        if(checkMCQ('q12', '1')) score++; // Flat desert image

        showResult('ss2-1', score, total);
    }

    if (section === 'ss2-2') {
        let total = 20;
        // Q13
        if(checkInput('q13a1', ['اتساع الدولة الإسلامية', 'ازدهار التجارة', 'العبادات'])) score++;
        if(checkInput('q13a2', ['تحديد التوقيت', 'تحديد المواقع'])) score++;
        if(checkInput('q13b1', 'غزل النسيج')) score++;
        if(checkInput('q13b2', 'التجارة')) score++;
        if(checkInput('q13b3', 'الرعي')) score++;
        if(checkInput('q13c1', 'الموقع الفلكي')) score++;
        if(checkInput('q13c2', ['الولاء والانتماء', 'الولاء'])) score++;

        // Q14
        if(checkInput('q14a1', ['الصراعات', 'الحروب', 'التنافس على الموارد'])) score++;
        if(checkInput('q14a2', 'الأزد')) score++;
        if(checkInput('q14a3', 'سلوت')) score++;
        if(checkInput('q14b1', '١')) score++;
        if(checkInput('q14b2', '٣')) score++;
        if(checkInput('q14c1', 'هناءة بن مالك')) score++;
        if(checkInput('q14c2', 'مصقلة بن رقبة')) score++;

        // Q15
        // Note: Assuming the student writes the coordinate texts in the correct box.
        // Since they can't drag, we check if the text matches the prompt.
        if(checkInput('q15a1', '١٠ شرقًا و ٣٧ جنوبًا')) score++;
        if(checkInput('q15a2', '٢٠ شرقًا و ٣٤ جنوبًا')) score++;
        if(checkInput('q15a3', '١٧ غربًا و ٢٠ شمالًا')) score++;
        if(checkInput('q15a4', '٥١ شرقًا و ١٠ شمالًا')) score++;
        
        // History ordering (Amalekites=1, Malik bin Fahm=2, Han'a=3)
        if(checkInput('q15b1', '2')) score++;
        if(checkInput('q15b2', '1')) score++;
        if(checkInput('q15b3', '3')) score++;
        
        // Q15-C is open-ended, we check if they wrote something meaningful
        const q15c = document.getElementById('q15c').value.trim();
        if (q15c.length > 5) { document.getElementById('q15c').classList.add('correct'); score++; }

        // Q16
        if(checkInput('q16a1', '1')) score++;
        if(checkInput('q16a2', '3')) score++;
        if(checkInput('q16a3', '2')) score++;
        if(checkInput('q16b1', ['المشاركة في الأعمال التطوعية', 'التطوع'])) score++;
        if(checkInput('q16b2', 'الدفاع عن الوطن')) score++;
        
        if(checkInput('q16c1', ['نصحهم', 'إبلاغ المعلم'])) score++;
        if(checkInput('q16c2', ['المشاركة', 'تشجيعهم'])) score++;

        showResult('ss2-2', score, total);
    }
}