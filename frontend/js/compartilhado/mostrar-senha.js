(function () {
  const OLHO = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const OLHO_RISCADO = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/><line x1="3" y1="3" x2="21" y2="21"/></svg>';

  function adicionarBotao(campo) {
    if (campo.dataset.mostrarSenha) return;
    campo.dataset.mostrarSenha = 'sim';

    const caixa = document.createElement('div');
    caixa.className = 'flori-senha';
    campo.parentNode.insertBefore(caixa, campo);
    caixa.appendChild(campo);

    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'flori-senha-botao';
    botao.innerHTML = OLHO;
    botao.setAttribute('aria-label', 'Mostrar senha');

    botao.addEventListener('click', function () {
      const mostrar = campo.type === 'password';
      campo.type = mostrar ? 'text' : 'password';
      botao.innerHTML = mostrar ? OLHO_RISCADO : OLHO;
      botao.setAttribute('aria-label', mostrar ? 'Ocultar senha' : 'Mostrar senha');
    });

    caixa.appendChild(botao);
  }

  document.querySelectorAll('input[type="password"]').forEach(adicionarBotao);
})();