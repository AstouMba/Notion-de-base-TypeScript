// dev/debug.dev.ts

import { genererSurnom } from "../src/exclure-les-fichiers-de-transpilations/surnom";

const prenoms = ["Ya Tedene", "Fabi", "Ousmane", "Fallou", "Dié"];

for (const prenom of prenoms) {
  const surnom = genererSurnom(prenom);
  console.log(` ${surnom}`);
}
