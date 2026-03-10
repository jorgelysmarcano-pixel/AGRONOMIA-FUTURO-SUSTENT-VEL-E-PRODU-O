 (function() {
        // Quando clicar no botão, uma mensagem aparece com estrelas e muda de cor
        const botao = document.getElementById('magicButton');
        const mensagemDiv = document.getElementById('mensagemDinamica');

        // cores pra efeito extra: vamos alternar background do card slide6?
        const slideCard = document.getElementById('slide6');
        
        botao.addEventListener('click', function() {
            // 1. Mostrar mensagem (se tiver oculta, exibe; se visível, muda cor)
            if (mensagemDiv.style.display === 'none' || mensagemDiv.style.display === '') {
                mensagemDiv.style.display = 'block';
                mensagemDiv.style.background = '#3b0363'; // roxo mais vivo
                mensagemDiv.style.color = '#ffe7b0';
                mensagemDiv.style.border = '3px solid #f5cbff';
                mensagemDiv.style.transform = 'scale(1.02)';
                // 2. Trocar o ícone do botão
                botao.innerHTML = '<i class="fas fa-check-circle"></i> Estrelas semeadas! <i class="fas fa-star"></i>';
            } else {
                // Se já estiver visível, muda a cor de fundo da mensagem (outro tom de roxo)
                mensagemDiv.style.background = '#570094';
                mensagemDiv.style.color = '#ffffff';
                mensagemDiv.style.border = '3px solid #ffd966';
                // também dá pra mudar o texto
                mensagemDiv.innerHTML = '🌀🌱 "Carbono no solo, futuro no bolso!" 🌱🌀';
            }

            // Efeito extra: borda do card brilha (lilás)
            slideCard.style.transition = '0.4s';
            slideCard.style.boxShadow = '0 0 50px #cc99ff';
            setTimeout(() => {
                slideCard.style.boxShadow = '0 20px 35px -10px #00000080';
            }, 600);
        });

        // também podemos fazer um clique no menu suave (apenas estética)
        // não necessário, mas deixa mais navegável
        const menuLinks = document.querySelectorAll('.menu a');
        menuLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                // apenas um comportamento de rolagem suave (opcional)
                const href = this.getAttribute('href');
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    const targetId = href.substring(1);
                    const targetElement = document.getElementById(targetId);
                    if (targetElement) {
                        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            });
        });
    })();
</script>

<!-- Observação: todo o código está junto, mas você vai separar nos arquivos .html .css .js 
     conforme a explicação do roxo/preto, estrelas lilás e menu -->
</body>
</html>