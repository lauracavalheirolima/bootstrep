// Inicializa os componentes que dependem de JavaScript/Popper.
document.addEventListener('DOMContentLoaded', () => {
  // Popovers: são ativados ao clicar no botão.
  document.querySelectorAll('[data-bs-toggle="popover"]').forEach((elemento) => {
    new bootstrap.Popover(elemento);
  });

  // Tooltips: aparecem ao passar o cursor ou receber foco.
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((elemento) => {
    new bootstrap.Tooltip(elemento);
  });

  // Exemplo de interação com JavaScript próprio.
  const botao = document.getElementById('btnAcao');
  const retorno = document.getElementById('retornoBotao');
  botao.addEventListener('click', () => {
    retorno.textContent = 'Você clicou no botão! O JavaScript está funcionando.';
  });
});
