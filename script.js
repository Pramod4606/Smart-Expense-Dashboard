const expenseName = document.getElementById('expenseName');
const expenseAmount = document.getElementById('expenseAmount');
const expenseCategory = document.getElementById('expenseCategory');
const expenseList = document.getElementById('expenseList');
const totalAmount = document.getElementById('totalAmount');
const addBtn = document.getElementById('addBtn');
const toggleMode = document.getElementById('toggleMode');

let total = 0;
let expenses = {};

const ctx = document.getElementById('expenseChart').getContext('2d');
const expenseChart = new Chart(ctx, {
  type: 'pie',
  data: {
    labels: ['Food', 'Travel', 'Bills', 'Others'],
    datasets: [{
      label: 'Expense',
      data: [0, 0, 0, 0],
      backgroundColor: [
        '#FF6384',
        '#36A2EB',
        '#FFCE56',
        '#4BC0C0'
      ]
    }]
  }
});

addBtn.addEventListener('click', addExpense);
toggleMode.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

function addExpense() {
  const name = expenseName.value.trim();
  const amount = parseFloat(expenseAmount.value);
  const category = expenseCategory.value;

  if(name === '' || isNaN(amount) || amount <= 0) {
    alert('Please enter valid name and amount');
    return;
  }

  const li = document.createElement('li');
  li.innerHTML = `${name} - ₹${amount.toFixed(2)} (${category}) <button class="deleteBtn">❌</button>`;
  expenseList.appendChild(li);

  li.querySelector('.deleteBtn').addEventListener('click', () => {
    total -= amount;
    expenses[category] -= amount;
    updateTotal();
    updateChart();
    expenseList.removeChild(li);
  });

  total += amount;
  if(!expenses[category]) expenses[category] = 0;
  expenses[category] += amount;

  updateTotal();
  updateChart();

  expenseName.value = '';
  expenseAmount.value = '';
}

function updateTotal() {
  totalAmount.textContent = total.toFixed(2);
}

function updateChart() {
  expenseChart.data.datasets[0].data = [
    expenses['Food'] || 0,
    expenses['Travel'] || 0,
    expenses['Bills'] || 0,
    expenses['Others'] || 0
  ];
  expenseChart.update();
}