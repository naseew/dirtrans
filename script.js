function toggleOds(odsId) {
    const details = document.getElementById(odsId);
    if (details) {
        details.classList.toggle('active');
    }
}

function toggleFaq(buttonElement) {
    const faqItem = buttonElement.parentElement;
    faqItem.classList.toggle('active');
}
