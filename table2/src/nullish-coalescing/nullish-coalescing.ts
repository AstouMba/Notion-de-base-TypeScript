function afficherPrix(prix?: number) {
  const montant = prix ?? 1000;
  console.log(`Prix : ${montant} F`);
}

afficherPrix(0);      //  Prix : 0 F
afficherPrix();       //  Prix : 1000 F
