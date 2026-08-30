const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons button');

let expression = '';

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const value = btn.dataset.value;

    if (value === 'C') {
      expression = '';
    } else if (value === '←') {
      expression = expression.slice(0, -1);
    } else if (value === '=') {
      expression = calculate(expression);
    } else if (value === '%') {
      expression += '/100';
    } else {
      expression += value;
    }

    display.value = expression;
  });
});

function calculate(expr) {
  try {
    // Only allow digits, operators, dot, parentheses
    if (!/^[0-9+\-*/.() ]+$/.test(expr)) return 'Error';
    // eslint-disable-next-line no-new-func
    const result = Function(`"use strict"; return (${expr})`)();
    if (!isFinite(result)) return 'Error';
    return String(result);
  } catch {
    return 'Error';
  }
}

document.addEventListener('keydown', (e) => {
  if (/[0-9+\-*/.]/.test(e.key)) {
    expression += e.key;
    display.value = expression;
  } else if (e.key === 'Enter') {
    expression = calculate(expression);
    display.value = expression;
  } else if (e.key === 'Backspace') {
    expression = expression.slice(0, -1);
    display.value = expression;
  } else if (e.key === 'Escape') {
    expression = '';
    display.value = expression;
  }
});