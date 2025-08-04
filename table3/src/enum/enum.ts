
// Enum numérique auto
enum Direction {
  Nord,
  Est,
  Sud,
  Ouest
}
console.log(Direction.Sud);       // 2
console.log(Direction[0]);        // "Nord"

// Enum numérique avec valeurs fixes
enum StatusCode {
  OK = 200,
  NOT_FOUND = 404,
  UNAUTHORIZED = 401
}
console.log(StatusCode.NOT_FOUND);   // 404
console.log(StatusCode[401]);        // "UNAUTHORIZED"

// Enum numérique partiellement défini
enum Etape {
  INIT = 10,
  CHARGEMENT,  // 11
  TERMINE      // 12
}
console.log(Etape.CHARGEMENT); // 11

// Enum hétérogène (à éviter)
enum Réponse {
  NON = 0,
  OUI = "oui"
}
console.log(Réponse.NON); // 0
console.log(Réponse.OUI); // "oui"
