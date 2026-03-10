// funcion de cambio entre modo claro y oscuro
function cambiarModo(){

    document.body.classList.toggle("dark-mode");

    let icono = document.getElementById("icono-modo");

    if(document.body.classList.contains("dark-mode")){
        localStorage.setItem("modo","oscuro");
        icono.classList.remove("bi-moon");
        icono.classList.add("bi-sun");
    }else{
        localStorage.setItem("modo","claro");
        icono.classList.remove("bi-sun");
        icono.classList.add("bi-moon");
    }

}


// guardar el modo cuando se recarga la pagina
window.addEventListener("DOMContentLoaded", function(){

    let modoGuardado = localStorage.getItem("modo");

    if(modoGuardado == "oscuro"){
        document.body.classList.add("dark-mode");
    }

})


// alerta de confirmacion de inicio de pregunta
function confirmarInicio(){

    let confirmar = confirm("¿Estás seguro de comenzar con el quiz?");

    if(confirmar){
        let modal = new bootstrap.Modal(document.getElementById("modalCategoria"));
        modal.show();
    }

}


// banco de preguntas
var bancoPreguntas = {

    general: [

        {
            texto: "¿Capital de Francia?",
            opciones: ["Madrid", "París", "Roma", "Berlín"],
            correcta: 1
        },

        {
            texto: "¿Cuántos continentes existen?",
            opciones: ["5", "6", "7", "8"],
            correcta: 2
        },

        {
            texto: "¿Cuál es el océano más grande del mundo?",
            opciones: ["Atlántico", "Pacífico", "Índico", "Ártico"],
            correcta: 1
        },

        {
            texto: "¿Qué país tiene forma de bota?",
            opciones: ["España", "Italia", "Portugal", "Grecia"],
            correcta: 1
        },

        {
            texto: "¿Cuál es el idioma más hablado del mundo?",
            opciones: ["Español", "Inglés", "Chino mandarín", "Francés"],
            correcta: 2
        },

        {
            texto: "¿Cuál es el animal terrestre más grande?",
            opciones: ["Elefante", "Jirafa", "Rinoceronte", "Hipopótamo"],
            correcta: 0
        },

        {
            texto: "¿Cuántos días tiene un año bisiesto?",
            opciones: ["365", "366", "364", "367"],
            correcta: 1
        },

        {
            texto: "¿Qué instrumento mide la temperatura?",
            opciones: ["Barómetro", "Termómetro", "Higrómetro", "Altímetro"],
            correcta: 1
        },

        {
            texto: "¿Cuál es el país más grande del mundo?",
            opciones: ["Estados Unidos", "China", "Rusia", "Canadá"],
            correcta: 2
        },

        {
            texto: "¿Cuál es el metal más abundante en la corteza terrestre?",
            opciones: ["Hierro", "Aluminio", "Cobre", "Plata"],
            correcta: 1
        }

    ],

    ciencia: [

        {
            texto: "¿Cuál es el planeta más grande del sistema solar?",
            opciones: ["Marte", "Júpiter", "Saturno", "Venus"],
            correcta: 1
        },

        {
            texto: "¿Cuál es el gas que respiramos para vivir?",
            opciones: ["Oxígeno", "Hidrógeno", "Helio", "Nitrógeno"],
            correcta: 0
        },

        {
            texto: "¿Qué partícula tiene carga negativa?",
            opciones: ["Protón", "Electrón", "Neutrón", "Ion"],
            correcta: 1
        },

        {
            texto: "¿Cuál es el hueso más largo del cuerpo humano?",
            opciones: ["Tibia", "Fémur", "Húmero", "Radio"],
            correcta: 1
        },

        {
            texto: "¿Qué planeta es conocido como el planeta rojo?",
            opciones: ["Venus", "Marte", "Júpiter", "Mercurio"],
            correcta: 1
        },

        {
            texto: "¿Cuál es el órgano que bombea sangre?",
            opciones: ["Pulmón", "Riñón", "Corazón", "Hígado"],
            correcta: 2
        },

        {
            texto: "¿Qué ciencia estudia los seres vivos?",
            opciones: ["Química", "Física", "Biología", "Geología"],
            correcta: 2
        },

        {
            texto: "¿Qué fuerza mantiene a los planetas en órbita?",
            opciones: ["Magnetismo", "Gravedad", "Fricción", "Presión"],
            correcta: 1
        },

        {
            texto: "¿Cuál es el satélite natural de la Tierra?",
            opciones: ["Europa", "Titán", "La Luna", "Fobos"],
            correcta: 2
        },

        {
            texto: "¿Qué gas utilizan las plantas para la fotosíntesis?",
            opciones: ["Oxígeno", "Nitrógeno", "Dióxido de carbono", "Helio"],
            correcta: 2
        }

    ],

    historia: [

        {
            texto: "¿Quién descubrió América?",
            opciones: ["Cristóbal Colón", "Napoleón", "Simón Bolívar", "Magallanes"],
            correcta: 0
        },

        {
            texto: "¿En qué año llegó Colón a América?",
            opciones: ["1492", "1500", "1600", "1776"],
            correcta: 0
        },

        {
            texto: "¿Quién fue el primer presidente de Estados Unidos?",
            opciones: ["Thomas Jefferson", "Abraham Lincoln", "John Adams", "George Washington"],
            correcta: 3
        },

        {
            texto: "¿Qué civilización construyó las pirámides de Giza?",
            opciones: ["Mayas", "Egipcios", "Romanos", "Griegos"],
            correcta: 1
        },

        {
            texto: "¿Qué imperio gobernó gran parte de Europa en la antigüedad?",
            opciones: ["Imperio Azteca", "Imperio Mongol", "Imperio Romano", "Imperio Persa"],
            correcta: 2
        },

        {
            texto: "¿Quién fue conocido como el Libertador de América?",
            opciones: ["Simón Bolívar", "San Martín", "Hidalgo", "Morelos"],
            correcta: 0
        },

        {
            texto: "¿En qué país comenzó la Revolución Industrial?",
            opciones: ["Francia", "Alemania", "Reino Unido", "Italia"],
            correcta: 2
        },

        {
            texto: "¿Qué muro cayó en 1989 simbolizando el fin de la Guerra Fría?",
            opciones: ["Muro de Roma", "Muro de Berlín", "Gran Muralla China", "Muro de Jerusalén"],
            correcta: 1
        },

        {
            texto: "¿Quién fue el emperador francés derrotado en Waterloo?",
            opciones: ["Napoleón Bonaparte", "Luis XVI", "Carlos Magno", "Robespierre"],
            correcta: 0
        },

        {
            texto: "¿Qué civilización habitó Machu Picchu?",
            opciones: ["Azteca", "Inca", "Maya", "Olmeca"],
            correcta: 1
        }

    ],

    tecnologia: [

        {
            texto: "¿Qué significa CPU?",
            opciones: [
                "Central Processing Unit",
                "Computer Personal Unit",
                "Central Program Utility",
                "Control Processing User"
            ],
            correcta: 0
        },

        {
            texto: "¿Quién fundó Microsoft?",
            opciones: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Elon Musk"],
            correcta: 1
        },

        {
            texto: "¿Qué empresa desarrolla el sistema operativo Android?",
            opciones: ["Apple", "Microsoft", "Google", "Samsung"],
            correcta: 2
        },

        {
            texto: "¿Qué significa HTML?",
            opciones: [
                "HyperText Markup Language",
                "HighText Machine Language",
                "Hyper Tool Multi Language",
                "Home Tool Markup Language"
            ],
            correcta: 0
        },

        {
            texto: "¿Cuál es el navegador creado por Google?",
            opciones: ["Firefox", "Chrome", "Edge", "Safari"],
            correcta: 1
        },

        {
            texto: "¿Qué dispositivo se utiliza para almacenar datos permanentemente?",
            opciones: ["RAM", "Disco duro", "Procesador", "Tarjeta gráfica"],
            correcta: 1
        },

        {
            texto: "¿Qué lenguaje se usa principalmente para dar estilo a páginas web?",
            opciones: ["HTML", "Python", "CSS", "C++"],
            correcta: 2
        },

        {
            texto: "¿Qué red conecta computadoras a nivel mundial?",
            opciones: ["LAN", "Bluetooth", "Internet", "USB"],
            correcta: 2
        },

        {
            texto: "¿Qué empresa fabrica el iPhone?",
            opciones: ["Samsung", "Apple", "Huawei", "Xiaomi"],
            correcta: 1
        },

        {
            texto: "¿Qué significa USB?",
            opciones: [
                "Universal Serial Bus",
                "United System Base",
                "Universal System Board",
                "User Serial Band"
            ],
            correcta: 0
        }

    ]

};


