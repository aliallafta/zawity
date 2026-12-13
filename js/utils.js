// Normalize Arabic numbers to English for checking
function normalizeText(text) {
    if (!text) return "";
    const arabicNums = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩','٫',','];
    const engNums = ['0','1','2','3','4','5','6','7','8','9','.','.'];
    let normalized = text.trim();
    for (let i = 0; i < arabicNums.length; i++) {
        normalized = normalized.replace(new RegExp(arabicNums[i], 'g'), engNums[i]);
    }
    return parseFloat(normalized) || normalized;
}

// Switch Tabs inside a test
function openTab(tabName, event) {
    const container = event.target.closest('.worksheet-container');
    container.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    container.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    
    container.querySelector('#' + tabName).classList.add('active');
    event.target.classList.add('active');
}