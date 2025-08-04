// Déclaration de variables booléennes
let estConnecte: boolean = true;
let estAdmin: boolean = false;

console.log("Connecté ?", estConnecte);    // true
console.log("Admin ?", estAdmin);          // false

// Utilisation dans une condition
if (estConnecte) {
  console.log("Bienvenue !");
} else {
  console.log("Veuillez vous connecter.");
}

// Fonction qui retourne un boolean
function estMajeur(age: number): boolean {
  return age >= 18;
}

console.log("18 ans ou plus ?", estMajeur(21)); // true
console.log("18 ans ou plus ?", estMajeur(17)); // false

// Inversion de valeur
let visible: boolean = false;
visible = !visible;
console.log("Visibilité :", visible); // true

// Conversion implicite en boolean
const chaine1 = "hello";
const chaine2 = "";

console.log("chaine1:", !!chaine1); // true
console.log("chaine2:", !!chaine2); // false

// À éviter : Boolean avec majuscule
let a: boolean = true;           // recommandé
let b: Boolean = new Boolean();  //  objet (inutile)

console.log(typeof a); // "boolean"
console.log(typeof b); // "object"

// Utilisation dans un tableau
const valeurs = [true, false, true, false];
const seulementVrais = valeurs.filter(v => v);
console.log("Vrais uniquement :", seulementVrais); // [true, true]

// Exercice complet
function autorisation(estConnecte: boolean, estAdmin: boolean): boolean {
  return estConnecte && estAdmin;
}

console.log("Accès :", autorisation(true, false)); // false
console.log("Accès :", autorisation(true, true));  // true
