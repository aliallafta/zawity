// ================= TEXT INPUT LOGIC (SYMBOLS) =================
function checkInput(id, correctAnswer) {
    const input = document.getElementById(id);
    let val = input.value.trim();
    
    // Remove spaces for better matching
    val = val.replace(/\s+/g, '');
    const cleanAns = correctAnswer.replace(/\s+/g, '');

    if (val === cleanAns) {
        input.classList.remove('wrong'); input.classList.add('correct');
        return true;
    } else {
        input.classList.remove('correct'); input.classList.add('wrong');
        return false;
    }
}

function showResult(sectionId, score, total) {
    const banner = document.getElementById('res-' + sectionId);
    if(!banner) return;
    
    banner.style.display = 'block';
    banner.innerText = `النتيجة: ${score} من أصل ${total}`;
    if (score === total) banner.style.background = '#2ECC71';
    else if (score >= total / 2) banner.style.background = '#F39C12';
    else banner.style.background = '#E74C3C';
    window.scrollTo({ top: 100, behavior: 'smooth' });
}

function checkSection(section) {
    if (section === 'symbols') {
        let score = 0;
        let total = 4;
        
        // Answers based on the mirror reflection in the PDF
        if(checkInput('s1', 'ج')) score++;
        if(checkInput('s2', 'و')) score++;
        if(checkInput('s3', 'ت')) score++;
        if(checkInput('s4', 'ح')) score++;

        showResult('symbols', score, total);
    }
}

// ================= CANVAS DRAWING LOGIC =================

// Helper function to draw a grid
function drawGrid(ctx, width, height, cellSize) {
    ctx.strokeStyle = '#E0E0E0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= width; i += cellSize) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, height); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(width, i); ctx.stroke();
    }
}

// Helper function to draw a shape
function drawShape(ctx, points, color = '#333', lineWidth = 3) {
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineJoin = 'round';
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.closePath();
    ctx.stroke();
}

// Initialize Canvases
function setupCanvas(canvasId, baseDrawFunction) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const cellSize = 25; // 14x14 grid

    let isDrawing = false;

    // Function to redraw the background (grid + base shape)
    function redrawBackground() {
        ctx.clearRect(0, 0, width, height);
        drawGrid(ctx, width, height, cellSize);
        baseDrawFunction(ctx, cellSize);
    }

    // Initial draw
    redrawBackground();

    // Drawing Events
    const startDrawing = (e) => {
        isDrawing = true;
        draw(e);
    };
    const stopDrawing = () => { isDrawing = false; ctx.beginPath(); };
    const draw = (e) => {
        if (!isDrawing) return;
        
        // Get correct mouse/touch coordinates
        const rect = canvas.getBoundingClientRect();
        let clientX = e.clientX;
        let clientY = e.clientY;
        
        if (e.touches) {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        }

        const x = clientX - rect.left;
        const y = clientY - rect.top;

        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#4A90E2'; // Blue drawing color

        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, y);
    };

    // Mouse events
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);

    // Touch events
    canvas.addEventListener('touchstart', (e) => { e.preventDefault(); startDrawing(e); }, {passive: false});
    canvas.addEventListener('touchmove', (e) => { e.preventDefault(); draw(e); }, {passive: false});
    canvas.addEventListener('touchend', stopDrawing);

    // Clear Button Logic
    canvas.clearDrawing = function() {
        redrawBackground();
    };
}

// Global function to handle clear button
function clearCanvas(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (canvas && canvas.clearDrawing) {
        canvas.clearDrawing();
    }
}

// Setup all canvases on page load
window.addEventListener('load', () => {
    // Canvas 1: Vertical Mirror Line, shape on the right
    setupCanvas('canvas-reflect1', (ctx, cs) => {
        // Draw Mirror Line (Center)
        ctx.beginPath();
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 3;
        ctx.setLineDash([5, 5]);
        ctx.moveTo(175, 0);
        ctx.lineTo(175, 350);
        ctx.stroke();
        ctx.setLineDash([]); // Reset

        // Draw Shape (Quadrilateral on the right)
        drawShape(ctx, [
            {x: 225, y: 100}, 
            {x: 300, y: 150}, 
            {x: 275, y: 250}, 
            {x: 200, y: 200}
        ]);
    });

    // Canvas 2: Horizontal Mirror Line, shape on the bottom
    setupCanvas('canvas-reflect2', (ctx, cs) => {
        // Draw Mirror Line (Center)
        ctx.beginPath();
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 3;
        ctx.setLineDash([5, 5]);
        ctx.moveTo(0, 175);
        ctx.lineTo(350, 175);
        ctx.stroke();
        ctx.setLineDash([]);

        // Draw Shape (Pentagon on the bottom)
        drawShape(ctx, [
            {x: 50, y: 225}, 
            {x: 100, y: 225}, 
            {x: 150, y: 275}, 
            {x: 100, y: 325}, 
            {x: 50, y: 300}
        ]);
    });

    // Canvas 3: Translation
    setupCanvas('canvas-trans1', (ctx, cs) => {
        // Draw Original Shape (Trapezoid on top right)
        drawShape(ctx, [
            {x: 225, y: 75}, 
            {x: 300, y: 75}, 
            {x: 325, y: 125}, 
            {x: 200, y: 125}
        ]);
    });

    // Canvas 4: Translation
    setupCanvas('canvas-trans2', (ctx, cs) => {
        // Draw Original Shape (Square on bottom left)
        drawShape(ctx, [
            {x: 50, y: 250}, 
            {x: 100, y: 250}, 
            {x: 100, y: 300}, 
            {x: 50, y: 300}
        ]);
    });
});