let transactions = JSON.parse(localStorage.getItem('ft_transactions') || '[]');
let currentType = 'income';
let currentFilter = 'all';
let lineChart, doughnutChart, barChart;
let isDark = localStorage.getItem('ft_theme') !== 'light';

const CATEGORY_ICONS = {
    'Genel': '📦', 'Maaş': '💼', 'Market': '🛒', 'Fatura': '💡',
    'Kira': '🏠', 'Ulaşım': '🚗', 'Sağlık': '❤️', 'Eğlence': '🎉',
    'Yatırım': '📈', 'Diğer': '✨'
};