// Discourages casual copying. The search box and the code stay usable.
const isAllowed = (target) => target instanceof Element && target.closest('input, .code');

['contextmenu', 'copy', 'cut', 'dragstart'].forEach((type) => {
    document.addEventListener(type, (event) => {
        if (!isAllowed(event.target)) event.preventDefault();
    });
});
