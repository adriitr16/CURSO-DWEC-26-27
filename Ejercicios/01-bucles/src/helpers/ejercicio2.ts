//CREAR UNA FUNCION QUE SE LE PASE COMO PARAMETRO UN TEXTO Y LO 
//ENCRIPTE. AÑADIR UNA FUNCION INVERSA QUE UNA CADENA DE TEXTO 
//ENCRIPTADA LA DESENCRIPTE
//Nota: Buscar alguna librería que permita generar cadenas encriptadas de forma segura

import CryptoJS from "crypto-js"

let texto : string = "Hola me llamo adrian"
let clave : string = "mi-clave-secreta-22"

let textoEncrip : string = ""

function encriptadorTexto(texto:String, clave:string): string {
let textoCifrado: string = CryptoJS.AES.encrypt(texto, clave).toString()
return textoCifrado
}

function desencriptadorTexto(textoEncrip: string, clave: string): string {
  const textoCasiDesencriptado : string = CryptoJS.AES.decrypt(textoEncrip, clave)
  const textoOriginal: string = textoCasiDesencriptado.toString(CryptoJS.enc.Utf8)
  return textoOriginal
}


export function ejecutarEjercicio2(): void {
  const mensaje = "Hola mundo"
  //encriptemos:
  const mensajeEncriptado: string = encriptadorTexto(mensaje)
  console.log("Mensaje encriptado: ", mensajeEncriptado)
  console.log(´El mensaje ${mensaje} encriptado se convierte en ${mensajeEncriptado}, 
              y al desencriptar se convierte en ${desencriptar(mensajeEncriptado)}´)
}

textoEncrip = encriptadorTexto(texto, clave)
console.log("Texto encriptado:", textoEncrip)


let textoDesencrip: string = desencriptadorTexto(textoEncrip, clave)
console.log("Texto desencriptado:", textoDesencrip)
