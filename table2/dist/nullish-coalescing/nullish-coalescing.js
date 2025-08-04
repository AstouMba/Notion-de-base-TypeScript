"use strict";
function afficherPrix(prix) {
    const montant = prix !== null && prix !== void 0 ? prix : 1000;
    console.log(`Prix : ${montant} F`);
}
afficherPrix(0); //  Prix : 0 F
afficherPrix(); //  Prix : 1000 F
