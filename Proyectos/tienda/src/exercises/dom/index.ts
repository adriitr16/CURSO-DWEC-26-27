/*
 *
 * DOM -> es un arbol de objetos construidos con html 
 *
  <html>

  <body>
  
    <h1> Tienda </h1>
      <div id"category"
        <input id="search" type="search" />
        <ul id="list"></ul>
      </div>
  </body>
  </html>

 document
      body
          h1
          input#search
          ul#list
 *
 Node -> Todos los elementos del dom se denominan NODOS(Node)
    Element -> Cualquier etiqueta
        HTMLelement -> textContent, classList, dataset, etc
            HTMLInputElement -> ,value, .checked, etc
                 HTMLButtonElement -> .disabled
 *
 ¿Como se seleccionan los elementos del DOM?
 document.querySelector("#category") -> metodo para seleccionar por ID o clases ******* mucho cuidado porque puede devolver undefined o unelements***

¿Cómo se tipa en typeScript?

de peor a mejor forma

const search = document.querySelector("#search")! as HTMLInputElement;
// ! -> La explicacion dice que no te preocupes que no es null, quita null de los posibles valores y me dice que te garantizo que existe

const search2 = document.querySelector<HTMLInputElement>("#search")
  Un poco mejor pero sigo sin comprobar en ningun momento si es null o un HTMLInputElement

LA FORMA CORRECTA:

const searchInput = document.querySelector("#search")
if(! (searchInput instaceOf HTMLInputElement)) {
    // te lanzo un error o te redirecciono a los errores
      throw new Error("No se encuentra la etiqueta search o no es un input")
}
console.log(searchInput.value) //Mostraria por pantalla lo que ha escrito el input
*/


console.log('Estoy en index.ts');

//CREAR VARIABLES QUE APUNTEN A CADA UNO DE LOS ELEMENTOS DEL DOM QUE TENGO DISEÑADOS EN EL HTML
const searchInput = document.getElementById("search") as HTMLInputElement;
const onlyInStockCheckbox = document.getElementById("only-in-stock") as HTMLInputElement;
const btnClicks = document.getElementById("btn-clicks") as HTMLButtonElement;
const listElement = document.getElementById("list") as HTMLUListElement;

