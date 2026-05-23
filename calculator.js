const display = document.getElementById('display');

// Helper to append value
const appendToDisplay = (value) => {
  display.value += value;
};

// Number buttons
['one','two','three','four','five','six','seven','eight','nine','zero'].forEach(num => {
  document.querySelector(`.${num}`).addEventListener('click', () => {
    appendToDisplay(document.querySelector(`.${num}`).textContent);
  });
});

// Operator buttons with symbol mapping
document.querySelector('.add').addEventListener('click', () => appendToDisplay('+'));
document.querySelector('.sub').addEventListener('click', () => appendToDisplay('-')); // Use '-' not '–'
document.querySelector('.mul').addEventListener('click', () => appendToDisplay('×')); // Use '*' not '×'
document.querySelector('.div').addEventListener('click', () => appendToDisplay('÷')); // Use '/' not '÷'

// Backspace button
document.querySelector('.backspace').addEventListener('click', () => {
  display.value = display.value.slice(0, -1);
});

// Equals button
document.querySelector('.equals').addEventListener('click', () => {
  try {
    // Replace display symbols with JS operators before evaluating
    let expression = display.value
      .replace(/÷/g, '/')
      .replace(/×/g, '*')
      .replace(/–/g, '-');
    
    display.value = eval(expression);
  } catch {
    display.value = 'Error';
  }
  
});