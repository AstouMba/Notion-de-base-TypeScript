type users={
    [key:string]:string|number|boolean|null|Array<number|string|Array<number|string>>;

}

const user:users = {
    prenom:"astou",
    nom:"mbow",
    age:10,
    voitures:['BMW','Toyota',['fallouSiroumane']],
    fallou:null
}

