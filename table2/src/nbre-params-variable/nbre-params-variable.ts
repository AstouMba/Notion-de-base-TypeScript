function saluer(prenom: string, ...nomsDeFamille: string[]) {
  console.log(`Bonjour ${prenom} ${nomsDeFamille.join(" ")}`);
}

saluer("Astou", "Mbaye", "Mbow"); // Bonjour Astou Mbaye Mbow

// Le premier paramètre prenom est fixe

// Les suivants (nomsDeFamille) sont capturés dans un tableau
