import { useState } from 'react';
import './App.css';
import Boton from './componentes/Boton';
import { BotonClear } from './componentes/BotonClear';
import { Pantalla } from './componentes/Pantalla';
import freecamplogo from './imagenes/logo FreecodeCamp.svg'
import { evaluate } from 'mathjs';

function App() {
  let [input, setInput]= useState('');
  let [operador, setOperador]= useState(false);

  const agregarInput = (valor) => {
    if(valor === '+' || valor === '-' || valor === '*' || valor === '/'){
      if(!operador){
        setOperador(true)
        setInput(input + valor)
      }
    } else {
      setInput(input + valor)
    }
  }

  const  calcularResultado = () => {
    setInput(evaluate(input))
    setOperador(false)
  }

  return (
    <div className='App'>
      <div className='freecodecamp-logo-contenedor'>
        <img 
          src={freecamplogo}
          className='frecodecamp-logo'
          alt='Logo de FreeCodeCamp' />
      </div>
      <div className='contenedor-calculadora'>
        <Pantalla input={input}/>
        <div className='fila'>
          <Boton manejarClic={agregarInput}>1</Boton> 
          <Boton manejarClic={agregarInput}>2</Boton> 
          <Boton manejarClic={agregarInput}>3</Boton> 
          <Boton manejarClic={agregarInput}>+</Boton> 
        </div>
        <div className='fila'>
          <Boton manejarClic={agregarInput}>4</Boton> 
          <Boton manejarClic={agregarInput}>5</Boton> 
          <Boton manejarClic={agregarInput}>6</Boton> 
          <Boton manejarClic={agregarInput}>-</Boton> 
        </div>
        <div className='fila'>
          <Boton manejarClic={agregarInput}>7</Boton> 
          <Boton manejarClic={agregarInput}>8</Boton> 
          <Boton manejarClic={agregarInput}>9</Boton> 
          <Boton manejarClic={agregarInput}>*</Boton> 
        </div>
        <div className='fila'>
          <Boton manejarClic={calcularResultado}>=</Boton> 
          <Boton manejarClic={agregarInput}>0</Boton> 
          <Boton manejarClic={agregarInput}>.</Boton> 
          <Boton manejarClic={agregarInput}>/</Boton> 
        </div>
        <div className='fila'>
          <BotonClear manejarClear={() => setInput('')}>Clear</BotonClear>
        </div>
      </div>
    </div>
  );
}

export default App;
