const bouton = document.querySelectorAll('.choix');
const res = document.getElementById('reset');

const resultatJ = document.getElementById('choice');
const resultatR = document.getElementById('robot');
const robotTab = ["Pierre","Feuille","Ciseaux"]

const victoire = document.getElementById('win');
const nul = document.getElementById('draw');
const defaite = document.getElementById('lose');

    let vi=0;
    let nu=0;
    let de=0;



bouton.forEach(button =>{
    button.addEventListener('click',() =>{
        const choix = button.textContent;
        const robot = robotTab[Math.floor(Math.random() * 3)];

        console.log("Le robote a joué : ", robot)
        if (robot==0){
            robot='Ciseaux';
        }
        if (robot==1){
            robot='Pierre';
        }
        if (robot==2){
            robot='Feuille';
        }
        resultatJ.textContent="J'ai joué: " + choix;
        resultatR.textContent="Le robot a joué: " + robot;
        if((robot=='Ciseaux')&&(choix=='Pierre')||(robot=='Pierre')&&(choix=='Feuille') ||(robot=='Feuille')&&(choix=='Ciseaux')){ 
            vi+=1;
            console.log(vi);
            victoire.textContent=vi + " victoire";
        }
        if((robot=='Ciseaux')&&(choix=='Ciseaux')||(robot=='Pierre')&&(choix=='Pierre')||(robot=='Feuille')&&(choix=='Feuille')){ 
            nu+=1;
            console.log(nu);
            nul.textContent=nu + " égalité";
        }
        if((robot=='Ciseaux')&&(choix=='Feuille')||(robot=='Pierre')&&(choix=='Ciseaux')||(robot=='Ciseaux')&&(choix=='Feuille')){ 
            de+=1;
            console.log(de);
            defaite.textContent=de + " défaite";
        }
    }
)

})

res.addEventListener('click',()=>{
    vi=0; de=0; nu=0;
    victoire.textContent= 0 + ' victoire ' ;
    nul.textContent= 0+ ' égalité' ;
    defaite.textContent= 0 + ' défaite' ;
});
