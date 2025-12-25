// JavaScript for news4data

// Home page read more
document.querySelectorAll('.read-more').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        alert('The full article will be opened soon!');
    });
});

document.querySelectorAll('.sidebar ul li a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        alert('The sidebar news will be opened soon!');
    });
});

// Contact form
if (document.getElementById('contact-form')) {
    document.getElementById('contact-form').addEventListener('submit', function(e) {
        e.preventDefault();
        // Simulate form submission
        document.getElementById('success-message').style.display = 'block';
        this.reset();
        setTimeout(() => {
            document.getElementById('success-message').style.display = 'none';
        }, 5000);
    });
}
