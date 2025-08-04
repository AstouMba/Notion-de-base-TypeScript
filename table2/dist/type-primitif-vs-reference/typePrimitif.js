"use strict";
console.log("===== TYPES PRIMITIFS =====");
let age1 = 30;
let age2 = age1;
age2 = 40;
console.log("age1:", age1); // 30
console.log("age2:", age2); // 40
console.log("=> Les types primitifs sont copiés par valeur.\n");
console.log("===== TYPES PAR RÉFÉRENCE =====");
let user1 = { nom: "Awa" };
let user2 = user1; // Copie la référence
user2.nom = "Fatou";
console.log("user1.nom:", user1.nom); // Fatou
console.log("user2.nom:", user2.nom); // Fatou
console.log("=> Les objets sont partagés par référence.\n");
console.log("===== COPIE D’OBJET AVEC SPREAD OPERATOR =====");
let user3 = { nom: "Ali", age: 25 };
let user4 = Object.assign({}, user3); // Copie réelle
user4.nom = "Baye";
console.log("user3.nom:", user3.nom); // Ali
console.log("user4.nom:", user4.nom); // Baye
console.log("=> Le spread operator permet de cloner un objet indépendamment.\n");
console.log("===== TABLEAUX =====");
let tab1 = [1, 2, 3];
let tab2 = tab1;
tab2.push(4);
console.log("tab1:", tab1); // [1, 2, 3, 4]
console.log("tab2:", tab2); // [1, 2, 3, 4]
console.log("=> Les tableaux sont aussi partagés par référence.\n");
console.log("===== COPIE DE TABLEAU AVEC SPREAD OPERATOR =====");
let tab3 = [10, 20, 30];
let tab4 = [...tab3]; // Copie réelle
tab4.push(40);
console.log("tab3:", tab3); // [10, 20, 30]
console.log("tab4:", tab4); // [10, 20, 30, 40]
console.log("=> Le spread operator permet de dupliquer un tableau sans lien entre eux.\n");
console.log("===== BONUS : typeof et instanceof =====");
let texte = "Bonjour";
let personne = { nom: "Ndiaye" };
let liste = [1, 2, 3];
console.log("typeof texte:", typeof texte); // string
console.log("typeof personne:", typeof personne); // object
console.log("typeof liste:", typeof liste); // object
console.log("liste instanceof Array:", liste instanceof Array); // true
