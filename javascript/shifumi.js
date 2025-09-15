const bouton = document.querySelectorAll('.choix');
const resultatJ = document.getElementById('choice');
const resultatR = document.getElementById('robot');

bouton.forEach(button =>{
    button.addEventListener('click',() =>{
        const choix = button.textContent;
        const robot =  Math.floor(Math.random() * 3);
        if (robot==1){
            robot='Ciseaux';
        }
        if (robot==2){
            robot='Pierre';
        }
        if (robot==3){
            robot='Feuille';
        }
        resultatJ.innerHTML="j'ai joué " + choix;
        resultatR.innerHTML="le robot " + robot;

    }
)
});
