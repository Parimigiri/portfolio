document.addEventListener('DOMContentLoaded', function(){

  // Smooth scroll for navbar links
  document.querySelectorAll('.mainnav a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e){
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior:'smooth', block:'start' });
      }
    });
  });

  // Highlight active nav while scrolling
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.mainnav a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === '#' + id
          );
        });
      }
    });
  }, { threshold:0.5 });

  sections.forEach(sec => observer.observe(sec));

  // Typing effect
  const el = document.querySelector('.typing');
  if (el) {
    const words = JSON.parse(el.getAttribute('data-words'));
    let idx = 0, pos = 0, forward = true;
    function tick(){
      const w = words[idx];
      if (forward) {
        pos++;
        if (pos === w.length) {
          forward = false;
          setTimeout(tick,800);
          return;
        }
      } else {
        pos--;
        if (pos === 0) {
          forward = true;
          idx = (idx + 1) % words.length;
          setTimeout(tick,300);
          return;
        }
      }
      el.textContent = w.substring(0,pos);
      setTimeout(tick,80);
    }
    tick();
  }

  // RANDOM BACKGROUND COLOR CHANGER + TOGGLE
  function randomPastelColor() {
    const r = Math.floor(Math.random() * 156) + 100; // 100–255 for soft tones
    const g = Math.floor(Math.random() * 156) + 100;
    const b = Math.floor(Math.random() * 156) + 100;
    return `rgb(${r}, ${g}, ${b})`;
  }

  let bgInterval = null;
  let bgAnimating = true;
  const bgToggle = document.getElementById('bg-toggle');

  function startBgAnimation(){
    if (bgInterval) clearInterval(bgInterval);
    bgInterval = setInterval(() => {
      document.body.style.background = randomPastelColor();
    }, 6000);
  }

  function stopBgAnimation(){
    if (bgInterval) {
      clearInterval(bgInterval);
      bgInterval = null;
    }
  }

  // start automatically
  startBgAnimation();

  if (bgToggle) {
    bgToggle.addEventListener('click', () => {
      bgAnimating = !bgAnimating;
      if (bgAnimating) {
        bgToggle.textContent = 'BG Auto: On';
        bgToggle.classList.remove('off');
        startBgAnimation();
      } else {
        bgToggle.textContent = 'BG Auto: Off';
        bgToggle.classList.add('off');
        stopBgAnimation();
        // Optionally return to default gradient:
        document.body.style.background = 'var(--bg)';
      }
    });
  }
});
