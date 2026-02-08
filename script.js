const resultsList = document.getElementById('results');
new URLSearchParams(window.location.search).forEach((value, key) => {
    const item = document.createElement('p');
    item.classList.add('result-row');
    item.innerHTML = `
        <span class="result-key">${key}:</span>
        <span class="result-value">${value}</span>
        `;
    resultsList.append(item);
});