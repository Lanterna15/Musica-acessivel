document.addEventListener('DOMContentLoaded', function() {
    const title = document.querySelector('h1');
    title.addEventListener('click', function() {
        alert('Você clicou no título "Plano Perfeito"! 🖤');
    });

    const btn = document.getElementById('acessibilidade-btn');
    btn.addEventListener('click', function() {
        document.body.classList.toggle('acessibilidade');
    });
});
