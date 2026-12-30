const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '×' : '☰';
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
    });
  });
}

const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}

const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const businessEmail = 'josephatmwalugha32@gmail.com';
    const data = new FormData(this);

    const subject = encodeURIComponent(
      'Website enquiry from ' + data.get('name')
    );

    const body = encodeURIComponent(
      'Name: ' + data.get('name') +
      '\\nEmail: ' + data.get('email') +
      '\\nService: ' + data.get('service') +
      '\\n\\nProject details:\\n' + data.get('message')
    );

    window.location.href =
      'mailto:' + businessEmail +
      '?subject=' + subject + '&body=' + body;
  });
}
