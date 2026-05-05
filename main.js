(function() {
    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('formFeedback');

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const nome = document.getElementById('nome').value.trim();
      const telefone = document.getElementById('telefone').value.trim();
      if (!nome || !telefone) {
        feedback.innerHTML = '<span style="color:#e0a800;">❌ Por favor, preencha nome e telefone.</span>';
        return;
      }
      // Simula envio e redireciona para WhatsApp com a mensagem
      const cidade = document.getElementById('cidade').value.trim();
      const descricao = document.getElementById('mensagem').value.trim();
      let msg = `Olá! Me chamo ${nome}, sou da região ${cidade || 'indicada'}. Gostaria de agendar um ORÇAMENTO A DOMICÍLIO.`;
      if (descricao) msg += ` Detalhe: ${descricao}`;
      const msgEncoded = encodeURIComponent(msg);
      const numeroWhats = '5511999999999';   // Substitua pelo número real com DDD
      window.open(`https://wa.me/${numeroWhats}?text=${msgEncoded}`, '_blank');
      feedback.innerHTML = '<span style="color:#2e7d32;">✅ Redirecionando para WhatsApp... Enviamos automaticamente a mensagem.</span>';
      setTimeout(() => { feedback.innerHTML = ''; }, 5000);
      form.reset();
    });
  })();
