"use strict";
//copie profonde (deep copy)
const bubaaxbila = {
    nom: "Aly Tall Niang",
    adresse: { ville: "Dakar", pays: "Sénégal" }
};
const copieProfonde = structuredClone(bubaaxbila);
copieProfonde.adresse.ville = "Ziguinchor";
console.log(bubaaxbila.adresse.ville); //  "Dakar"
