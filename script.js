document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('gen-btn');
    const resContainer = document.getElementById('res-container');

    btn.addEventListener('click', () => {
        // Отримуємо значення
        const rVal = document.getElementById('rows_num').value;
        const cVal = document.getElementById('cols_num').value;

        // Перетворюємо в числа
        const rows = parseInt(rVal);
        const cols = parseInt(cVal);

        // Перевірка
        if (isNaN(rows) || isNaN(cols) || rows <= 0 || cols <= 0) {
            alert("Please enter valid numbers!");
            return;
        }

        // Очищення попередньої таблиці
        resContainer.innerHTML = '';

        const table = document.createElement('table');

        for (let i = 0; i < rows; i++) {
            const tr = document.createElement('tr');
            for (let j = 0; j < cols; j++) {
                const td = document.createElement('td');
                td.textContent = `${i + 1}:${j + 1}`;
                tr.appendChild(td);
            }
            table.appendChild(tr);
        }

        resContainer.appendChild(table);
    });
});