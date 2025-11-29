const hamburgerMenu = document.getElementById('hamburger-menu');
const mobileMenu = document.getElementById('mobile-menu');
const navbar = document.querySelector('.navbar'),
navLinks = document.querySelector('.nav-links');
const container = document.querySelector('.container');
const inicio = document.querySelector('.content');
const cursos = document.querySelector('.Cursos');
const cls = document.querySelector('.CubaLifeSim-1')

/*desapareser cursos y inicio*/
document.addEventListener('click', e => {
    if(e.target.matches('.boton-cursos')) {
       cursos.style.display = 'block';
       inicio.style.display = 'none';
    }  else if (e.target.matches('.boton-inicio')){
        cursos.style.display = 'none';
       inicio.style.display = 'block';

      
    }
})

/*desapareser contacto y inicio*/
   document.addEventListener('click', e => {
    if(e.target.matches('.boton-contacto')) {
       container.style.display = 'block';
       inicio.style.display = 'none';
        cls.style.display = 'none';


    } else if (e.target.matches('.boton-inicio')){
        container.style.display = 'none';
       inicio.style.display = 'block';

      
    }
}) 

/*desapareser CLS y inicio*/
document.addEventListener('click', e => {
    if(e.target.matches('.cls-btn')) {
       cls.style.display = 'block';
       inicio.style.display = 'none';
        container.style.display = 'none';
    }  else if (e.target.matches('.boton-inicio')){
        cls.style.display = 'none';
       inicio.style.display = 'block';

      
    }
})



          

           
    hamburgerMenu.addEventListener('click', function() {
                // Alternar la visualización del menú móvil
                if (mobileMenu.style.display === 'flex') {
                    mobileMenu.style.display = 'none';
                } else {
                    mobileMenu.style.display = 'flex';
                }
            });
           
            // Cerrar el menú al hacer clic en un enlace (útil en móviles)
            const mobileLinks = mobileMenu.querySelectorAll('a');
            mobileLinks.forEach(link => {
                link.addEventListener('click', function() {
                    mobileMenu.style.display = 'none';
                });
            });
           
            // Cerrar el menú al redimensionar la ventana si se vuelve a desktop
            window.addEventListener('resize', function() {
                if (window.innerWidth > 768) {
                    mobileMenu.style.display = 'none';
                }
            });
        
       
          