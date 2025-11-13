const people = [
  { name: 'Paolo', age: 35 },
  { name: 'Giulia', age: 24 },
  { name: 'Marco', age: 67 }
];
const peopleNames= []
for(let i=0; i<people.length;i++){
  const nomi = people[i]
  peopleNames.push(nomi.name)
}
console.log(peopleNames);

// Stampa in console tutti i nomi
// Risultato: 'Paolo', 'Giulia', 'Marco'