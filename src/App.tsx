// import UndefinedExample from "./components/UndefinedExample"
// import { EffectExample } from "./components/EffectExample"
import { PromiseError } from "./components/PromiseError"

function App() {
  
  const handleClick = () => {
    console.log('Este mensaje se mostrará debido al error lanzado')
    throw new Error('¡Error lanzado!')
  }
  return (
    <>
      <button className="button" onClick={handleClick}>Lanzar error</button>
      {/* <UndefinedExample /> */}
      {/* <EffectExample /> */}
      <PromiseError/>
    </>   
  )
}

export default App
