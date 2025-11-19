document.addEventListener('DOMContentLoaded', function(){

    // Colocar año actual en el footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Proyectos de ejemplo (los puedes cambiar o agregar más)
    const projects = [
        {
            title: 'Página Web Personal',
            desc: 'Sitio diseñado con HTML y CSS aplicando semántica y diseño responsivo.'
        },
        {
            title: 'App de Consola en Python',
            desc: 'Programa para gestionar productos desde la terminal.'
        },
        {
            title: 'Mini Proyecto SENA',
            desc: 'Proyecto académico enfocado en buenas prácticas web.'
        }
    ];

    const list = document.getElementById('projects-list');

    projects.forEach(p => {
        const el = document.createElement('article');
        el.className = 'project';
        el.innerHTML = `
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
        `;
        list.appendChild(el);
    });

});
