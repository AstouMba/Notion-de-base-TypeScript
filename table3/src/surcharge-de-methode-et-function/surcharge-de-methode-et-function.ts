type User = {
  id: number;
  username: string;
};

// Surcharges
function getUser(id: number): User;
function getUser(username: string): User;

// Implémentation
function getUser(param: any): User {
  if (typeof param === "number") {
    return { id: param, username: "user" + param };
  } else {
    return { id: 0, username: param };
  }
}

// Utilisation
const u1 = getUser(5);        // { id: 5, username: "user5" }
const u2 = getUser("astou");  // { id: 0, username: "astou" }
