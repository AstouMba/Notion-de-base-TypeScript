"use strict";
// ===== let =====
let coco = 5;
coco = 10; //  On peut changer la valeur
console.log("let coco =", coco); // 10
// let a = 15;  Pas possible de redéclarer dans le même bloc
if (true) {
    let coco = 20; //  C'est une nouvelle variable locale au bloc
    console.log("let coco dans le bloc =", coco); // 20
}
console.log("let coco hors bloc =", coco); // 10 (reste inchangé)
// ===== const =====
const made = 100;
// b = 200;  Impossible de changer la valeur
console.log("const made =", made); // 100
const tableau = [1, 2];
tableau.push(3); //  On peut modifier le contenu d’un tableau
console.log("const tableau =", tableau); // [1, 2, 3]
// ===== var =====
var tangale = 50;
if (true) {
    var tangale = 60; //  Var ne respecte pas la portée de bloc
    console.log("var tangale dans le bloc =", tangale); // 60
}
console.log("var tangale hors bloc =", tangale); // 60 (la même variable a été modifiée)
// ===== var vs let dans une boucle =====
console.log("\nBoucle avec var :");
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log("var i =", i), 100);
}
// Affiche : 3, 3, 3 (var garde la même valeur à chaque tour)
console.log("\nBoucle avec let :");
for (let j = 0; j < 3; j++) {
    setTimeout(() => console.log("let j =", j), 100);
}
// Affiche : 0, 1, 2 (let garde une valeur propre à chaque tour)
