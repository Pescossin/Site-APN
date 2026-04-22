// agendar.js

// EmailJs public key
emailjs.init('rI-HoAD9IKuACGVk9');

/* ==========================================================================
   HEADER — SCROLL (idêntico à home)
   ========================================================================== */
window.addEventListener('scroll', function () {
    const header = document.getElementById('main-header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

/* ==========================================================================
   HEADER — HAMBURGER (idêntico à home)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function () {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('open');
        });

        mobileMenu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('open');
            });
        });

        document.addEventListener('click', function (e) {
            if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('open');
            }
        });
    }
});

/* ==========================================================================
   BOTÕES DE SERVIÇO + FORMULÁRIO
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function () {
    const serviceButtons = document.querySelectorAll('.service-btn');

    serviceButtons.forEach(button => {
        button.addEventListener('click', function () {
            this.classList.toggle('active');
        });
    });

    configurarValidacaoCampos();

    const form = document.getElementById('agendar-form');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const telefone = document.getElementById('telefone').value.trim();
            const empresa = document.getElementById('empresa').value.trim();

            const servicosSelecionados = [];
            document.querySelectorAll('.service-btn.active').forEach(btn => {
                servicosSelecionados.push(btn.textContent.trim());
            });

            if (!nome) {
                mostrarMensagem('Por favor, preencha seu nome.', 'erro');
                destacarCampoErro('nome');
                return;
            }
            if (!email) {
                mostrarMensagem('Por favor, preencha seu email.', 'erro');
                destacarCampoErro('email');
                return;
            }
            if (!validarEmail(email)) {
                mostrarMensagem('Por favor, digite um email válido.', 'erro');
                destacarCampoErro('email');
                return;
            }
            if (!telefone) {
                mostrarMensagem('Por favor, preencha seu telefone.', 'erro');
                destacarCampoErro('telefone');
                return;
            }
            const telefoneLimpo = telefone.replace(/\D/g, '');
            if (telefoneLimpo.length !== 11) {
                mostrarMensagem('O telefone deve ter 11 dígitos (DDD + número). Ex: (11) 99999-9999', 'erro');
                destacarCampoErro('telefone');
                return;
            }
            if (!empresa) {
                mostrarMensagem('Por favor, preencha o nome da sua empresa.', 'erro');
                destacarCampoErro('empresa');
                return;
            }
            if (servicosSelecionados.length === 0) {
                mostrarMensagem('Por favor, selecione pelo menos um serviço.', 'erro');
                return;
            }

            const templateParams = {
                nome: nome,
                email: email,
                telefone: telefone,
                empresa: empresa,
                servicos: servicosSelecionados.join(', '),
                to_email: 'apnsolucoesdigitais@gmail.com'
            };

            mostrarMensagem('Enviando...', 'loading');

            emailjs.send('service_aom82be', 'template_h55vhan', templateParams)
                .then(function (response) {
                    console.log('SUCCESS!', response.status, response.text);
                    mostrarMensagem('Formulário enviado com sucesso! Entraremos em contato em breve.', 'sucesso');

                    form.reset();
                    serviceButtons.forEach(btn => btn.classList.remove('active'));

                    document.querySelectorAll('.form-group input').forEach(campo => {
                        campo.style.borderColor = '';
                        removerDica(campo.id);
                    });
                }, function (error) {
                    console.log('FAILED...', error);
                    mostrarMensagem('Erro ao enviar. Por favor, tente novamente.', 'erro');
                });
        });
    }
});

/* ==========================================================================
   VALIDAÇÃO DE CAMPOS
   ========================================================================== */
function configurarValidacaoCampos() {
    const nomeInput = document.getElementById('nome');
    if (nomeInput) {
        nomeInput.addEventListener('blur', function (e) {
            const valor = e.target.value.trim();
            validarCampo(this, valor.length > 0, 'Por favor, preencha seu nome');
        });
    }

    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', function (e) {
            const valor = e.target.value.trim();
            const valido = valor.length > 0 && validarEmail(valor);
            validarCampo(this, valido, 'Digite um email válido');
        });
    }

    const telefoneInput = document.getElementById('telefone');
    if (telefoneInput) {
        telefoneInput.addEventListener('input', function (e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 11) value = value.slice(0, 11);
            if (value.length > 7) {
                value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
            } else if (value.length > 2) {
                value = value.replace(/(\d{2})(\d+)/, '($1) $2');
            }
            e.target.value = value;
        });

        telefoneInput.addEventListener('blur', function (e) {
            const valor = e.target.value.replace(/\D/g, '');
            const valido = valor.length === 11;
            validarCampo(this, valido, 'O telefone deve ter 11 dígitos (DDD + número)');
        });
    }

    const empresaInput = document.getElementById('empresa');
    if (empresaInput) {
        empresaInput.addEventListener('blur', function (e) {
            const valor = e.target.value.trim();
            validarCampo(this, valor.length > 0, 'Por favor, preencha o nome da empresa');
        });
    }
}

function validarCampo(campo, condicaoValida, mensagemErro) {
    campo.style.borderColor = '';
    removerDica(campo.id);

    if (condicaoValida) {
        campo.style.borderColor = '#4CAF50';
    } else {
        campo.style.borderColor = '#f44336';
        const dica = document.createElement('small');
        dica.id = `${campo.id}-dica`;
        dica.style.cssText = `
            color: #f44336;
            font-size: 0.8rem;
            margin-top: 5px;
            display: block;
        `;
        dica.textContent = mensagemErro;
        campo.parentNode.appendChild(dica);
    }
}

function removerDica(campoId) {
    const dica = document.getElementById(`${campoId}-dica`);
    if (dica) dica.remove();
}

function destacarCampoErro(campoId) {
    const campo = document.getElementById(campoId);
    if (campo) {
        campo.style.borderColor = '#f44336';
        campo.scrollIntoView({ behavior: 'smooth', block: 'center' });
        campo.focus();
    }
}

function validarEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function mostrarMensagem(texto, tipo) {
    const mensagemAnterior = document.querySelector('.form-mensagem');
    if (mensagemAnterior) mensagemAnterior.remove();

    const mensagem = document.createElement('div');
    mensagem.className = `form-mensagem ${tipo}`;
    mensagem.textContent = texto;
    mensagem.style.cssText = `
        padding: 15px 20px;
        border-radius: 10px;
        margin-top: 20px;
        margin-bottom: 20px;
        text-align: center;
        font-family: 'Montserrat', sans-serif;
        font-weight: 500;
        animation: fadeIn 0.3s ease;
    `;

    if (tipo === 'sucesso') {
        mensagem.style.background = 'rgba(76, 175, 80, 0.2)';
        mensagem.style.border = '1px solid #4CAF50';
        mensagem.style.color = '#4CAF50';
    } else if (tipo === 'erro') {
        mensagem.style.background = 'rgba(244, 67, 54, 0.2)';
        mensagem.style.border = '1px solid #f44336';
        mensagem.style.color = '#f44336';
    } else if (tipo === 'loading') {
        mensagem.style.background = 'rgba(255, 153, 0, 0.2)';
        mensagem.style.border = '1px solid #ff9900';
        mensagem.style.color = '#ff9900';
    }

    const form = document.getElementById('agendar-form');
    const submitButton = document.querySelector('.form-submit');
    form.insertBefore(mensagem, submitButton);
    mensagem.scrollIntoView({ behavior: 'smooth', block: 'center' });

    if (tipo === 'sucesso') {
        setTimeout(() => {
            if (mensagem && mensagem.parentNode) mensagem.remove();
        }, 5000);
    }
}

// Animação fadeIn
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-10px); }
        to   { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);