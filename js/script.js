/**
 * CASA PATA — Interações, Filtros, Modais e Validação
 * Desenvolvido por ACM Intelligence (Vanilla JS)
 */

document.addEventListener('DOMContentLoaded', () => {
  // Inicializa ícones Lucide
  if (window.lucide) {
    window.lucide.createIcons();
  }

  /* =========================================================
     1. MENU MOBILE & SCROLL DO HEADER
     ========================================================= */
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav__link, .nav__cta');

  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 20);
  });

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.innerHTML = isOpen
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';
      if (window.lucide) window.lucide.createIcons();
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.innerHTML = '<i data-lucide="menu"></i>';
        if (window.lucide) window.lucide.createIcons();
      });
    });
  }

  /* =========================================================
     2. ANIMAÇÃO DE ENTRADA (INTERSECTION OBSERVER)
     ========================================================= */
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* =========================================================
     3. FILTRO DE SERVIÇOS + ATALHO DE AGENDAMENTO
     ========================================================= */
  const serviceFilterBtns = document.querySelectorAll('[data-service-filter]');
  const serviceCards = document.querySelectorAll('.service-card');

  serviceFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      serviceFilterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.dataset.serviceFilter;
      serviceCards.forEach((card) => {
        const match = filter === 'todos' || card.dataset.serviceCat === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // Botões "Agendar serviço" levam ao formulário já preenchido
  const bookButtons = document.querySelectorAll('.js-book-service');
  const serviceSelect = document.getElementById('servico');
  const contactSection = document.getElementById('contato');

  bookButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedService = btn.dataset.service;
      if (serviceSelect && selectedService) {
        serviceSelect.value = selectedService;
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* =========================================================
     4. CATÁLOGO DA LOJA PET (10 CATEGORIAS COMPLETAS)
     ========================================================= */
  const products = [
    {
      id: 1,
      name: 'Ração Super Premium Cães Adultos 10,1kg',
      categoryKey: 'racoes-caes',
      categoryLabel: 'Rações para cães',
      price: 'R$ 249,90',
      desc: 'Fórmula rica em proteínas nobres, ômega 3 e prebióticos para pelagem brilhante e digestão equilibrada.',
      image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 2,
      name: 'Ração Super Premium Gatos Castrados 7,5kg',
      categoryKey: 'racoes-gatos',
      categoryLabel: 'Rações para gatos',
      price: 'R$ 219,90',
      desc: 'Sabor salmão com controle de pH urinário, L-carnitina e redução natural de bolas de pelo.',
      image: 'https://images.unsplash.com/photo-1600456899121-68eda5705257?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 3,
      name: 'Petisco Natural Frango & Batata-Doce 120g',
      categoryKey: 'petiscos',
      categoryLabel: 'Petiscos',
      price: 'R$ 28,90',
      desc: 'Assado lentamente, sem corantes nem conservantes artificiais. Ideal para recompensas e adestramento.',
      image: 'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 4,
      name: 'Mordedor Interativo Dispensador de Petiscos',
      categoryKey: 'brinquedos',
      categoryLabel: 'Brinquedos',
      price: 'R$ 64,90',
      desc: 'Borracha natural atóxica de alta resistência que estimula o gasto mental e reduz a ansiedade.',
      image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 5,
      name: 'Peitoral Ergonômico + Guia Refletiva',
      categoryKey: 'coleiras',
      categoryLabel: 'Coleiras e guias',
      price: 'R$ 119,00',
      desc: 'Tecido respirável que não pressiona o pescoço, com trava de segurança dupla e costura refletiva.',
      image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 6,
      name: 'Cama Nuvem Ortopédica Lavável (Tam. M)',
      categoryKey: 'caminhas',
      categoryLabel: 'Caminhas',
      price: 'R$ 189,90',
      desc: 'Capa removível com zíper, fundo impermeável antiderrapante e enchimento macio de fibra siliconada.',
      image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 7,
      name: 'Shampoo Hipoalergênico Aveia & Camomila 500ml',
      categoryKey: 'higiene',
      categoryLabel: 'Produtos de higiene',
      price: 'R$ 68,50',
      desc: 'pH balanceado para peles sensíveis, limpeza suave, fragrância delicada e ação calmante.',
      image: 'https://images.unsplash.com/photo-1583511655826-05700d52f4d9?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 8,
      name: 'Areia Sanitária Biodegradável Grãos Finos 4kg',
      categoryKey: 'areia',
      categoryLabel: 'Areia sanitária',
      price: 'R$ 54,90',
      desc: 'Formação rápida de torrões firmes, zero poeira e neutralização superior de odores.',
      image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 9,
      name: 'Poleiro Natural em Madeira + Comedouro Inox',
      categoryKey: 'acessorios-passaros',
      categoryLabel: 'Acessórios para pássaros',
      price: 'R$ 49,90',
      desc: 'Textura natural ideal para exercitar as patas das aves, acompanhado de recipiente higiênico em aço inox.',
      image: 'https://images.unsplash.com/photo-1522926193341-e9ffd686c60f?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 10,
      name: 'Alimento Extrusado Premium para Calopsitas 500g',
      categoryKey: 'produtos-aves',
      categoryLabel: 'Produtos para aves',
      price: 'R$ 39,90',
      desc: 'Nutrição completa balanceada com vitaminas, minerais e frutas desidratadas para aves saudáveis.',
      image: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=700&q=80'
    }
  ];

  const productsGrid = document.getElementById('products-grid');
  const productFilterBtns = document.querySelectorAll('#product-filters .filter-btn');

  function renderProducts(category = 'todos') {
    if (!productsGrid) return;
    const filtered = category === 'todos'
      ? products
      : products.filter((item) => item.categoryKey === category);

    productsGrid.innerHTML = filtered
      .map(
        (item) => `
        <article class="product-card">
          <div class="product-card__img">
            <img src="${item.image}" alt="${item.name}" loading="lazy" />
            <span class="product-card__cat">${item.categoryLabel}</span>
          </div>
          <div class="product-card__body">
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
            <div class="product-card__footer">
              <span class="product-card__price">${item.price}</span>
              <button class="btn btn--primary product-card__btn" data-product-id="${item.id}">
                Consultar
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join('');
  }

  renderProducts();

  productFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      productFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.cat);
    });
  });

  /* =========================================================
     5. MODAL DE CONSULTA DE PRODUTO
     ========================================================= */
  const productModal = document.getElementById('product-modal');
  const modalImg = document.getElementById('modal-img');
  const modalCat = document.getElementById('modal-cat');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalPrice = document.getElementById('modal-price');
  const modalWa = document.getElementById('modal-wa');
  const modalFormBtn = document.getElementById('modal-form-btn');
  let activeProductName = '';

  function openProductModal(product) {
    activeProductName = product.name;
    modalImg.src = product.image;
    modalImg.alt = product.name;
    modalCat.textContent = product.categoryLabel;
    modalTitle.textContent = product.name;
    modalDesc.textContent = product.desc;
    modalPrice.textContent = product.price;

    const waMsg = encodeURIComponent(
      `Olá, Casa Pata! Gostaria de consultar a disponibilidade do produto: ${product.name} (${product.price}).`
    );
    modalWa.href = `https://wa.me/5521990004820?text=${waMsg}`;

    productModal.classList.add('is-open');
    productModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProductModal() {
    productModal.classList.remove('is-open');
    productModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (productsGrid) {
    productsGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-product-id]');
      if (!btn) return;
      const product = products.find((p) => p.id === Number(btn.dataset.productId));
      if (product) openProductModal(product);
    });
  }

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeProductModal);
  });

  if (modalFormBtn) {
    modalFormBtn.addEventListener('click', () => {
      closeProductModal();
      const msgField = document.getElementById('mensagem');
      if (serviceSelect) serviceSelect.value = 'Consulta de produto';
      if (msgField) msgField.value = `Gostaria de consultar a disponibilidade do produto: ${activeProductName}.`;
      if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* =========================================================
     6. LIGHTBOX DA GALERIA
     ========================================================= */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const caption = item.querySelector('figcaption');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = caption ? caption.textContent : '';
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Fechar modais com tecla ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeLightbox();
    }
  });

  /* =========================================================
     7. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
     ========================================================= */
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  function setFieldError(input, message) {
    const group = input.closest('.form-group');
    const errorEl = group.querySelector('.error-msg');
    if (message) {
      group.classList.add('has-error');
      errorEl.textContent = message;
    } else {
      group.classList.remove('has-error');
      errorEl.textContent = '';
    }
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const nome = contactForm.nome;
      const telefone = contactForm.telefone;
      const pet = contactForm.pet;
      const servico = contactForm.servico;

      if (nome.value.trim().length < 3) {
        setFieldError(nome, 'Informe seu nome completo.');
        isValid = false;
      } else {
        setFieldError(nome, '');
      }

      if (telefone.value.replace(/\D/g, '').length < 10) {
        setFieldError(telefone, 'Informe um telefone ou WhatsApp válido com DDD.');
        isValid = false;
      } else {
        setFieldError(telefone, '');
      }

      if (pet.value.trim().length < 2) {
        setFieldError(pet, 'Informe o nome e espécie do seu pet.');
        isValid = false;
      } else {
        setFieldError(pet, '');
      }

      if (!servico.value) {
        setFieldError(servico, 'Selecione um serviço ou assunto.');
        isValid = false;
      } else {
        setFieldError(servico, '');
      }

      if (isValid) {
        formFeedback.textContent = `Obrigado, ${nome.value.trim()}! Sua solicitação demonstrativa para "${servico.value}" foi registrada com sucesso.`;
        formFeedback.className = 'form-feedback is-success';
        contactForm.reset();
      } else {
        formFeedback.textContent = '';
        formFeedback.className = 'form-feedback';
      }
    });
  }
});