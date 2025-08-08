
function cambiar() {
    document.getElementById("holaMundo").textContent = "Hola Mundo con javascript";

    }

function cambiarEstilo(){
    const holaMundo = document.getElementById("holaMundo");
    holaMundo.style.setProperty("color", "red");
    holaMundo.style.setProperty("text-align", "center");
    }
function Crear(){

    const elemento=document.createElement("div");
    elemento.textContent = "javascript permite crear páginas dinamics";
    elemento.style.setProperty("color","white");
    elemento.style.setProperty("background-color","red");
    elemento.style.setProperty("text-align","center");
    document.body.append(elemento);
        }
