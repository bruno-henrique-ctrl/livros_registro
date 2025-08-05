import { useEffect, useState } from "react";
import axios from "axios";
import { createGlobalStyle } from 'styled-components'
import BookForm from "./components/BookForm.tsx"
import BookList from "./components/BookList.tsx"
import type { Livro } from "./tipo/livro";

const App = () => {
  const [livros, setLivros] = useState<Livro[]>([]);

  const api = 'https://crudcrud.com/api/86ad3ad981254332b1e83b1b3fcb3e3d/livros'

  useEffect(() => {
    axios.get<Livro[]>(api)
      .then(response => setLivros(response.data))
  }, [])

  const handleAdd = async (novoLivro: Omit<Livro, '_id'>) => {
    const livroExiste = livros.some((livro) => livro.nome === novoLivro.nome);
    if (livroExiste) return alert('Esse livro já existe no estoque.');

    try {
      const response = await axios.post<Livro>(api, novoLivro);

      const livroComId = response.data;

      setLivros((prev: Livro[]) => [...prev, livroComId]);
    } catch (error) {
      console.error("Erro ao adicionar livro:", error);
    }
  };

  const handleDelete = async (_id: string) => {
    try {
      await axios.delete(`${api}/${_id}`);
      setLivros((prev: Livro[]) => prev.filter((livro) => livro._id !== _id));
    } catch (error) {
      console.error("Erro ao deletar livro:", error);
    }
  };


  return (
    <>
      <GlobalStyle />
      <BookForm onAdd={handleAdd} />
      <BookList livros={livros} onDelete={handleDelete} />
    </>
  )
}

export default App

const GlobalStyle = createGlobalStyle`
  /* Reset básico moderno */
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body {
    height: 100%;
    line-height: 1.5;
    font-family: sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: #fdf9ee;
    color: #000;
  }

  img, picture, video, canvas, svg {
    display: block;
    max-width: 100%;
    height: auto;
  }

  input, button, textarea, select {
    font: inherit;
    border: none;
    background: none;
    outline: none;
  }

  button {
    cursor: pointer;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  ul, ol {
    list-style: none;
  }

  table {
    border-collapse: collapse;
    border-spacing: 0;
  }
`;


