const mascota = {
    nombre: "Firulais",
    edad: 5,
    vivo: true,
    raza: ['perro', 'labrador']
}


console.log (mascota);
console.log (mascota.nombre);
console.log (mascota.edad);
console.log (mascota.vivo);
console.log (mascota.raza[0]);

mascota.id = 1;
console.log (mascota.id);


//ejemplo 2 destructuring

const { nombre, edad, vivo, raza } = mascota;

console.log (nombre);
console.log (edad);
console.log (vivo);
console.log (raza[1]);

//ejemplo 3 destructuring

const web = {
    firts: 'webs',
    last: 'bos',
    link: {
        social:{
            facebook: 'https://facebook.com',
            instagram: 'https://instagram.com'
        }
    }
}

const {facebook, instagram} = web.link.social;

console.log(facebook,instagram);


//fetch
/*fetch('https://pokeapi.co/api/v2/pokemon/')
    .then(res => res.json())
    .then(data =>{
        console.log(data)
        data.results.forEach(element => {
            console.log(element.name);
        });
    })
    .catch(error => console.log(error));*/

//Async Await

const obtenerPokemiones = async() =>{

    try {
        
        const res = await fetch('https://pokeapi.co/api/v2/pokemon/')
        const data = await res.json()
       const nombreArry = data.results.map(poke => poke.name);
       console.log(nombreArry);
    } catch (error) {
        console.log(error)
        
    }
}
obtenerPokemiones()


const obtenerPokemiones2 = async() =>{

    try {
        
        const res = await fetch('https://pokeapi.co/api/v2/pokemon/')
        const data = await res.json()
       //const nombreArry = data.results.filter(poke => poke.name ==='venusaur');
       const nombreArry = data.results.filter(poke => poke.name !=='venusaur');
       console.log(nombreArry);
    } catch (error) {
        console.log(error)
        
    }
}

obtenerPokemiones2()