const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('snd_theme');

if (savedTheme === 'light') {
    document.body.classList.remove('dark-mode');
    themeToggle.textContent = '🌙';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('snd_theme', isDark ? 'dark' : 'light');
});

const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        formMessage.textContent = `أهلاً بك يا ${name}! تم استلام طلبك في SND بنجاح، سنتواصل معك قريباً.`;
        formMessage.classList.remove('hidden');
        contactForm.reset();
    });
}
