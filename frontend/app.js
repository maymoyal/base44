// Shared utilities for all pages

async function apiFetch(path, options = {}) {
    const url = API_BASE + path;
    const res = await fetch(url, {
        headers: { 'Content-Type': 'application/json', ...options.headers },
        ...options,
        body: options.body ? JSON.stringify(options.body) : undefined,
    });
    if (!res.ok) {
        const text = await res.text();
        throw new Error(text || res.statusText);
    }
    if (res.status === 204) return null;
    return res.json();
}

const api = {
    get:    (path)          => apiFetch(path),
    post:   (path, body)    => apiFetch(path, { method: 'POST', body }),
    put:    (path, body)    => apiFetch(path, { method: 'PUT', body }),
    patch:  (path, body)    => apiFetch(path, { method: 'PATCH', body }),
    delete: (path)          => apiFetch(path, { method: 'DELETE' }),
};

function showToast(msg, isError = false) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.className = `fixed bottom-4 left-1/2 -translate-x-1/2 px-6 py-3 rounded-lg text-white z-50 transition-opacity
        ${isError ? 'bg-red-600' : 'bg-green-600'}`;
    t.style.opacity = '1';
    setTimeout(() => t.style.opacity = '0', 3000);
}

function formatDate(d) {
    if (!d) return '';
    return new Date(d).toLocaleDateString('he-IL');
}

function formatCurrency(n) {
    return '₪' + Number(n || 0).toLocaleString('he-IL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function statusBadge(status) {
    const map = {
        'Draft':     'bg-gray-100 text-gray-700',
        'Sent':      'bg-blue-100 text-blue-700',
        'Approved':  'bg-green-100 text-green-700',
        'Rejected':  'bg-red-100 text-red-700',
        'Cancelled': 'bg-orange-100 text-orange-700',
    };
    const cls = map[status] || 'bg-gray-100 text-gray-600';
    const labels = { Draft: 'טיוטה', Sent: 'נשלחה', Approved: 'אושרה', Rejected: 'נדחתה', Cancelled: 'בוטלה' };
    return `<span class="px-2 py-1 rounded-full text-xs font-medium ${cls}">${labels[status] || status}</span>`;
}

// Navbar injection
document.addEventListener('DOMContentLoaded', () => {
    const nav = document.getElementById('navbar');
    if (!nav) return;
    const page = window.location.pathname.split('/').pop() || 'index.html';
    const links = [
        { href: 'index.html',     label: 'לוח בקרה' },
        { href: 'new-quote.html', label: 'הצעת מחיר חדשה' },
        { href: 'quotes.html',    label: 'הצעות מחיר' },
        { href: 'customers.html', label: 'לקוחות' },
        { href: 'products.html',  label: 'מוצרים' },
        { href: 'suppliers.html', label: 'ספקים' },
    ];
    nav.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
            <span class="text-xl font-bold text-blue-600">Comvia</span>
            <div class="flex gap-2 flex-wrap">
                ${links.map(l => `
                    <a href="${l.href}" class="px-3 py-2 rounded-lg text-sm font-medium transition-colors
                        ${page === l.href ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}">
                        ${l.label}
                    </a>`).join('')}
            </div>
        </div>`;
});
