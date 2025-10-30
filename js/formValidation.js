import { salvarDados } from './storage.js';

// masks (simple)
function maskCPF(v){
  return v.replace(/\D/g,'').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})$/,'$1-$2').slice(0,14);
}
function maskTel(v){
  return v.replace(/\D/g,'').replace(/^(\d{2})(\d)/,'($1) $2').replace(/(\d{5})(\d)/,'$1-$2').slice(0,15);
}

export function applyFormBindings(){
  const form = document.getElementById('formCadastro');
  if(!form) return;

  const cpf = form.querySelector('#cpf');
  const tel = form.querySelector('#telefone');

  // input masks
  cpf.addEventListener('input', e => { e.target.value = maskCPF(e.target.value); });
  tel.addEventListener('input', e => { e.target.value = maskTel(e.target.value); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // simple validations
    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const cpfV = form.cpf.value.trim();
    const telV = form.telefone.value.trim();

    // reset errors
    form.querySelectorAll('.form-error').forEach(el => { el.textContent=''; });

    let erros = [];
    if(nome.length < 3){ erros.push({id:'erro-nome', msg:'Nome muito curto.'}); }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ erros.push({id:'erro-email', msg:'E-mail inválido.'}); }
    if(!/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(cpfV)){ erros.push({id:'erro-cpf', msg:'CPF inválido (use 000.000.000-00).'}); }
    if(!/^\(\d{2}\) \d{4,5}-\d{4}$/.test(telV)){ erros.push({id:'erro-telefone', msg:'Telefone inválido.'}); }

    if(erros.length){
      erros.forEach(err => {
        const el = document.getElementById(err.id);
        if(el){ el.textContent = err.msg; }
      });
      const mensagem = document.getElementById('mensagem');
      mensagem.innerHTML = '<div class="alert" role="alert" style="background:#2b0f0f;color:#ffdede">Corrija os erros e tente novamente.</div>';
      return;
    }

    // save to localStorage
    const voluntario = { nome, email, cpf: cpfV, telefone: telV, createdAt: new Date().toISOString() };
    salvarDados('voluntario', voluntario);

    document.getElementById('mensagem').innerHTML = '<div class="alert" role="status" style="background:#0f2b17;color:#c8f7d0">Cadastro realizado com sucesso!</div>';
    form.reset();
  });
}
