// script.js

// Feature 1 + 1-bis : Footer click counter
let clickCount = 0;
document.querySelector('footer').addEventListener('click', function() {
    clickCount++;
    console.log(`click number ${clickCount}`);
});


// Feature 2 : Hamburger menu toggle
const hamburger = document.querySelector('.navbar-toggler');
const navbarHeader = document.querySelector('#navbarHeader');

hamburger.addEventListener('click', function() {
    navbarHeader.classList.toggle('collapse');
});


// Feature 3 : First card text → red (permanent)
const firstCard = document.querySelector('.col-md-4');
const firstEditBtn = firstCard.querySelector('.btn-outline-secondary');

firstEditBtn.addEventListener('click', function() {
    const cardText = firstCard.querySelector('.card-text');
    cardText.style.color = 'red';
});


// Feature 4 : Second card text → green / toggle
const secondCard = document.querySelectorAll('.col-md-4')[1];
const secondEditBtn = secondCard.querySelector('.btn-outline-secondary');

secondEditBtn.addEventListener('click', function() {
    const cardText = secondCard.querySelector('.card-text');
    
    if (cardText.style.color === 'green') {
        cardText.style.color = '';
    } else {
        cardText.style.color = 'green';
    }
});


// Feature 5 : Double-click navbar → disable/enable Bootstrap
const navbar = document.querySelector('.navbar');
let bootstrapLink = null;

navbar.addEventListener('dblclick', function() {
    bootstrapLink = document.querySelector('link[href*="bootstrap"]');
    
    if (bootstrapLink) {
        // disable
        bootstrapLink.disabled = true;
        bootstrapLink.setAttribute('data-disabled', 'true');
    } else {
        // re-enable (we look for the one we previously disabled)
        bootstrapLink = document.querySelector('link[data-disabled="true"]');
        if (bootstrapLink) {
            bootstrapLink.disabled = false;
            bootstrapLink.removeAttribute('data-disabled');
        }
    }
});


// Feature 6 : Hover on "View" button → minimize card content
const viewButtons = document.querySelectorAll('.btn-success');

viewButtons.forEach(btn => {
    btn.addEventListener('mouseover', function() {
        const card = this.closest('.card');
        const cardText = card.querySelector('.card-text');
        const cardImg = card.querySelector('.card-img-top');

        cardText.style.display = 'none';
        cardImg.style.width = '20%';
    });

    btn.addEventListener('mouseout', function() {
        const card = this.closest('.card');
        const cardText = card.querySelector('.card-text');
        const cardImg = card.querySelector('.card-img-top');

        cardText.style.display = '';
        cardImg.style.width = '';
    });
});


// Feature 7 : Right arrow ==> → last card → first position
const rightArrow = document.querySelector('.btn-secondary.my-2'); // the ==>
const albumRow = document.querySelector('.album .row');

rightArrow.addEventListener('click', function(e) {
    e.preventDefault(); // not strictly needed here but good practice
    
    const cards = albumRow.children;
    if (cards.length >= 1) {
        const lastCard = cards[cards.length - 1];
        albumRow.insertBefore(lastCard, cards[0]);
    }
});


// Feature 8 : Left arrow <== → first card → last position
const leftArrow = document.querySelector('.btn-primary.my-2'); // the <==

leftArrow.addEventListener('click', function(e) {
    e.preventDefault();   // ← very important here!

    const cards = albumRow.children;
    if (cards.length >= 1) {
        const firstCard = cards[0];
        // insert after the last element = appendChild
        albumRow.appendChild(firstCard);
    }
});


// Feature 9 : Logo keypress magic
const logo = document.querySelector('.navbar-brand strong');
const mainContainer = document.querySelector('.album .container');

logo.addEventListener('keypress', function(e) {
    // Remove previous layout classes
    mainContainer.classList.remove('col-4', 'offset-md-4', 'offset-md-8');

    switch(e.key.toLowerCase()) {
        case 'a':
            mainContainer.classList.add('col-4');
            break;
            
        case 'y':
            mainContainer.classList.add('col-4', 'offset-md-4');
            break;
            
        case 'p':
            mainContainer.classList.add('col-4', 'offset-md-8');
            break;
            
        case 'b':
            // reset → do nothing extra (classes already removed)
            break;
            
        default:
            // optional: console.log("Key not recognized:", e.key);
    }
});

// Bonus tip: make logo focusable so keypress works
logo.setAttribute('tabindex', '0');
logo.style.outline = 'none'; // cleaner look