const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Buttons par cursor bada ho jaye
document.querySelectorAll('.pill, .grid-card').forEach(item => {
    item.addEventListener('mouseenter', () => cursor.style.transform = 'scale(3)');
    item.addEventListener('mouseleave', () => cursor.style.transform = 'scale(1)');
});