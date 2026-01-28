 window.addEventListener('load', () => {
               console.log('JS has been run.');
    
            const numberBlocks = document.querySelectorAll('.number');
            const targets = [3197, 319763, 31980];
    
        numberBlocks.forEach((block, index) => {
        const numSpans = block.querySelectorAll('.num');
        const target = targets[index];
        startCounter(numSpans, target);
    });
    
    function startCounter(spans, target) {
        let current = 0;
        const speed = 30; 
        const step = Math.ceil(target / (7000 / speed));
        
        const timer = setInterval(() => {
            current += step;
            
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            updateDigits(spans, current);
        }, speed);
    }
    
       function updateDigits(spans, number) {
        const numStr = number.toString();
        const totalDigits = spans.length;
        
        let displayStr = numStr;
        if (numStr.length < totalDigits) {
            displayStr = '0'.repeat(totalDigits - numStr.length) + numStr;
        }
        
        for (let i = 0; i < totalDigits; i++) {
            const digitIndex = displayStr.length - totalDigits + i;
            spans[i].textContent = displayStr[digitIndex] || '0';
        }
    }
});