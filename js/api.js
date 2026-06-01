const gatosDiv = document.getElementById('gatos');
const boton = document.getElementById('botonGato');
boton.addEventListener('click', vergatos);

async function vergatos() {
    const api= await fetch('https://api.thecatapi.com/v1/images/search');
    const datos = await api.json();

    for (let i = 0; i < datos.length; i++) {
        let urlGato = datos[i].url;

        gatosDiv.innerHTML = `<img src="${urlGato}" width="400">`;


    }
    
}
vergatos();