// Explication : readonly empêche la modification d’un attribut.
class architecte{
    readonly name :string;

    constructor(name:string){
        this.name = name;
    }
}
const architecte1 = new architecte("Babacar Mbow");
console.log(architecte1.name);
// architecte1.name = "Babacar Mbow"; // Erreur :
// Cannot assign to 'name' because it is a read-only property.