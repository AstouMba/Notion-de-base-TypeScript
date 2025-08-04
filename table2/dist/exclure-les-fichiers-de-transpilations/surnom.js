"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.genererSurnom = genererSurnom;
function genererSurnom(prenom) {
    const adjectifs = ["xalé cas", "mak bounex", "zeulé", "seugn breukh", "le sage"];
    const index = Math.floor(Math.random() * adjectifs.length);
    return `${prenom} ${adjectifs[index]}`;
}
