document.addEventListener('DOMContentLoaded', function () {
    const storeButtons = document.querySelectorAll('.store-button');

    storeButtons.forEach(button => {
        button.addEventListener('click', function () {
            // סגירת כל שאר האקורדיונים
            const parentItem = this.closest('.store-item');
            document.querySelectorAll('.store-item').forEach(item => {
                if (item !== parentItem) {
                    item.classList.remove('active');
                    item.querySelector('.store-details').style.maxHeight = null;
                }
            });

            // פתיחת/סגירת האקורדיון הנוכחי
            parentItem.classList.toggle('active');
            const content = this.nextElementSibling;
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });
});