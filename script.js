const resultInput = document.getElementById('result');
let lastInputIsOperator = false;

function appendNumber(number) {
    resultInput.value += number;
    lastInputIsOperator = false;
}

function appendOperator(operator) {
    if (lastInputIsOperator) {
        // Replace the last operator with the new one
        resultInput.value = resultInput.value.slice(0, -1) + operator;
    } else if (resultInput.value !== '') {
        resultInput.value += operator;
        lastInputIsOperator = true;
    }
}

function clearResult() {
    resultInput.value = '';
    lastInputIsOperator = false;
}

function deleteLast() {
    resultInput.value = resultInput.value.slice(0, -1);
    lastInputIsOperator = false; // This might not be accurate, but it's a safe default
}

function calculateResult() {
    try {
        resultInput.value = eval(resultInput.value);
        lastInputIsOperator = false;
    } catch (error) {
        resultInput.value = 'Error';
    }
}