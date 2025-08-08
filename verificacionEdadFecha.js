let fechaNacimiento = "2018/05/15";

function verificarEdad() {
    let fechaNac = new Date(fechaNacimiento);
    let edad = new Date().getFullYear() - fechaNac.getFullYear();
    return {edad};
}

if(verificarEdad().edad >= 18 && verificarEdad().edad <= 110){
    console.log("Eres mayor de edad");
}else if(verificarEdad().edad >= 110){
 console.log("Deberias estar muerto")
}else{
    console.log("Eres menor de edad");
}