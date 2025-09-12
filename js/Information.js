document.addEventListener('DOMContentLoaded', function () {
    const accordionButtons = document.querySelectorAll('.accordion-button');

    accordionButtons.forEach(button => {
        button.addEventListener('click', function () {
         
            this.classList.toggle('active');

            
            const content = this.nextElementSibling;

           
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