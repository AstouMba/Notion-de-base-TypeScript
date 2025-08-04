// décorateur de classe
function PlatSenegalais<T extends { new (...args: any[]): {} }>(constructor: T) {
  return class extends constructor {
    origine = "Sénégal";
    constructor(...args: any[]) {
      super(...args);
      console.log(`Préparation du plat : ${constructor.name}`);
      console.log("Ingrédients : riz, poisson, légumes, tomate...");
    }
  };
}

// Classe représentant le plat
@PlatSenegalais
class ThiebouDieune {
  chef: string;

  constructor(chef: string) {
    this.chef = chef;
  }

  servir() {
    console.log(`${this.chef} moy lay tadiale thiebou gnégno !`);
  }
}

// Test
const plat = new ThiebouDieune("Chef Zeulé");
plat.servir();
console.log("Origine :", (plat as any).origine); // ajout par décorateur
