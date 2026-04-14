// Crear estrellas de fondo con parpadeo aleatorio
for(let i=0; i<70; i++) {
    const star = document.createElement('div');
    star.style.position = 'absolute';
    star.style.width = Math.random() * 3 + 'px';
    star.style.height = star.style.width;
    star.style.background = '#fff';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.borderRadius = '50%';
    
    // Esto conecta con el CSS de parpadeo
    star.style.setProperty('--d', (Math.random() * 3 + 2) + 's'); 
    
    starsBg.appendChild(star);
}