const nums = [2, 8, 4, 7, 12, 87];
const pari = nums.filter((numero) => {
    if(numero %2===0){
        return true;
    }
})
console.log(pari)
// Crea un array a partire dall'array nums, che abbia solo i numeri pari
// Risultato: [2, 8, 4, 12]