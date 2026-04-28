/* ============================================================
   MANTOVISK — FORMS JS
   Contact & Appointment form validation + WhatsApp routing
   ============================================================ */

(function() {
  'use strict';

  const WA_NUMBER = '5592999999999'; // Replace with real number

  /* ─── GENERIC FORM VALIDATION ─── */
  function validateForm(form) {
    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      const err = field.closest('.form-group')?.querySelector('.form-error');
      if (!field.value.trim()) {
        valid = false;
        field.style.borderColor = '#e05555';
        if (err) err.style.display = 'block';
      } else {
        field.style.borderColor = '';
        if (err) err.style.display = 'none';
      }
    });
    // Email validation
    const emailField = form.querySelector('input[type="email"]');
    if (emailField && emailField.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
      valid = false;
      emailField.style.borderColor = '#e05555';
    }
    return valid;
  }

  /* ─── CONTACT FORM ─── */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      if (!validateForm(this)) return;

      const name    = this.querySelector('[name="nome"]')?.value || '';
      const phone   = this.querySelector('[name="telefone"]')?.value || '';
      const area    = this.querySelector('[name="area"]')?.value || '';
      const message = this.querySelector('[name="mensagem"]')?.value || '';

      const text = `*Contato pelo Site – Mantovisk Advogados*\n\n*Nome:* ${name}\n*Telefone:* ${phone}\n*Área:* ${area}\n\n*Mensagem:*\n${message}`;
      const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank');

      showSuccess(this, 'Sua mensagem foi enviada! Em breve entraremos em contato.');
    });
  }

  /* ─── CONSULTA FORM ─── */
  const consultaForm = document.getElementById('consulta-form');
  if (consultaForm) {
    consultaForm.addEventListener('submit', function(e) {
      e.preventDefault();
      if (!validateForm(this)) return;

      const name  = this.querySelector('[name="nome"]')?.value || '';
      const phone = this.querySelector('[name="telefone"]')?.value || '';
      const area  = this.querySelector('[name="area"]')?.value || '';
      const data  = this.querySelector('[name="data"]')?.value || '';

      const text = `*Agendamento de Consulta – Mantovisk Advogados*\n\n*Nome:* ${name}\n*Telefone:* ${phone}\n*Área Jurídica:* ${area}\n*Data Preferida:* ${data}`;
      const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank');

      showSuccess(this, 'Solicitação enviada! Confirmaremos seu horário em breve.');
    });
  }

  /* ─── SUCCESS FEEDBACK ─── */
  function showSuccess(form, message) {
    const existing = form.querySelector('.form-success');
    if (existing) existing.remove();

    const div = document.createElement('div');
    div.className = 'form-success';
    div.style.cssText = 'background:rgba(198,169,107,0.1);border:1px solid rgba(198,169,107,0.4);color:#C6A96B;padding:16px 20px;border-radius:6px;font-size:0.9rem;margin-top:16px;';
    div.textContent = '✓ ' + message;
    form.appendChild(div);

    setTimeout(() => { form.reset(); div.remove(); }, 6000);
  }

  /* ─── WHATSAPP FLOAT ─── */
  const waFloat = document.getElementById('wa-float');
  if (waFloat) {
    waFloat.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Olá! Gostaria de solicitar uma consulta jurídica.')}`;
  }

  /* ─── DIRECT WA BUTTONS ─── */
  document.querySelectorAll('.wa-btn, .wa-contact-btn').forEach(btn => {
    if (!btn.href) {
      btn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Olá! Vim pelo site e gostaria de mais informações.')}`;
    }
  });

})();
