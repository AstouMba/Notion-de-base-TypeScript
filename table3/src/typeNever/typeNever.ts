//Fonction qui lève toujours une erreur
function crash(message: string): never {
  throw new Error(message);
}

// crash("Quelque chose s'est mal passé !");
