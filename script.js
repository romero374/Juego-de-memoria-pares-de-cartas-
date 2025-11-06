const gameContainer = document.getElementById('game');
const restartButton = document.getElementById('restart');

const icons = ['🍎', '🍌', '🍓', '🍍', '🍇', '🍒', '🥝', '🍑'];
let cards = [...icons, ...icons];
let firstCard = null;
let lockBoard = false;

// Mezcla las cartas
cards.sort(() => 0.5 - Math.random());

// Genera las cartas en el HTML
cards.forEach(icon => {
  const card = document.createElement('div');
  card.classList.add('card');
  card.innerHTML = `
    <div class="front">${icon}</div>
    <div class="back"></div>
  `;
  card.addEventListener('click', flipCard);
  gameContainer.appendChild(card);
});

function flipCard() {
  if (lockBoard || this === firstCard) return;

  this.classList.add('flip');

  if (!firstCard) {
    firstCard = this;
    return;
  }

  checkMatch(this);
}

function checkMatch(secondCard) {
  const isMatch = firstCard.querySelector('.front').textContent === secondCard.querySelector('.front').textContent;

  if (isMatch) {
    disableCards(firstCard, secondCard);
  } else {
    unflipCards(firstCard, secondCard);
  }
}

function disableCards(card1, card2) {
  card1.removeEventListener('click', flipCard);
  card2.removeEventListener('click', flipCard);
  resetBoard();
}

function unflipCards(card1, card2) {
  lockBoard = true;
  setTimeout(() => {
    card1.classList.remove('flip');
    card2.classList.remove('flip');
    resetBoard();
  }, 1000);
}

function resetBoard() {
  [firstCard, lockBoard] = [null, false];
}

restartButton.addEventListener('click', () => {
  gameContainer.innerHTML = '';
  firstCard = null;
  lockBoard = false;
  cards.sort(() => 0.5 - Math.random());
  cards.forEach(icon => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <div class="front">${icon}</div>
      <div class="back"></div>
    `;
    card.addEventListener('click', flipCard);
    gameContainer.appendChild(card);
  });
});
