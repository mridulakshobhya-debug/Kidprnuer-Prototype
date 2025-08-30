    // Intersection Observer: reveal on scroll
    const observer = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in-view'); observer.unobserve(e.target);} });
    }, {threshold:.12});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

    // Simple parallax on mouse move for hero cards
    const heroCards = document.querySelectorAll('.tilt, .pop');
    document.addEventListener('mousemove', (e)=>{
      const { innerWidth:w, innerHeight:h } = window;
      const rx = ((e.clientY - h/2) / h) * 6;
      const ry = ((e.clientX - w/2) / w) * -6;
      heroCards.forEach(card=>{ card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`; });
    });
    document.addEventListener('mouseleave', ()=>{
      heroCards.forEach(card=>{ card.style.transform = ''; });
    });

    // Current year
    document.getElementById('year').textContent = new Date().getFullYear();