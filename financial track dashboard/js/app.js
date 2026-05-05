function addTransaction() {
    const desc = document.getElementById('txDesc').value.trim();
    const amount = parseFloat(document.getElementById('txAmount').value);
    const cat = document.getElementById('txCat').value;
    const date = document.getElementById('txDate').value || new Date().toISOString().split('T')[0];

    if (!desc) { shake('txDesc'); return; }
    if (!amount || amount <= 0) { shake('txAmount'); return; }

    transactions.unshift({ id: Date.now(), desc, amount, type: currentType, cat, date });

    save();
    render();

    document.getElementById('txDesc').value = '';
    document.getElementById('txAmount').value = '';
}

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    save();
    render();
}

function clearAll() {
    if (!transactions.length) return;
    if (confirm('Tüm işlemleri silmek istediğinize emin misiniz?')) {
        transactions = [];
        save();
        render();
    }
}


document.getElementById('txDate').value = new Date().toISOString().split('T')[0];
applyTheme();
render();