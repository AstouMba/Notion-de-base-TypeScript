    
export function genererSurnom(prenom: string): string {
  const adjectifs = ["xalé cas", "mak bounex", "zeulé", "seugn breukh", "le sage"];
  const index = Math.floor(Math.random() * adjectifs.length);
  return `${prenom} ${adjectifs[index]}`;
}