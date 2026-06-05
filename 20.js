const array = ["foo", "bar", "teste", "foobar", "foo", "bar", "foo", "foo", "teste",];

const objeto = {};

for(const string of array){
    objeto[string] = objeto[string] ? objeto[string] + 1 : 1
}

console.log(objeto);