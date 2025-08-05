import styled from "styled-components";
import type { Livro } from "../tipo/livro.ts";
import BookItem from "./BookItem.tsx";

type Lista = {
    livros: Livro[]
    onDelete: (_id: string) => void
}

const BookList: React.FC<Lista> = ({ livros, onDelete }) => {
    if (livros.length === 0) {
        return <P>Nenhum livro cadastrado.</P>;
    }

    return (
        <Div>
            {livros.map((livro: Livro) => (
                <BookItem
                    key={livro._id}
                    _id={livro._id}
                    nome={livro.nome}
                    autor={livro.autor}
                    ano={livro.ano}
                    quantidade={livro.quantidade}
                    lido={livro.lido}
                    onDelete={() => onDelete(livro._id!)}
                />
            ))}
        </Div>
    )
}

export default BookList

const Div = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
`

const P = styled.p`
    font-size: 2rem;
    text-align: center;
    font-weight: bold;
    color: #6c6c6c;
`