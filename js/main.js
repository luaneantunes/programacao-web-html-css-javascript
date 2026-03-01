// navegação suave para os links do menu
const links = document.querySelectorAll('nav a');

for (const link of links) {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const target = document.getElementById(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// botão whatsapp com alerta e redirecionamento
const btn = document.querySelector('.btn.whatsapp');
if (btn) {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        alert('Vamos conversar pelo WhatsApp!');
        // exemplo: redireciona para link real
        window.location.href = 'https://wa.me/';
    });
}
