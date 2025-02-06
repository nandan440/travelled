// Retrieve data from localStorage
const storedData = localStorage.getItem('data');

if (!storedData) {
  document.body.innerHTML = `
    <div class="no-data-container">
      <h1>No Data Found</h1>
      <p>Please go back to the input page and submit the details again.</p>
      <a href="/cal" class="back-btn">Go Back</a>
    </div>
  `;
} else {
  const { names, amounts } = JSON.parse(storedData);

  const transactions = minimizeTransactions(names, amounts);

  document.body.innerHTML = `
    <div class="result-container">
      <h1>Expense Settlement</h1>
      <div class="transactions-container">
        <ul>
          ${transactions.map(trx => `<li>${trx}</li>`).join('')}
        </ul>
      </div>
      <a href="/" class="back-btn">Go Back</a>
    </div>
  `;
}

const style = document.createElement('style');
style.textContent = `
  /* Import fonts if desired */
@import url('https://fonts.googleapis.com/css?family=Comfortaa:400,300,700');

/* Animated Gradient Background */
body {
  margin: 0;
  padding: 0;
  font-family: 'Arial', sans-serif;
  background: linear-gradient(270deg, #ff6ec4, #7873f5, #4ADEDE, #FEC260);
  background-size: 800% 800%;
  animation: gradientAnimation 20s ease infinite;
  color: #fff;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

@keyframes gradientAnimation {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

/* Glassmorphism Container for Page Content */
.container {
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 20px 30px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
  text-align: center;
  max-width: 800px;
  width: 90%;
}

/* Headings Styling */
h1 {
  font-size: 2.5em;
  margin-bottom: 20px;
  text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.4);
}

/* (Optional) If you have other elements in your JS-injected pages,
   you can include additional styles below */

/* No Data / Result Containers (for injected JS content) */
.no-data-container,
.result-container {
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 20px 30px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
  text-align: center;
  max-width: 800px;
  width: 90%;
  margin: 20px;
}

.no-data-container h1,
.result-container h1 {
  font-size: 2.5em;
  margin-bottom: 20px;
  text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.4);
}

/* Back Button Styling */
.back-btn {
  display: inline-block;
  margin-top: 20px;
  padding: 12px 20px;
  font-size: 1em;
  text-decoration: none;
  color: #fff;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 8px;
  transition: background 0.3s ease, transform 0.2s ease;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
}

.back-btn:hover {
  background: rgba(0, 0, 0, 0.5);
  transform: translateY(-2px);
}

`;
document.head.appendChild(style);

function minimizeTransactions(names, moneySpent) {
  const totalMoney = moneySpent.reduce((sum, spent) => sum + spent, 0);
  const average = totalMoney / names.length;

  const netBalance = moneySpent.map(spent => spent - average);
  let creditors = [];
  let debtors = [];

  netBalance.forEach((balance, idx) => {
    if (balance > 0) creditors.push({ name: names[idx], balance });
    if (balance < 0) debtors.push({ name: names[idx], balance });
  });

  const transactions = [];
  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const debtor = debtors[i];
    const creditor = creditors[j];
    const amount = Math.min(-debtor.balance, creditor.balance);

    transactions.push(`${debtor.name} gives ${amount.toFixed(2)} to ${creditor.name}`);
    debtor.balance += amount;
    creditor.balance -= amount;

    if (debtor.balance === 0) i++;
    if (creditor.balance === 0) j++;
  }

  return transactions;
}
