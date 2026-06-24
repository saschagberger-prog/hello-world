document.addEventListener('DOMContentLoaded', () => {
    const openPopupButton = document.getElementById('openPopup');
    const closePopupButton = document.getElementById('closePopup');
    const popup = document.getElementById('popup');

    // Öffne das Popup
    openPopupButton.addEventListener('click', () => {
        popup.style.display = 'flex';
    });

    // Schließe das Popup
    closePopupButton.addEventListener('click', () => {
        popup.style.display = 'none';
    });
});
