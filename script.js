// Aguarda todo o HTML ser carregado antes de rodar o script
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. SISTEMA DE CURTIDAS NOS ARTIGOS
    const posts = document.querySelectorAll('.post');

    posts.forEach(post => {
        // Cria um botão de curtir dinamicamente para cada post
        const likeBtn = document.createElement('button');
        likeBtn.className = 'like-button';
        likeBtn.innerHTML = '❤️ Curtir (<span class="count">0</span>)';
        
        // Adiciona o botão ao final do artigo
        post.appendChild(likeBtn);

        // Contador individual
        let count = 0;
        const countSpan = likeBtn.querySelector('.count');

        // Evento de clique para aumentar as curtidas
        likeBtn.addEventListener('click', () => {
            count++;
            countSpan.textContent = count;
            
            // Efeito visual simples de clique
            likeBtn.style.transform = 'scale(1.1)';
            setTimeout(() => {
                likeBtn.style.transform = 'scale(1)';
            }, 100);
        });
    });

    // 2. EFEITO NO MENU AO ROLAR A PÁGINA (Scroll)
    const nav = document.querySelector('nav');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 150) {
            nav.style.position = 'fixed';
            nav.style.top = '0';
            nav.style.width = '100%';
            nav.style.boxShadow = '0 4px 10px rgba(0,0,0,0.5)';
            nav.style.zIndex = '1000';
        } else {
            nav.style.position = 'static';
            nav.style.boxShadow = 'none';
        }
    });
});