import { useState } from "react"
import type { Livro } from "../tipo/livro.ts"
import styled from "styled-components";

type Form = {
    onAdd: (livro: Livro) => void;
};

const BookForm: React.FC<Form> = ({ onAdd }) => {
    const [livro, setLivro] = useState<Omit<Livro, '_id'>>({
        nome: '',
        autor: '',
        ano: 0,
        quantidade: 0,
        lido: false
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, type, value, checked } = e.target;

        setLivro(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : type === 'number' ? Number(value) : value
        }));
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (
            livro.nome.trim() === '' ||
            livro.autor.trim() === '' ||
            livro.ano === 0 ||
            livro.quantidade === 0
        )
            return alert("Preencha os campos.");

        if (livro.quantidade < 0)
            return alert('Digite uma quantidade positiva.')

        onAdd(livro);

        setLivro({
            nome: "",
            autor: "",
            ano: 0,
            quantidade: 0,
            lido: false
        });
    };

    return (
        <FormContainer onSubmit={handleSubmit}>
            <H2>Formulario de Registro</H2>
            <Div>
                <Input
                    type="text"
                    name="nome"
                    placeholder="Nome do Livro:"
                    onChange={handleChange}
                    value={livro.nome}
                />
                <Input
                    type="text"
                    name="autor"
                    placeholder="Autor:"
                    onChange={handleChange}
                    value={livro.autor}
                />
            </Div>
            <Div2>
                <Input
                    type="number"
                    name="ano"
                    placeholder="Ano de lançamento:"
                    onChange={handleChange}
                    value={livro.ano === 0 ? '' : livro.ano}
                />
                <Input
                    type="number"
                    name="quantidade"
                    placeholder="Quantidade:"
                    onChange={handleChange}
                    value={livro.quantidade === 0 ? '' : livro.quantidade}
                />
                <Label>
                    Lido:
                    <CheckboxWrapper>
                        <StyledCheckbox
                            name="lido"
                            checked={livro.lido}
                            onChange={handleChange}
                        />
                        <Slider />
                    </CheckboxWrapper>
                </Label>

            </Div2>

            <Button type="submit">Adicionar Livro</Button>
        </FormContainer>
    )
}

export default BookForm

const FormContainer = styled.form`
    display: flex;
    flex-direction: column;
    max-width: 400px;
    width: 100%;
    margin: 4rem auto;
`

const H2 = styled.h2`
    font-size: 2.2rem;
    text-align: center;
    margin: 20px 0;
    color: #6c6c6c;
`

const Div = styled.div`
    display: flex;
    flex-direction: column;
`

const Div2 = styled.div`
    display: flex;
    gap: 10px;
    align-items: center;

    input {
        flex: 1;
    }

    @media (max-width: 500px) {
        flex-direction: column;
    }
`;

const Label = styled.label`
    display: flex;
    align-items: center;
`

const Input = styled.input`
    background-color: #eae4d8;
    color: #575757;
    border: none;
    border-radius: 10px;
    margin: 3px 0;
    padding: 10px 15px;
    font-size: 1rem;
    width: 100%;
`

const Button = styled.button`
    display: flex;
    flex-direction: column;
    background-color: #6c6c6c;
    color: #fff8ee;
    border: none;
    border-radius: 10px;
    margin: 3px 0;
    padding: 10px 15px;
    font-size: 1.1rem;

    &:hover {
        background-color:#575757;
    }
`

const CheckboxWrapper = styled.label`
  position: relative;
  display: inline-block;
  width: 50px;
  height: 26px;
`;

const HiddenCheckbox = styled.input.attrs({ type: 'checkbox' })`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`;

const Slider = styled.span`
  position: absolute;
  cursor: pointer;
  top: 0; left: 0; right: 0; bottom: 0;
  background-color: #ccc;
  border-radius: 26px;
  transition: 0.4s;

  &::before {
    position: absolute;
    content: "";
    height: 22px;
    width: 22px;
    left: 2px;
    bottom: 2px;
    background-color: white;
    border-radius: 50%;
    transition: 0.4s;
  }
`;

const StyledCheckbox = styled(HiddenCheckbox)`
  &:checked + ${Slider} {
    background-color: #6c6c6c;
  }
  &:checked + ${Slider}::before {
    transform: translateX(24px);
  }
`;
