document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('notificationForm');
    
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const btn = document.querySelector('.btn-save');
        const originalText = btn.innerHTML;

        btn.innerHTML = '<i class="fas fa-check"></i> Salvo!';
        btn.style.backgroundColor = '#10b981';

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.backgroundColor = '#004e75';
        }, 2000);
    });
});