// variables del quiz
var preguntas = [];
var indiceActual = 0;
var puntaje = 0;
var respuestaSeleccionada = null;


// iniciar quiz
function iniciarQuiz(categoria){

    preguntas = bancoPreguntas[categoria];

    document.getElementById("pantalla-inicio").classList.add("d-none");
    document.getElementById("pantalla-quiz").classList.remove("d-none");

    indiceActual = 0;
    puntaje = 0;

    mostrarPregunta();
}


// mostrar pregunta
function mostrarPregunta(){

    let pregunta = preguntas[indiceActual];

    document.getElementById("numero-pregunta").innerText =
        "Pregunta " + (indiceActual + 1);

    document.getElementById("texto-pregunta").innerText =
        pregunta.texto;

    for(let i = 0; i < 4; i++){

        document.getElementById("opcion" + i).innerText =
            pregunta.opciones[i];

    }

    respuestaSeleccionada = null;

    for(let i = 0; i < 4; i++){
        document.getElementById("opcion" + i)
        .classList.remove("respuesta-seleccionada");
    }

}


// seleccionar respuesta
function seleccionarRespuesta(opcion){

    respuestaSeleccionada = opcion;

    for(let i = 0; i < 4; i++){
        document.getElementById("opcion" + i)
        .classList.remove("respuesta-seleccionada");
    }

    document.getElementById("opcion" + opcion)
    .classList.add("respuesta-seleccionada");

}


// siguiente pregunta
function siguientePregunta(){

    if(respuestaSeleccionada == null){

        alert("Debes seleccionar una respuesta");
        return;

    }

    if(respuestaSeleccionada == preguntas[indiceActual].correcta){

        puntaje = puntaje + 1;

    }

    indiceActual = indiceActual + 1;

    if(indiceActual < preguntas.length){

        mostrarPregunta();

    }else{

        mostrarResultado();

    }

}


// mostrar resultado
function mostrarResultado(){

    document.getElementById("pantalla-quiz").classList.add("d-none");
    document.getElementById("pantalla-resultado").classList.remove("d-none");

    document.getElementById("puntaje-final").innerText =
        "Obtuviste " + puntaje + " de " + preguntas.length;

    if(puntaje >= 8){

        document.getElementById("mensaje-final").innerText =
        "Excelente desempeño";

    }else if(puntaje >= 5){

        document.getElementById("mensaje-final").innerText =
        "Buen trabajo";

    }else{

        document.getElementById("mensaje-final").innerText =
        "Necesitas estudiar más";

    }

}


// reiniciar quiz
function reiniciarQuiz(){

    document.getElementById("pantalla-resultado").classList.add("d-none");
    document.getElementById("pantalla-inicio").classList.remove("d-none");

}