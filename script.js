// 🔹 Transactions Data
const transactions = [
  { name: "Food", amount: -500 },
  { name: "Salary", amount: 20000 },
  { name: "Shopping", amount: -2000 },
  { name: "Freelance", amount: 5000 }
];

// 🔹 Get list element
const list = document.getElementById("transactionList");

// 🔹 Show transactions
transactions.forEach(t => {
  const li = document.createElement("li");

  li.innerHTML = `
    <span>${t.name}</span>
    <span style="color:${t.amount < 0 ? 'red' : 'green'}">
      ₹${t.amount}
    </span>
  `;

  list.appendChild(li);
});

// 🔹 Chart (Graph)
const ctx = document.getElementById('myChart');

if (ctx) {
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Income', 'Expenses'],
      datasets: [{
        label: 'Finance',
        data: [20000, 10000],
        backgroundColor: ['#4CAF50', '#f44336']
      }]
    },
    options: {
      responsive: true
    }
  });
}