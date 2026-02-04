const searchInput = document.getElementById('search');
const galleryItems = document.querySelectorAll('.gallery a');

searchInput.addEventListener('input', function() {
    const query = this.value.toLowerCase();

    galleryItems.forEach(item => {
        const caption = item.dataset.caption.toLowerCase();
        if (caption.includes(query)) {
            item.style.display = 'inline-block';
        } else {
            item.style.display = 'none';
        }
    });
});
