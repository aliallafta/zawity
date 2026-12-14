// ================= MCQ SELECTION LOGIC =================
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

// ================= CHECKING HELPERS =================
function checkInput(id, correctAnswers) {
    const input = document.getElementById(id);
    if(!input) return false;
    
    // Remove old feedback if it exists
    const nextSibling = input.nextElementSibling;
    if (nextSibling && nextSibling.classList.contains('feedback-text')) {
        nextSibling.remove();
    }

    let val = input.value.trim().replace(/\s+/g, '').replace(/^ال/, '');
    let isCorrect = false;
    
    // Set the answer to display in case it's wrong
    let displayAnswer = Array.isArray(correctAnswers) ? correctAnswers[0] : correctAnswers;

    if (Array.isArray(correctAnswers)) {
        isCorrect = correctAnswers.some(ans => val === ans.replace(/\s+/g, '').replace(/^ال/, ''));
    } else {
        isCorrect = (val === correctAnswers.replace(/\s+/g, '').replace(/^ال/, ''));
    }

    if (isCorrect) {
        input.classList.remove('wrong'); input.classList.add('correct');
        return true;
    } else {
        input.classList.remove('correct'); input.classList.add('wrong');
        // Show correct answer
        const span = document.createElement('span');
        span.className = 'feedback-text';
        span.innerText = `(الصحيح: ${displayAnswer})`;
        input.insertAdjacentElement('afterend', span);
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

function checkRadio(name, correctVal) {
    const radios = document.querySelectorAll(`input[name="${name}"]`);
    let selected = null;
    
    // Find selected and highlight correct
    radios.forEach(r => {
        const td = r.parentElement;
        td.classList.remove('radio-correct', 'radio-wrong'); // Reset styles
        
        if (r.value === correctVal) {
            td.classList.add('radio-correct');
        }
        if (r.checked) {
            selected = r;
        }
    });

    if (selected && selected.value === correctVal) {
        return true;
    } else {
        if (selected) selected.parentElement.classList.add('radio-wrong');
        return false;
    }
}

function checkSelect(id, correctVal) {
    const select = document.getElementById(id);
    if(!select) return false;
    
    // Remove old feedback
    const nextSibling = select.nextElementSibling;
    if (nextSibling && nextSibling.classList.contains('feedback-text')) {
        nextSibling.remove();
    }

    if (select.value === correctVal) {
        select.classList.remove('wrong'); select.classList.add('correct');
        return true;
    } else {
        select.classList.remove('correct'); select.classList.add('wrong');
        // Get the text of the correct option to show as feedback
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

    if (section === 'ss1') {
        let total = 12;
        if(checkMCQ('s1', 'b')) score++;
        if(checkMCQ('s2', 'a')) score++;
        if(checkMCQ('s3', 'a')) score++;
        if(checkMCQ('s4', 'd')) score++;
        if(checkMCQ('s5', 'a')) score++;
        if(checkMCQ('s6', 'b')) score++;
        if(checkMCQ('s7', 'd')) score++;
        if(checkMCQ('s8', 'd')) score++;
        if(checkMCQ('s9', 'a')) score++;
        if(checkMCQ('s10', 'b')) score++;
        if(checkMCQ('s11', 'c')) score++;
        if(checkMCQ('s12', 'a')) score++;
        showResult('ss1', score, total);
    }

    if (section === 'ss2') {
        let total = 12; // 8 + 4 water cycle
        if(checkInput('ss2_1', 'المجرة')) score++;
        if(checkInput('ss2_2', 'الصحيفة')) score++;
        if(checkInput('ss2_3', 'الواجب')) score++;
        if(checkInput('ss2_4', ['لتقوية الروابط', 'نشر المحبة', 'التكافل'])) score++; 
        if(checkInput('ss2_5', ['لبعدها عن الشمس', 'بعدها عن الشمس'])) score++;
        if(checkInput('ss2_6', 'الجمعية العمانية للفلك')) score++;
        if(checkInput('ss2_7', '1999')) score++; 
        if(checkInput('ss2_8', ['الفلك', 'علوم الفضاء'])) score++;

        // Water Cycle
        if(checkInput('ss3_1', 'التبخر')) score++;
        if(checkInput('ss3_2', 'التكاثف')) score++;
        if(checkInput('ss3_3', ['هطول الأمطار', 'المطر'])) score++;
        if(checkInput('ss3_4', ['التجمع', 'الجريان السطحي'])) score++;

        showResult('ss2', score, total);
    }

    if (section === 'ss3') {
        let total = 16;
        if(checkInput('ss4_1a', 'المهاجرين')) score++;
        if(checkInput('ss4_1b', 'الأنصار')) score++;
        if(checkInput('ss4_2a', ['الماء', 'الهواء', 'التربة'])) score++;
        if(checkInput('ss4_2b', ['الماء', 'الهواء', 'التربة'])) score++; 
        
        // Rights vs Duties (Radio Buttons)
        if (checkRadio('ss4_row1', 'haq')) score++;
        if (checkRadio('ss4_row2', 'wajib')) score++;
        if (checkRadio('ss4_row3', 'wajib')) score++;
        if (checkRadio('ss4_row4', 'haq')) score++;

        // Map
        if(checkInput('ss4_map1', 'مرباط')) score++;
        if(checkInput('ss4_map2', '1')) score++;
        if(checkInput('ss4_map3', 'المدينة المنورة')) score++;
        if(checkInput('ss4_map4', 'صحار')) score++;
        if(checkInput('ss4_map5', 'الخليج العربي')) score++;
        if(checkInput('ss4_map6', 'بحر العرب')) score++; 

        // Resources (Renewable vs Non-renewable)
        let resInputs = ['ss4_res1', 'ss4_res3', 'ss4_res5'];
        let nonResInputs = ['ss4_res2', 'ss4_res4', 'ss4_res6'];
        let renewableAnswers = ['الحيوانات', 'الرياح', 'المياه'];
        let nonRenewableAnswers = ['النفط', 'الغاز الطبيعي', 'الفحم'];

        let correctRenewables = 0;
        resInputs.forEach(id => {
            const val = document.getElementById(id).value.trim();
            if (renewableAnswers.includes(val)) { correctRenewables++; }
        });
        if(correctRenewables === 3) score++;

        let correctNonRenewables = 0;
        nonResInputs.forEach(id => {
            const val = document.getElementById(id).value.trim();
            if (nonRenewableAnswers.includes(val)) { correctNonRenewables++; }
        });
        if(correctNonRenewables === 3) score++;

        showResult('ss3', score, total);
    }

    if (section === 'ss4') {
        let total = 9;
        if(checkInput('ss5_1', ['عمرو بن العاص', 'عمر بن العاص'])) score++;
        if(checkInput('ss5_2', ['الجلندى', 'جيفر وعبد'])) score++;
        if(checkInput('ss5_3', 'صحار')) score++;
        
        // Institutions (Dropdowns)
        if (checkSelect('ss5_inst1', 'khadamia')) score++;
        if (checkSelect('ss5_inst2', 'qadaia')) score++;
        if (checkSelect('ss5_inst3', 'amnia')) score++;

        // Pollution
        if(checkInput('ss5_pol1', 'الأمطار الحمضية')) score++;
        if(checkInput('ss5_pol2', ['تفاعل غازات', 'أكاسيد الكبريت'])) score++; 
        if(checkInput('ss5_pol3', ['الغلاف الجوي', 'الغلاف الحيوي'])) score++;

        showResult('ss4', score, total); 
    }
}