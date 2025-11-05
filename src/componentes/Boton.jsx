import React from 'react'
import '../hojas-de-estilo/Boton.css'

function Boton(props) {
  console.log('Props: ', props)
  const esOperador = (valor) =>{
    //Si el children que nos envia desde App no es numero, ni '.' ni '=' retorna true y es operador.
    return isNaN(valor) && (valor !== '.') && (valor !== '=')
  };

  return (
    //trimEnd elimina espacios al final de la cadena
    <div 
      className={`boton-contenedor ${esOperador(props.children) ? 'operador' : ''}`.trimEnd()}
      onClick={() => props.manejarClic(props.children)}> {/*Estamos llamando a una funcion anonima para llame a otra funcion y retorne un valor.
      el evento onClick debe de llamar siemprea a una funcion, que llame a otra funcion y no a una funcion que retorne un valor.*/}
      {props.children}
    </div>
  )
}

export default Boton