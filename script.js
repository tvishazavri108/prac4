// Sample card data with image links
const cardsData = [
  { title: "1.", img: "beauty2.jpeg" },
  { title: "<3", img: "zaveri.jpeg" },
  { title: "2.", img: "dress.jpeg" },
  { title: "<3", img: "fullfam.jpeg" },
  { title: "3.", img: "standing_sun.jpeg" },
  { title: "<3", img: "us3.jpeg" },
  { title: "4.", img: "beauty1.jpeg" },
  { title: "<3", img: "white.jpeg" },
  { title: "5.", img: "food.jpeg" },
  { title: "<3", img: "deer.jpeg" },
  { title: "6.", img: "me3.jpeg" },
  { title: "<3", img: "aes.jpeg" }
];

const cardsPerPage = 4;
let currentPage = 1;

const cardGrid = document.getElementById("cardGrid");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function renderCards() {
  cardGrid.innerHTML = "";

  const start = (currentPage - 1) * cardsPerPage;
  const end = start + cardsPerPage;
  const visibleCards = cardsData.slice(start, end);

  visibleCards.forEach(card => {
    const cardElement = document.createElement("div");
    cardElement.className = "card";
    cardElement.innerHTML = `
      <img src="${card.img}" alt="${card.title}">
      <div class="card-content">
        <div class="card-title">${card.title}</div>
      </div>
    `;
    cardGrid.appendChild(cardElement);
  });

  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = end >= cardsData.length;
}

prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderCards();
  }
});

nextBtn.addEventListener("click", () => {
  if ((currentPage * cardsPerPage) < cardsData.length) {
    currentPage++;
    renderCards();
  }
});

renderCards();