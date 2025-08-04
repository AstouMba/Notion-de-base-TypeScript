"use strict";
//j'ai defini une constante voitures pour lister quelques voitures
//  maintenant pour citer plus de voitures 
// je peux utiliser la constante voitures comme spread-operator au lieu de repeter je met juste ...voitures pour citer tout ce qui est dans la constante 
function afficherVoitures() {
    const voitures = ['Mercedes', 'Toyota', 'BMW'];
    const plusDeVoitures = [...voitures, 'Clando'];
    console.table(plusDeVoitures);
}
afficherVoitures();
