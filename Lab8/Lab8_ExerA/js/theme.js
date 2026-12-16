document.getElementById("year").textContent =
new Date().getFullYear();
// Set the footer year to the current year.

(() => {
    'use strict';

    // Validate forms and show a success message when valid.
    const forms =
    document.querySelectorAll('.needs-validation');

    Array.from(forms).forEach(form => {

        form.addEventListener('submit', event => {

            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            } else {
                event.preventDefault();

                document
                    .getElementById('successMessage')
                    .classList.remove('d-none');
            }

            form.classList.add('was-validated');

        }, false);

    });
})();

document.querySelectorAll('.nav-link').forEach(link => {

    link.addEventListener('click', () => {

        const navbar =
        document.querySelector('.navbar-collapse');

        if (navbar.classList.contains('show')) {
            new bootstrap.Collapse(navbar).toggle();
        }

    });

// Close the mobile navigation after a link is clicked.
});
