function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function showGift(gift) {
    const giftDisplay = document.getElementById('gift-display');
    giftDisplay.textContent = gift;
    giftDisplay.style.transition = 'transform 0.3s';
    giftDisplay.style.transform = 'scale(1.3)';
    setTimeout(() => {
        giftDisplay.style.transform = 'scale(1)';
    }, 300);
}

function signContract() {
    const button = document.getElementById('signButton');
    const confirmation = document.getElementById('confirmation');
    button.style.display = 'none';
    confirmation.textContent = '💚 Contrato firmado exitosamente. Renovación aprobada 💚';
}
