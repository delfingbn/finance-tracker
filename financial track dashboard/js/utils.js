function fmt(n) {
    return '₺' + n.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function formatDate(d) {
    return new Date(d + 'T00:00:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });
}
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

function getLast7Days() {
    const days = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date(); d.setDate(d.getDate() - i);
        days.push(d.toISOString().split('T')[0]);
    }
    return days;
}  