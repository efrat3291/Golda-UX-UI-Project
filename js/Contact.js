document.addEventListener('DOMContentLoaded', function () {
    const accordionButtons = document.querySelectorAll('.accordion-button');

    accordionButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Toggle the 'active' class on the clicked button
            this.classList.toggle('active');

            // Find the sibling content div
            const content = this.nextElementSibling;

            // Toggle the content's visibility
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
                content.style.padding = '0 25px';
            } else {
                content.style.maxHeight = content.scrollHeight + 'px';
                content.style.padding = '0 25px';
            }
        });
    });
});