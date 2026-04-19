const frutas = ["Maçã","Banana","Uva"]
const numero = [10,20,30]
const numeros = [5,10,15]
const nomes = ["Ana","Carlos","João"]
const cidades = ["São Paulo","Rio","Curitiba"]
const precos = [10,25,40]
const cores = ["Azul",", Vermelho",", Verde"]
const idades = [18,21,30]
const jogos = ["Minecraft","FIFA","GTA"]
const comidas = ["Pizza","Hambúrguer","Sushi"]
const filmes = ["Matriz","Batman","Avatar","Interstelar"]
const linguagens = ["JavaScript","Pyhton","Java","C#"]
const valores = [2,4,6]
const tarefas = ["Estudar React", "Fazer exercícios", "Praticar código"]

export default function Frutas () {
    return(
        <>
            <p>1-Primeira Fruta: {frutas[0]}</p>
            <p>2-Eu gosto de {frutas[1]} e {frutas[2]}</p>
            <p>3-Primeiro número: {numero[0]}</p>
            <p>3-Segundo número: {numero[1]}</p>
            <p>4-Resultado da soma: {numeros[0] + numeros[1] + numeros[2]}</p>
            <p>5-Aluno 1:{nomes[0]}</p>
            <p>5-Aluno 2:{nomes[1]} </p>
            <p>5-Aluno 3:{nomes[2]}</p>
            <p>6- Minha cidade favorita é {cidades[1]}</p>
            <p>7-Preço do produto 1:R${precos[0]} </p>
            <p>7-Preço do produto 2:R${precos[1]} </p>
            <p>8-Minhas cores favoritas são {cores}</p>
            <p>9-A soma das duas primeiras idades são {idades[0] + idades[1]}</p>
            <p>10-Meu jogo favorito é {jogos[2]}</p>
            <p>11-Hoje eu quero comer {comidas[0]}</p>
            <p>12-Quantidade de filmes: {filmes.length}</p>
            <p>13-Primeira Linguagem: {linguagens[0]}</p>
            <p>13-Ultima Linguagem: {linguagens[3]}</p>
            <p>14-Resultado: {valores[0] + valores[1] + valores[2]}</p>
            <p>15-Minhas tarefas hoje:</p>
            <p>15-{tarefas[0]}</p>
            <p>15-{tarefas[1]}</p>
            <p>15-{tarefas[2]}</p>

        </>
    )
}