const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.boxShadow = "0 10px 30px rgba(0,0,0,0.12)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.boxShadow = "none";
  });
});


function mobileNavWithImages() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  const links = nav.querySelectorAll('a');

  const images = [
    'images/rings.jpg',
    'images/earrings.jpg',
    'images/bracelet.jpg',
    'images/bracelet img.jpg',
   
  ];

  if (window.innerWidth <= 768) {
    nav.classList.add('mobile-nav');

    links.forEach((link, index) => {
      if (!link.querySelector('img')) {
        const img = document.createElement('img');
        img.src = images[index] || images[0];
        img.alt = link.innerText;
        link.prepend(img);
      }
    });

  } else {
    nav.classList.remove('mobile-nav');

    links.forEach(link => {
      const img = link.querySelector('img');
      if (img) img.remove();
    });
  }
}

window.addEventListener('load', mobileNavWithImages);
window.addEventListener('resize', mobileNavWithImages);

