"use strict";
//1.copie par référence (alias, c’est le même objet en mémoire):
const original = { nom: "Awa", age: 25 };
const ref = original;
ref.age = 30;
console.log(original.age); //  30 → car `ref` et `original` sont le même objet
