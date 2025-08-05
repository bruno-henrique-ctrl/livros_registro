import styled from "styled-components"
import type { Livro } from "../tipo/livro.ts"

type Item = Livro & {
    onDelete: (_id: string) => void
}

const BookItem: React.FC<Item> = ({ _id, nome, autor, ano, quantidade, lido, onDelete }) => (
    <Div $bg={lido}>
        <h2>{nome}</h2>
        <em>{autor}</em>
        <p><small>Lancamento:</small>{ano}</p>
        <p><small>Estoque:</small>{quantidade}</p>
        <p>Concluido: {lido ? 'Sim' : 'Não'}</p>

        <Button
            type="button"
            onClick={() => {
                if (_id) onDelete(_id);
                else alert("ID do livro não encontrado.");
            }}
        >
            Excluir
        </Button>
    </Div>
)

export default BookItem

const Div = styled.div<{ $bg: Boolean }>`
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: ${props => props.$bg ? '#e3ffe4ff;' : '#fcf5ebff;'}
    color: #6c6c6c; 
    max-width: 250px;
    width: 100%;
    border-radius: 10px;
    padding: 15px;
    margin: 10px;
    justify-content: space-between;

    &:hover {
        background-color: ${props => props.$bg ? '#ccffceff;' : '#f1ece1ff;'}
    }
`

const Button = styled.button`
    display: flex;
    flex-direction: column;
    background-color: #6c6c6c;
    color: #fff8ee;
    border: none;
    border-radius: 10px;
    margin: 3px 0;
    padding: 7px 13px;
    font-size: 1rem;

    &:hover {
        background-color: #8b0000ff;
    }
`