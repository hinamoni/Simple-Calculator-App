let output = document.getElementById("ot");
let currentInput = "";
let shouldResetDisplay = false;

function display(value) {
    if (shouldResetDisplay) {
        output.value = "";
        shouldResetDisplay = false;
    }
    
    if (isOperator(value) && isOperator(output.value.slice(-1))) {
        return;
    }
    
    if (value === '.' && getCurrentNumber().includes('.')) {
        return;
    }
    
    output.value += value;
}

function clr() {
    output.value = "";
    currentInput = "";
}

function del() {
    output.value = output.value.slice(0, -1);
}

function calculate() {
    try {
        if (output.value === "") return;
        
        let expression = output.value;
        
        expression = expression.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');
        
        let result = eval(expression);
        
        if (!isFinite(result)) {
            output.value = "Error";
            shouldResetDisplay = true;
            return;
        }
    
        result = Math.round(result * 100000000) / 100000000;
        
        output.value = result;
        shouldResetDisplay = true;
        
    } catch (error) {
        output.value = "Error";
        shouldResetDisplay = true;
    }
}

function isOperator(char) {
    return ['+', '-', '*', '/', '%'].includes(char);
}

function getCurrentNumber() {
    const value = output.value;
    const operators = ['+', '-', '*', '/', '%'];
    let lastOperatorIndex = -1;
    
    for (let i = value.length - 1; i >= 0; i--) {
        if (operators.includes(value[i])) {
            lastOperatorIndex = i;
            break;
        }
    }
    
    return value.substring(lastOperatorIndex + 1);
}

document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if ('0123456789+-*/.%='.includes(key) || key === 'Enter' || key === 'Backspace' || key === 'Delete' || key === 'Escape') {
        event.preventDefault();
    }
    
    if ('0123456789'.includes(key)) {
        display(key);
    }
    
    else if (key === '+') {
        display('+');
    }
    else if (key === '-') {
        display('-');
    }
    else if (key === '*') {
        display('*');
    }
    else if (key === '/') {
        display('/');
    }
    else if (key === '%') {
        display('%');
    }
    
    
    else if (key === '.') {
        display('.');
    }
    
    
    else if (key === 'Enter' || key === '=') {
        calculate();
    }
    

    else if (key === 'Escape') {
        clr();
    }
    

    else if (key === 'Backspace' || key === 'Delete') {
        del();
    }
});


window.onload = function() {
    output.focus();
};


output.addEventListener('blur', function() {
    setTimeout(() => output.focus(), 0);
});