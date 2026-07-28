// FECHA
const fecha = document.getElementById("fecha");
const hoy = new Date();
const opciones = {
    day: "numeric",
    month: "long",
    year: "numeric"
};
fecha.textContent = hoy.toLocaleDateString("es-MX", opciones);

// 1. NOTICIA PRINCIPAL (Con tu nueva API Key de NewsAPI)
const apiKeyGlobal = "v9SKA791L4kLKXyjv4wGEanbojybThZ_279V653X5i9BumIT";

const tituloNoticia = document.querySelector("#noticia-principal h2");
const descripcionNoticia = document.querySelector("#noticia-principal p");
const imagenNoticia = document.querySelector("#noticia-principal img");
const enlaceNoticia = document.querySelector("#noticia-principal a");

async function cargarNoticiaPrincipal(){
    const url = `https://api.currentsapi.services/v1/search?keywords=tecnologia&language=es&apiKey=${apiKeyGlobal}`;

    try{
        const respuesta = await fetch(url);
        const datos = await respuesta.json();

        if (datos.news && datos.news.length > 0) {
            const noticia = datos.news[0];
            tituloNoticia.textContent = noticia.title;
            descripcionNoticia.textContent = noticia.description;

            if (noticia.image && noticia.image !== "None") {
                imagenNoticia.src = noticia.image;
            }
            enlaceNoticia.href = noticia.url;
            enlaceNoticia.textContent = "Leer noticia completa";
        }
    }catch(error){
        console.log("Error al cargar la noticia principal:", error);
    }
}
cargarNoticiaPrincipal();

// 2. SECCIÓN VIAJES
const tituloViajes = document.querySelector("#viajes h3");
const descripcionViajes = document.querySelector("#viajes p");
const imagenViajes = document.querySelector("#viajes img");
const enlaceViajes = document.querySelector("#viajes a");

async function cargarViajes() {
    const urlViajes = `https://api.mediastack.com/v1/news?access_key=b6bf62cf1858ced6a9b4e1e1369f6285&languages=es&keywords=viajes,turismo&limit=1`;

    try {
        const respuesta = await fetch(urlViajes);
        const datos = await respuesta.json();

        if (datos.data && datos.data.length > 0) {
            const noticia = datos.data[0];
            tituloViajes.textContent = noticia.title;
            descripcionViajes.textContent = noticia.description;
            
            if (noticia.image) {
                imagenViajes.src = noticia.image;
            }
            enlaceViajes.href = noticia.url;
            enlaceViajes.textContent = "Leer más";
        }
    } catch (error) {
        console.log("Error al cargar los viajes:", error);
    }
}
cargarViajes();

// 3. SECCIÓN MODA
const apiKeyModa = "v9SKA791L4kLKXyjv4wGEanbojybThZ_279V653X5i9BumIT";
const tituloModa = document.querySelector("#moda h3");
const descripcionModa = document.querySelector("#moda p");
const imagenModa = document.querySelector("#moda img");
const enlaceModa = document.querySelector("#moda a");

async function cargarModa() {
    const urlModa = `https://api.currentsapi.services/v1/search?keywords=moda&language=es&apiKey=${apiKeyModa}`;

    try {
        const respuesta = await fetch(urlModa);
        const datos = await respuesta.json();

        if (datos.news && datos.news.length > 0) {
            const noticia = datos.news[0];
            tituloModa.textContent = noticia.title;
            descripcionModa.textContent = noticia.description;
            
            if (noticia.image && noticia.image !== "None") {
                imagenModa.src = noticia.image;
            }
            enlaceModa.href = noticia.url;
            enlaceModa.textContent = "Leer más";
        }
    } catch (error) {
        console.log("Error al cargar la sección de moda:", error);
    }
}
cargarModa();

