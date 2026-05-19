document.addEventListener('DOMContentLoaded', function () {
  const header = document.querySelector('.site-header');
  const backToTop = document.getElementById('backToTop');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  const sections = document.querySelectorAll('main section[id]');
  const revealItems = document.querySelectorAll('[data-reveal]');
  const featureItems = document.querySelectorAll('.feature-item');
  const serviceCards = document.querySelectorAll('.service-card');
  const projectFilters = document.querySelectorAll('[data-filter]');
  const projectItems = document.querySelectorAll('.project-item');
  const processSteps = document.querySelectorAll('.process-step');
  const serviceSelect = document.getElementById('serviceType');
  const quoteFile = document.getElementById('quoteFile');
  const quoteFileName = document.getElementById('quoteFileName');
  const contactForm = document.getElementById('contactForm');
  const formAlert = document.getElementById('formAlert');
  const modalElement = document.getElementById('serviceModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalItems = document.getElementById('modalItems');
  const modalQuote = document.getElementById('modalQuote');
  const serviceModal = modalElement && window.bootstrap ? new bootstrap.Modal(modalElement) : null;
  let selectedService = '';

  const processContent = [
    {
      label: 'Etapa 01',
      title: 'Diagnóstico técnico do ambiente',
      text: 'Levantamos riscos, pontos críticos, infraestrutura existente e objetivos do cliente para definir o melhor escopo técnico.'
    },
    {
      label: 'Etapa 02',
      title: 'Projeto, proposta e documentação',
      text: 'Organizamos a solução com escopo, equipamentos, etapas, prazos e documentos necessários para uma execução profissional.'
    },
    {
      label: 'Etapa 03',
      title: 'Implantação em campo',
      text: 'Executamos instalação, configuração, testes, identificação de pontos e validação técnica com foco em disponibilidade.'
    },
    {
      label: 'Etapa 04',
      title: 'Suporte e manutenção',
      text: 'Acompanhamos a operação com manutenção preventiva, ajustes, suporte e melhorias para evolução da infraestrutura.'
    }
  ];

  function goToContact(service) {
    if (service && serviceSelect) {
      serviceSelect.value = service;
    }
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function updateScrollState() {
    if (!header || !backToTop) return;
    header.classList.toggle('scrolled', window.scrollY > 120);
    backToTop.classList.toggle('show', window.scrollY > 260);

    const scrollPoint = window.scrollY + 150;
    sections.forEach(function (section) {
      const link = document.querySelector(`.nav-link[href="#${section.id}"]`);
      if (!link) return;
      link.classList.toggle('active', section.offsetTop <= scrollPoint && section.offsetTop + section.offsetHeight > scrollPoint);
    });

    revealItems.forEach(function (item) {
      if (item.getBoundingClientRect().top < window.innerHeight * 0.86) {
        item.classList.add('revealed');
      }
    });
  }

  window.addEventListener('scroll', updateScrollState);
  updateScrollState();

  navLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      document.querySelector(link.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const collapse = document.querySelector('.navbar-collapse.show');
      if (collapse && window.bootstrap) {
        new bootstrap.Collapse(collapse).hide();
      }
    });
  });

  backToTop?.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  featureItems.forEach(function (item) {
    item.addEventListener('mousemove', function (event) {
      const rect = item.getBoundingClientRect();
      item.style.setProperty('--x', `${event.clientX - rect.left}px`);
      item.style.setProperty('--y', `${event.clientY - rect.top}px`);
    });

    item.addEventListener('mouseleave', function () {
      item.style.removeProperty('--x');
      item.style.removeProperty('--y');
    });
  });

  serviceCards.forEach(function (card) {
    card.addEventListener('click', function () {
      selectedService = card.dataset.service || '';
      serviceCards.forEach((item) => item.classList.toggle('is-active', item === card));

      if (!serviceModal) {
        goToContact(selectedService);
        return;
      }

      modalTitle.textContent = card.dataset.title || 'Serviço';
      modalDescription.textContent = card.dataset.description || '';
      modalItems.innerHTML = '';
      (card.dataset.items || '').split('|').forEach(function (item) {
        if (!item) return;
        const col = document.createElement('div');
        col.className = 'col-md-6';
        col.innerHTML = `<div class="modal-item"><i class="fa-solid fa-check me-2 text-info"></i>${item}</div>`;
        modalItems.appendChild(col);
      });
      serviceModal.show();
    });
  });

  modalQuote?.addEventListener('click', function () {
    serviceModal?.hide();
    goToContact(selectedService);
  });

  projectFilters.forEach(function (button) {
    button.addEventListener('click', function () {
      const filter = button.dataset.filter;
      projectFilters.forEach((item) => item.classList.toggle('active', item === button));
      projectItems.forEach(function (item) {
        item.classList.toggle('is-hidden', filter !== 'all' && !(item.dataset.category || '').includes(filter));
      });
    });
  });

  processSteps.forEach(function (button) {
    button.addEventListener('click', function () {
      const index = Number(button.dataset.step);
      const content = processContent[index];
      processSteps.forEach((item) => item.classList.toggle('active', item === button));
      document.getElementById('processLabel').textContent = content.label;
      document.getElementById('processTitle').textContent = content.title;
      document.getElementById('processText').textContent = content.text;
    });
  });

  quoteFile?.addEventListener('change', function () {
    const fileName = quoteFile.files && quoteFile.files.length ? quoteFile.files[0].name : 'Nenhum arquivo selecionado';
    if (quoteFileName) {
      quoteFileName.textContent = fileName;
    }
  });

  contactForm?.addEventListener('submit', function (event) {
    event.preventDefault();
    formAlert?.classList.remove('d-none');
  });
});
