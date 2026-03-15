document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. MENU MOBILE (Para funcionar nesta página)
  // ==========================================
  const mobileToggleBtn = document.getElementById('navigation-mobile-toggle');
  const mobileOverlay = document.getElementById('navigation-mobile-overlay');
  const mobileCloseBtn = document.getElementById('navigation-mobile-close');

  if (mobileToggleBtn && mobileOverlay && mobileCloseBtn) {
    mobileToggleBtn.addEventListener('click', () => {
      mobileOverlay.classList.add('show-overlay');
      document.body.style.overflow = 'hidden';
    });

    mobileCloseBtn.addEventListener('click', () => {
      mobileOverlay.classList.remove('show-overlay');
      document.body.style.overflow = '';
    });

    const mobileLinks = mobileOverlay.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileOverlay.classList.remove('show-overlay');
        document.body.style.overflow = '';
      });
    });
  }

  // ==========================================
  // 2. RECUPERAR BUSCA DA HOME (Pela URL)
  // ==========================================
  const urlParams = new URLSearchParams(window.location.search);
  const serviceParam = urlParams.get('service'); // 'service' é o name do select na Home
  
  if (serviceParam) {
    const servicoInput = document.getElementById('thq_servico_zv-1');
    if (servicoInput) {
      // Deixa a primeira letra maiúscula
      servicoInput.value = serviceParam.charAt(0).toUpperCase() + serviceParam.slice(1);
    }
  }

  // ==========================================
  // 3. SLIDER DE DISTÂNCIA (Texto dinâmico)
  // ==========================================
  const distanceSlider = document.getElementById('thq_textinput_U--D');
  if (distanceSlider) {
    const currentValDisplay = document.createElement('div');
    currentValDisplay.style.fontWeight = 'bold';
    currentValDisplay.style.color = 'var(--color-primary, #4CAF50)';
    currentValDisplay.style.marginBottom = '8px';
    currentValDisplay.innerText = `Raio atual: ${distanceSlider.value} km`;
    
    // Insere o texto logo acima do input range
    distanceSlider.parentNode.insertBefore(currentValDisplay, distanceSlider);

    distanceSlider.addEventListener('input', (e) => {
      currentValDisplay.innerText = `Raio atual: ${e.target.value} km`;
    });
  }

  // ==========================================
  // 4. LÓGICA DA ESCALA (Seu código)
  // ==========================================
  const scaleSelect = document.querySelector('select[name="escala"]');
  if (scaleSelect) {
    scaleSelect.addEventListener('change', (e) => {
      const value = e.target.value;
      const btn = document.querySelector('.busca-rapida__form button');
      if (!btn) return;

      if (value === 'grande') {
        btn.style.backgroundColor = 'var(--color-accent)';
        btn.innerText = 'Ver Projetos de Grande Escala';
      } else {
        btn.style.backgroundColor = 'var(--color-primary)';
        btn.innerText = 'Visualizar Profissionais';
      }
    });
  }

  // ==========================================
  // 5. VALIDAÇÃO DE FORMULÁRIO (Seu código)
  // ==========================================
  const searchForm = document.querySelector('.busca-rapida__form');
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      const inputs = searchForm.querySelectorAll('input[required]');
      let valid = true;

      inputs.forEach((input) => {
        if (!input.value) {
          input.parentElement.style.borderColor = '#e74c3c';
          valid = false;
        } else {
          input.parentElement.style.borderColor = 'var(--color-border)';
        }
      });

      if (!valid) {
        e.preventDefault();
        console.log('Por favor, preencha todos os campos obrigatórios.');
      }
    });
  }

  // ==========================================
  // 6. MAPA - PINS (Seu código)
  // ==========================================
  const pins = document.querySelectorAll('.mapa-interativo__pin');
  pins.forEach((pin) => {
    pin.addEventListener('click', () => {
      const nameNode = pin.querySelector('strong');
      const profName = nameNode ? nameNode.innerText : 'Profissional';
      alert(`Abrindo perfil de: ${profName}`);
    });
  });

 // ==========================================
  // 7. ANIMAÇÕES DE SCROLL EM CASCATA
  // ==========================================
  
  // Vamos ser mais agressivos: se 1 único pixel (0.01) aparecer, dispara a animação!
  const observerOptions = {
    threshold: 0.01, 
    rootMargin: "0px 0px -20px 0px" // Dispara logo antes do card bater no rodapé da tela
  };

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        scrollObserver.unobserve(entry.target); 
      }
    });
  }, observerOptions);

  const elementsToAnimate = document.querySelectorAll(
    '.lista-profissionais__header, .prof-card, .mapa-interativo__container, .filtros-avancados__container, .destaque-perfil__container, .testimonial-card, .bento-item, .cta-final__container'
  );

  let cardDelay = 0;
  
  elementsToAnimate.forEach((el) => {
    // Estado inicial: invisível e pra baixo
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)'; 
    
    if(el.classList.contains('prof-card')) {
      el.style.transition = `all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${cardDelay}s`;
      cardDelay += 0.15; 
      if(cardDelay > 0.45) cardDelay = 0; // Limita o delay máximo
    } else {
      el.style.transition = 'all 0.6s ease-out';
    }
    
    scrollObserver.observe(el);
  });
}); // <--- FIM DO ARQUIVO