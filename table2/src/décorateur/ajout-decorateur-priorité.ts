
//Décorateur de classe qui ajoute une priorité
function Priorite(niveau: string) {
  return function (constructor: Function) {
    constructor.prototype.priorite = niveau;
  };
} 

//Fonction utilitaire pour afficher la priorité
function afficherPriorite(obj: any) {
  console.log(` Priorité de ${obj.constructor.name} :`, obj.priorite);
}

//Classe représentant un plat du jour avec priorité élevée
@Priorite("haute")
class ThiebouNaar {
  nom = "ThiebouNaar";
}

//Classe représentant un plat secondaire
@Priorite("moyenne")
class YassaPoulet {
  nom = "Yassa Poulet";
}

//  Classe représentant un jus local (boisson)
@Priorite("basse")
class JusBissap {
  nom = "Jus de Bissap";
}

//Création et test
const plat1 = new ThiebouNaar();
const plat2 = new YassaPoulet();
const plat3 = new JusBissap();

afficherPriorite(plat1); 
afficherPriorite(plat2); 
afficherPriorite(plat3); 
