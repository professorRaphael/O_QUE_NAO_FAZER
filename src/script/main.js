function openModal() {
    document.getElementById("modalImperador").style.display = "block";
}

function closeModal() {
    document.getElementById("modalImperador").style.display = "none";
}

// Fechar clicando fora do modal
window.onclick = function(event) {
    const modal = document.getElementById("modalImperador");
    if (event.target === modal) {
        modal.style.display = "none";
    }
}


let slideIndex = 0;

function showSlide(index) {
    const track = document.querySelector(".carousel-track");
    const slides = document.querySelectorAll(".slide");

    if (index >= slides.length) {
        slideIndex = 0;
    }
    if (index < 0) {
        slideIndex = slides.length - 1;
    }

    track.style.transform = `translateX(-${slideIndex * 100}%)`;
}

function nextSlide() {
    slideIndex++;
    showSlide(slideIndex);
}

function prevSlide() {
    slideIndex--;
    showSlide(slideIndex);
}

// Troca automática (opcional)
// setInterval(() => {
//     nextSlide();
// }, 5000);
