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
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'جاري الإرسال... ⏳';
        submitBtn.disabled = true;

        const formData = new FormData(contactForm);

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });
            const data = await response.json();

            if (data.success) {
                const name = document.getElementById('name').value;
                formMessage.style.color = '#10b981';
                formMessage.textContent = `أهلاً بك يا ${name}! تم استلام طلبك في SND بنجاح، سنتواصل معك قريباً.`;
                contactForm.reset();
            } else {
                formMessage.style.color = '#ef4444';
                formMessage.textContent = 'حدث خطأ أثناء الإرسال، حاول مرة أخرى.';
            }
        } catch (error) {
            formMessage.style.color = '#ef4444';
            formMessage.textContent = 'تعذر الاتصال، تأكد من اتصالك بالإنترنت.';
        } finally {
            formMessage.classList.remove('hidden');
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}
