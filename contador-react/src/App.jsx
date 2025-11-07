import { useState } from 'react'
import './App.css'

function App() {
  const [contador, setContador] = useState(0)

  return (
    <div> 

     <h1>Contador: {contador}</h1>
     <button onClick={() => setContador(contador + 1)}>➕ Aumentar</button>
     <button onClick={() => setContador(contador - 1)}>➖ Diminuir</button>
     <button onClick={() => setContador(0)}>🔁 Resetar</button>

    </div>
   
  )
}

export default App
