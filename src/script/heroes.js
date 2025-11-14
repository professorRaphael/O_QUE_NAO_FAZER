// ========== EXPANDIR FACÇÕES ==========
const toggles = document.querySelectorAll(".faction-toggle");

toggles.forEach(btn => {
    btn.addEventListener("click", () => {
        const content = btn.nextElementSibling;
        content.style.display =
            content.style.display === "block" ? "none" : "block";
    });
});

// ========== DADOS DOS HERÓIS ==========
const heroData = {
    "karl-franz": {
        name: "Karl Franz",
        img: "../img/heroes/karlfranz.png",
        desc: "Imperador lendário, portador de Ghal Maraz."
    },
    "volkmar": {
        name: "Volkmar, o Austero",
        img: "../img/heroes/volkmar.png",
        desc: "Sumo Sacerdote de Sigmar e líder espiritual do Império."
    },
    "eltharion": {
        name: "Eltharion",
        img: "../img/heroes/eltharion.png",
        desc: "O Ceifeiro Branco, honra dos Altos Elfos."
    },
    "tyrion": {
        name: "Tyrion",
        img: "../img/heroes/tyrion.png",
        desc: "Campeão de Avelorn e defensor supremo de Ulthuan."
    }
};

// ========== MODAL ==========
const modal = document.getElementById("hero-modal");
const modalImg = document.getElementById("modal-img");
const modalName = document.getElementById("modal-name");
const modalDesc = document.getElementById("modal-desc");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".hero-card").forEach(card => {
    card.addEventListener("click", () => {
        const id = card.dataset.hero;
        const hero = heroData[id];

        modalImg.src = hero.img;
        modalName.textContent = hero.name;
        modalDesc.textContent = hero.desc;

        modal.style.display = "flex";
    });
});

closeBtn.onclick = () => modal.style.display = "none";
modal.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };
