// =================== MENU BURGER ===================
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  burger.querySelector('i').classList.toggle('fa-bars');
  burger.querySelector('i').classList.toggle('fa-times');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('active'));
});

// =================== MASQUER LES DESCRIPTIONS ===================
document.querySelectorAll('.project-description').forEach(desc => desc.classList.remove('active'));

// =================== MODAL DES AFFICHES ===================
const modal = document.getElementById('affiches-modal');
const closeModalBtn = document.querySelector('.close-affiches-modal');
const affichesGrid = document.querySelector('.affiches-grid');
const portfolioItems = Array.from(document.querySelectorAll('.portfolio-item'));

function openModal(serviceType) {
  affichesGrid.innerHTML = '';

  // On vérifie bien la catégorie correspondante
  const filtered = portfolioItems.filter(item => {
    const category = item.getAttribute('data-category').toLowerCase().trim();
    return category === serviceType.toLowerCase().trim();
  });

  if (filtered.length === 0) {
    affichesGrid.innerHTML = `
      <p style="text-align:center; color:#555; font-size:1.1rem;">
        Aucun projet trouvé pour cette catégorie pour le moment.
      </p>`;
  } else {
    filtered.forEach(item => {
      const imgSrc = item.querySelector('img').src;
      const title = item.querySelector('h3').textContent;
      const category = item.querySelector('.project-category').textContent;

      const card = document.createElement('div');
      card.classList.add('affiche-item');
      card.innerHTML = `
        <img src="${imgSrc}" alt="${title}">
        <div style="padding:1rem; text-align:center;">
          <h3 style="color:#1e293b; font-size:1.25rem;">${title}</h3>
          <p style="color:#2563eb; font-weight:600;">${category}</p>
        </div>
      `;
      affichesGrid.appendChild(card);
    });
  }

  modal.classList.add('active');
  setTimeout(() => (modal.style.opacity = '1'), 50);
}

// =================== FERMETURE DU MODAL ===================
closeModalBtn.addEventListener('click', () => {
  modal.style.opacity = '0';
  setTimeout(() => modal.classList.remove('active'), 300);
});

modal.addEventListener('click', e => {
  if (e.target === modal) {
    modal.style.opacity = '0';
    setTimeout(() => modal.classList.remove('active'), 300);
  }
});

// =================== BOUTONS DE SERVICES ===================
document.querySelectorAll('.service-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const serviceType = btn.dataset.service;

    // Si le service est "ia" → redirection WhatsApp
    if (serviceType === 'ia') {
      const message = encodeURIComponent(
        "Bonjour Samuel 👋, je suis intéressé par vos musiques sur-mesure IA (TonSonPerso)."
      );
      window.open(`https://wa.me/22957783280?text=${message}`, '_blank');
    } else {
      openModal(serviceType);
    }
  });
});

// =================== FORMULAIRE WHATSAPP ===================
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const service = document.getElementById('service').value;

  const message = `Bonjour Samuel 👋,
Je m'appelle ${name}.
Email : ${email}
Téléphone : ${phone}
Service souhaité : ${service || "Non spécifié"}.

J'aimerais discuter de mon projet.`;

  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/22957783280?text=${encoded}`, '_blank');
});

// =================== AFFICHAGE DES DÉTAILS DE PROJET ===================
document.querySelectorAll('.view-details-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    const desc = e.target.closest('.portfolio-item').querySelector('.project-description');
    desc.classList.toggle('active');
  });
});
