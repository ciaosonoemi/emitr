// Gestione click sulle foglie
document.querySelectorAll('.leaf-group').forEach(leafGroup => {
  leafGroup.addEventListener('click', function() {
    const section = this.getAttribute('data-section');
    const sectionElement = document.getElementById(`${section}-section`);

    if (sectionElement) {
      sectionElement.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  });
});

// Gestione chiusura sezioni
document.querySelectorAll('.close-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    this.closest('.content-section').classList.remove('active');
    document.body.style.overflow = 'auto';
  });
});

// Chiudi cliccando fuori dal box
document.querySelectorAll('.content-section').forEach(section => {
  section.addEventListener('click', function(e) {
    if (e.target === this) {
      this.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  });
});

// Animazione foglie con movimento naturale
setInterval(() => {
  const leaves = document.querySelectorAll('.leaf-deco');
  leaves.forEach((leaf, index) => {
    setTimeout(() => {
      leaf.style.animation = 'none';
      setTimeout(() => {
        leaf.style.animation = 'sway 4s ease-in-out infinite';
      }, 10);
    }, index * 400);
  });
}, 8000);

// Easter egg: click sul sole
document.querySelector('.sun').addEventListener('click', function() {
  this.style.animation = 'none';
  setTimeout(() => {
    this.style.animation = 'glow 1s ease-in-out infinite';
  }, 10);
});