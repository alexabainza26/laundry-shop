const form = document.querySelector('.estimator');
const service = document.querySelector('#service');
const weightInput = document.querySelector('#weight');
const error = document.querySelector('#weight-error');
const total = document.querySelector('.total');

// Knows nothing about the page, so you can test it in the console: estimateTotal(45, 5) returns 225.
function estimateTotal(pricePerKilo, kilos) {
  return pricePerKilo * kilos;
}

function weightProblem() {
  // An input's value is always text. A number field also gives empty text when someone types letters.
  if (weightInput.value === '') return 'Enter the weight as a number, such as 5 or 3.5.';
  if (Number(weightInput.value) <= 0) return 'Enter a weight above 0 kilos.';
  return '';
}

function showEstimate() {
  const problem = weightProblem();
  error.textContent = problem;
  weightInput.setAttribute('aria-invalid', String(problem !== ''));

  if (problem) {
    total.textContent = '';
    return false;
  }

  const amount = estimateTotal(Number(service.value), Number(weightInput.value));
  total.textContent = `Estimated total: ${amount.toLocaleString('en-PH', { style: 'currency', currency: 'PHP' })}`;
  return true;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!showEstimate()) weightInput.focus();
});

// After the first estimate or error, keep the result in step with what the visitor changes.
form.addEventListener('input', () => {
  if (total.textContent || error.textContent) showEstimate();
});
