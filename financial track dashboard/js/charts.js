function getColors() {
    return {
        income: isDark ? '#00e5a0' : '#00a870',
        expense: isDark ? '#ff4d6d' : '#e0294a',
        accent: isDark ? '#5b7fff' : '#4060e0',
        text: isDark ? '#9ca3af' : '#6b7280',
        grid: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
        surface: isDark ? '#1a1d26' : '#f9fafb',
    };
}

function updateCharts() {
    const c = getColors();
    const days = getLast7Days();
    const lineIncome = days.map(d => transactions.filter(t => t.date === d && t.type === 'income').reduce((s, t) => s + t.amount, 0));
    const lineExpense = days.map(d => transactions.filter(t => t.date === d && t.type === 'expense').reduce((s, t) => s + t.amount, 0));
    const lineLabels = days.map(d => new Date(d + 'T00:00:00').toLocaleDateString('tr-TR', { weekday: 'short', day: 'numeric' }));

    if (lineChart) lineChart.destroy();
    lineChart = new Chart(document.getElementById('lineChart'), {
        type: 'line',
        data: {
            labels: lineLabels,
            datasets: [
                { label: 'Gelir', data: lineIncome, borderColor: c.income, backgroundColor: c.income + '22', tension: 0.4, fill: true, pointBackgroundColor: c.income, pointRadius: 4 },
                { label: 'Gider', data: lineExpense, borderColor: c.expense, backgroundColor: c.expense + '22', tension: 0.4, fill: true, pointBackgroundColor: c.expense, pointRadius: 4 }
            ]
        },
        options: chartOpts(c)
    });
    const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    if (doughnutChart) doughnutChart.destroy();
    doughnutChart = new Chart(document.getElementById('doughnutChart'), {
        type: 'doughnut',
        data: {
            labels: ['Gelir', 'Gider'],
            datasets: [{ data: [totalIncome || 1, totalExpense || 0], backgroundColor: [c.income, c.expense], borderWidth: 0, hoverOffset: 6 }]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            cutout: '68%',
            plugins: {
                legend: { position: 'bottom', labels: { color: c.text, font: { family: 'Syne', size: 11 }, padding: 16 } },
                tooltip: { callbacks: { label: ctx => ' ₺' + ctx.parsed.toLocaleString('tr-TR') } }
            }
        }
    });
    const cats = {};
    transactions.filter(t => t.type === 'expense').forEach(t => { cats[t.cat] = (cats[t.cat] || 0) + t.amount; });
    const catKeys = Object.keys(cats);
    const catVals = catKeys.map(k => cats[k]);
    const PALETTE = ['#5b7fff', '#ff4d6d', '#00e5a0', '#fbbf24', '#a78bfa', '#34d399', '#f87171', '#60a5fa', '#f472b6', '#fb923c'];

    if (barChart) barChart.destroy();
    barChart = new Chart(document.getElementById('barChart'), {
        type: 'bar',
        data: {
            labels: catKeys.length ? catKeys : ['—'],
            datasets: [{
                label: 'Gider',
                data: catVals.length ? catVals : [0],
                backgroundColor: catKeys.map((_, i) => PALETTE[i % PALETTE.length] + 'cc'),
                borderColor: catKeys.map((_, i) => PALETTE[i % PALETTE.length]),
                borderWidth: 1,
                borderRadius: 8,
            }]
        },
        options: { ...chartOpts(c), plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => ' ₺' + ctx.parsed.y.toLocaleString('tr-TR') } } } }
    });
}

function chartOpts(c) {
    return {
        responsive: true, maintainAspectRatio: false,
        plugins: {
            legend: { labels: { color: c.text, font: { family: 'Syne', size: 11 }, padding: 14 } },
            tooltip: { backgroundColor: '#0a0b0f', titleColor: c.text, bodyColor: c.text, borderColor: '#252833', borderWidth: 1 }
        },
        scales: {
            x: { ticks: { color: c.text, font: { family: 'JetBrains Mono', size: 10 } }, grid: { color: c.grid } },
            y: { ticks: { color: c.text, font: { family: 'JetBrains Mono', size: 10 }, callback: v => '₺' + v.toLocaleString('tr-TR') }, grid: { color: c.grid } }
        }
    };
}