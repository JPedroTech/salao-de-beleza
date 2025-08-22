const form = document.getElementById('agendamentoForm');
const successMessage = document.getElementById('successMessage');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  // Aqui você pode adicionar envio para backend ou API
  // Exemplo: console.log dos valores
  const dados = {
    nome: form.nome.value,
    email: form.email.value,
    telefone: form.telefone.value,
    servico: form.servico.value,
    data: form.data.value,
    horario: form.horario.value
  };
  console.log("Agendamento:", dados);

  // Mostrar mensagem de sucesso
  successMessage.style.display = 'block';

  // Limpar formulário após 3 segundos
  setTimeout(() => {
    form.reset();
    successMessage.style.display = 'none';
  }, 3000);
});
