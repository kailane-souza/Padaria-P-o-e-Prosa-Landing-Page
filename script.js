document.addEventListener('DOMContentLoaded', function() {
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');


    window.onscroll = function() {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            scrollToTopBtn.style.display = "block";
        } else {
            scrollToTopBtn.style.display = "none";
        }
    };

    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth' 
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    const form = document.getElementById('contato-form');
    const formFeedback = document.getElementById('form-feedback');

    function displayError(inputElement, message) {
        const errorDiv = document.getElementById(inputElement.id + '-error');
        errorDiv.textContent = message;
        inputElement.classList.add('invalid');
    }

    function clearError(inputElement) {
        const errorDiv = document.getElementById(inputElement.id + '-error');
        errorDiv.textContent = '';
        inputElement.classList.remove('invalid');
    }

    const formInputs = form.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateInput(this);
        });

        input.addEventListener('input', function() {
            clearError(this);
        });
    });

    function validateInput(input) {
        if (input.validity.valid) {
            clearError(input);
            return true;
        }

        if (input.validity.valueMissing) {
            displayError(input, 'Este campo é obrigatório.');
        } else if (input.validity.tooShort) {
            displayError(input, `O campo precisa de pelo menos ${input.minLength} caracteres.`);
        } else if (input.validity.typeMismatch && input.type === 'email') {
            displayError(input, 'Por favor, insira um e-mail válido.');
        }
        return false;
    }

 
    form.addEventListener('submit', function(e) {
        e.preventDefault(); 

        let isFormValid = true;
        formInputs.forEach(input => {
        
            if (!validateInput(input)) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            formFeedback.style.color = 'green';
            formFeedback.textContent = '✅ Mensagem enviada com sucesso! Seu Joaquim retornará em breve.';
            form.reset(); 
            
    
            setTimeout(() => {
                formFeedback.textContent = '';
            }, 5000);
        } else {
            formFeedback.style.color = '#A52A2A';
            formFeedback.textContent = '❌ Por favor, corrija os erros no formulário antes de enviar.';
        }
    });

});