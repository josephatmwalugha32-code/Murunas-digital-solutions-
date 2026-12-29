const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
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
document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit', function(event) {
  event.preventDefault();
  // Replace this address with the official Murunas Digital Solutions email.
  const businessEmail = 'YOUR-BUSINESS-EMAIL@example.com';
  if (businessEmail === 'YOUR-BUSINESS-EMAIL@example.com') {
    document.getElementById('formNote').textContent =
      'The design is ready. To receive enquiries, replace YOUR-BUSINESS-EMAIL@example.com in script.js with your real business email.';
    return;
  }
  const data = new FormData(this);
  const subject = encodeURIComponent('Website enquiry from ' + data.get('name'));
  const body = encodeURIComponent(
    'Name: ' + data.get('name') + '\\nEmail: ' + data.get('email') +
    '\\nService: ' + data.get('service') + '\\n\\nProject details:\\n' + data.get('message')
  );
  window.location.href = 'mailto:' + businessEmail + '?subject=' + subject + '&body=' + body;
});
