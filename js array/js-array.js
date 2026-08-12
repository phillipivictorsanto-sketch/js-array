
const marcaCarros = ['Ford', 'Toyota', 'Fiat', 'Volkswagen'];

console.log(`Tamanho do Vetor: ${marcaCarros.length}`);

for(let contadora = 0; contadora < marcaCarros.length; contadora++){
   console.log(`${contadora + 1} - ${marcaCarros[contadora]}`);
}