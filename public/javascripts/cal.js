function addLine(button) {
    const container = document.getElementById('input-container');
    const line = document.createElement('div');
    line.className = 'line';
    line.innerHTML = `
      <input type="text" placeholder="Enter your name" />
      <select>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="INR">INR</option>
        <option value="JPY">JPY</option>
      </select>
      <input type="number" placeholder="Money spent" />
      <button onclick="addLine(this)">+</button>
    `;

    container.appendChild(line);
    button.disabled = true;
  }
 
  
  function submitData() {
    const lines = document.querySelectorAll('.line');
    var names = [];
    var amounts = [];

    lines.forEach(line => {
      const nameInput = line.querySelector('input[type="text"]');
      const amountInput = line.querySelector('input[type="number"]');

      if (nameInput && amountInput) {
        const name = nameInput.value.trim();
        const amount = parseFloat(amountInput.value);

        if (name && !isNaN(amount)) {
          names.push(name);
          amounts.push(amount);
        }
      }
    })
    
    const data = { names, amounts };
    localStorage.setItem('data', JSON.stringify({ names, amounts }));
      const queryParams = new URLSearchParams(data).toString();
      window.location.href = `/submit?${queryParams}`;
  };
 
 
  