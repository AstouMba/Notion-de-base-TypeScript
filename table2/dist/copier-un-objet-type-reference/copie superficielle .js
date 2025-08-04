"use strict";
// 2 Shallow Copy (copie superficielle)
const legal = {
    nom: "Fama",
    adresse: { ville: "Dakar", pays: "Sénégal" }
};
const copie = Object.assign({}, legal);
copie.nom = "Aida Deukheu"; // OK, change juste copie
copie.adresse.ville = "Thies"; //  modifie aussi l'original !
console.log(legal.nom);
console.log(legal.adresse.ville);
