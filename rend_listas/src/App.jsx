
import './App.css'
import Lista from './assets/components/evento/Lista'
function App() {
  const meusItens = ['React', 'Angular ', 'Typescript']
  return (
    <>
      <div className='App'>
        <h1>Renderizando Listas</h1>
        <Lista itens = {meusItens}/>
        <Lista itens = {[]}/>
      </div>
    </>
  )
}

export default App
