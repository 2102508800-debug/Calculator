const calcDisplay = document.querySelector('#calcDisplay');

let lastInput = '';

document.querySelectorAll('.calcBtn').forEach((btn) => {
    if (!'+-*/'.includes(btn.innerText)) {
        btn.addEventListener('click', () => {
            lastInput = btn.innerText;
            calcDisplay.value += btn.innerText;
        });
    } else {
        btn.addEventListener('click', () => {
            if ('+-*/'.includes(lastInput)) {
                lastInput = btn.innerText;
                calcDisplay.value = calcDisplay.value.slice(0, -1);
                calcDisplay.value += btn.innerText;
            } else {
                lastInput = btn.innerText;
                calcDisplay.value += btn.innerText;
            }
        });
    }
});

document.querySelector('#clearCalc').addEventListener('click', () => {
    calcDisplay.value = '';
});

document.querySelector('#equalCalc').addEventListener('click', () => {
    try {
        calcDisplay.value = eval(calcDisplay.value);
    } catch (e) {
        calcDisplay.value = 'Invalid Expression';
    }
});