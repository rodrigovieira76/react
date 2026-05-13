import { useEffect, useState } from "react";
import Produto from "./components/Produto"

const API_URL = 'https://crudcrud.com/api/f025133b0d034b2e84fe450d9fea3af4/produtos';

function App() {

  const [produtos, setProdutos] = useState([]);
  const [novoProduto, setNovoProduto] = useState('');

  //buscar os dados na api
  useEffect(() => {
    fetch(API_URL)
    .then(res => res.json())
    .then(dados => setProdutos(dados))
    .catch(error => console.error(error))
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault();

    if(novoProduto.trim() === '') return;

    //envio para Api    
    const nova = {texto: novoProduto.trim()}
    fetch(API_URL, {
      method: 'POST',
      headers: {'Content-Type': 'application.json'},
      body: JSON.stringify(nova)
    })
    .then(res => res.json())
    .then(produtoCriado => {
      setProdutos([...produtos, produtoCriado]);
      setNovoProduto('');
    })
    .catch(error => console.error(error))    
  }

  return (
    <main>
      <h1> Produtos</h1>
      <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Digite o produto"
          value={novoProduto}
          onChange={(e) => setNovoProduto(e.target.value)}
          />
          <button type="submit">Adicionar</button>
      </form>
        <ul>
          {produtos.map(produto => <Produto key={produto.id} texto={produto.texto}/>)}
        </ul>
    </main>
  )
}

export default App
