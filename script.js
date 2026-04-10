function calcularfaren(){
    let num = Number(prompt("Escriba su temperatura en Celcius"));
     
    // Validamos la infromacion que igresa el usuario
    if (isNaN(num)) {
        alert("Error: Debes ingresar un número válido");
        return;
    }
    let resultadoFaren = num + " Grados Celsius son " + (num * 1.8 + 32) + " grados Fahrenheit"; // Operacion
    
    //Imprimimos los resultados 
    console.log(num + " Grados celcius son " + (num*1.8+32) + " grados Fahrenheit ");
    document.getElementById("resultadoFaren").innerText = resultadoFaren; 

}

function calcularkelvin(){
    let num = Number(prompt("Escriba su temperatura en Celcius"));

    // Validamos la informacion que escribe el usuario
    if (isNaN(num)) {
        alert("Error: Debes ingresar un número válido");
        return; 
    }
    let resultadoKelvin = num + " Grados celcius son " + (num + 273.15) + " grados Kelvin"; //Operacion

    //Imprimimos los resultados    
    console.log(num + " Grados celcius son " + (num+273.15) + " grados Kelvin ");
    document.getElementById("resultadoKelvin").innerText = resultadoKelvin;

}
