document.addEventListener('DOMContentLoaded', () => {
  // Contact form submission
  const contactForm = document.getElementById('contactForm');
  const successMsg = document.getElementById('successMsg');
  const errorMsg = document.getElementById('errorMsg');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const data = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
      };

      try {
        const res = await fetch('http://localhost:5000/submit-form', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });

        const result = await res.json();

        if (res.ok) {
          successMsg.textContent = result.success;
          errorMsg.textContent = '';
          contactForm.reset();
        } else {
          errorMsg.textContent = result.error;
          successMsg.textContent = '';
        }
      } catch (err) {
        errorMsg.textContent = 'Failed to connect to backend.';
        successMsg.textContent = '';
      }
    });
  }

  // Booking form submission (for booking.html)
  const bookingForm = document.getElementById('bookingForm');
  const bookingSuccessMsg = document.getElementById('bookingSuccessMsg');
  const bookingErrorMsg = document.getElementById('bookingErrorMsg');

  if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const serviceType = document.getElementById('serviceType').value;
      
      const data = {
        name: document.getElementById('bookingName').value,
        email: document.getElementById('bookingEmail').value,
        phone: document.getElementById('bookingPhone').value,
        service_type: serviceType,
        booking_date: document.getElementById('bookingDate').value,
        special_requests: document.getElementById('specialRequests').value
      };

      try {
        const res = await fetch('http://localhost:5000/submit-booking', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });

        const result = await res.json();

        if (res.ok) {
          bookingSuccessMsg.textContent = result.success;
          bookingErrorMsg.textContent = '';
          bookingForm.reset();
        } else {
          bookingErrorMsg.textContent = result.error;
          bookingSuccessMsg.textContent = '';
        }
      } catch (err) {
        bookingErrorMsg.textContent = 'Failed to connect to backend.';
        bookingSuccessMsg.textContent = '';
      }
    });
  }

  // Navbar scroll behavior
  const navbar = document.getElementById('mainNavbar');
  let lastScroll = 0;
  
  if (navbar) {
    navbar.classList.add('fixed-top');
    
    window.addEventListener('scroll', function() {
      const currentScroll = window.pageYOffset;
      
      if (currentScroll <= 0) {
        navbar.classList.remove('navbar-hidden');
        return;
      }
      
      if (currentScroll > lastScroll && !navbar.classList.contains('navbar-hidden')) {
        navbar.classList.add('navbar-hidden');
      } else if (currentScroll < lastScroll && navbar.classList.contains('navbar-hidden')) {
        navbar.classList.remove('navbar-hidden');
      }
      
      lastScroll = currentScroll;
    });
    
    // Close navbar when clicking on a link (for mobile)
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        const collapse = document.querySelector('.navbar-collapse');
        if (collapse.classList.contains('show')) {
          const bsCollapse = new bootstrap.Collapse(collapse, {
            toggle: false
          });
          bsCollapse.hide();
        }
      });
    });
  }
});