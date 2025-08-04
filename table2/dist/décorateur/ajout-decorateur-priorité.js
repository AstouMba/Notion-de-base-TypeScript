"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
//Décorateur de classe qui ajoute une priorité
function Priorite(niveau) {
    return function (constructor) {
        constructor.prototype.priorite = niveau;
    };
}
//Fonction utilitaire pour afficher la priorité
function afficherPriorite(obj) {
    console.log(` Priorité de ${obj.constructor.name} :`, obj.priorite);
}
//Classe représentant un plat du jour avec priorité élevée
let ThiebouNaar = class ThiebouNaar {
    constructor() {
        this.nom = "ThiebouNaar";
    }
};
ThiebouNaar = __decorate([
    Priorite("haute")
], ThiebouNaar);
//Classe représentant un plat secondaire
let YassaPoulet = class YassaPoulet {
    constructor() {
        this.nom = "Yassa Poulet";
    }
};
YassaPoulet = __decorate([
    Priorite("moyenne")
], YassaPoulet);
//  Classe représentant un jus local (boisson)
let JusBissap = class JusBissap {
    constructor() {
        this.nom = "Jus de Bissap";
    }
};
JusBissap = __decorate([
    Priorite("basse")
], JusBissap);
//Création et test
const plat1 = new ThiebouNaar();
const plat2 = new YassaPoulet();
const plat3 = new JusBissap();
afficherPriorite(plat1);
afficherPriorite(plat2);
afficherPriorite(plat3);
