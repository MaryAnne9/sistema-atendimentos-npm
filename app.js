
const fs = require('fs');
const path = require('path');
const minimist = require('minimist');
const argumentos = minimist(process.argv.slice(2));
const aluno = argumentos.aluno;
const servico = argumentos.servico;

if (!aluno || !servico) {
    console.log('Erro: Informe --aluno e --servico para registrar.');
    process.exit();
}
const caminhoPasta = path.join(__dirname, 'registros');
const caminhoArquivo = path.join(caminhoPasta, 'atendimentos.txt');
if (!fs.existsSync(caminhoPasta)) {
    fs.mkdirSync(caminhoPasta);
}
const registro = `Aluno: ${aluno} | Serviço: ${servico}\n`;
fs.appendFileSync(caminhoArquivo, registro);
const historico = fs.readFileSync(caminhoArquivo, 'utf-8');

console.log('Atendimento do aluno registrado com sucesso!');
console.log('--- Histórico Completo ---');
console.log(historico);
 /* 03 Descobrindo o que o minimist faz
 O que apareceu dentro do objeto?
 Virou um pacote de dados organizado. Em vez de ficar tudo solto, o Minimist criou uma estrutura de "nome e valor" que facilita muito a leitura pelo código.

O que aconteceu com --cliente?
O Minimist deu uma limpada: ele arrancou os tracinhos e transformou o termo em uma chave (ou etiqueta) chamada cliente, guardando o valor "Ana" lá dentro.

O que aconteceu com --servico?
Mesma lógica do anterior. Ele pegou o que você digitou no terminal e converteu na propriedade servico com o valor "Teclado".

Por que usamos process.argv.slice(2)?
Porque o Node sempre traz "lixo" nas duas primeiras posições (o caminho do Node e do arquivo). O slice(2) serve para pular esses dois itens e focar só no que a gente realmente escreveu.

O que aconteceria se usássemos apenas process.argv?
Ia virar uma bagunça. O código tentaria ler os caminhos das pastas do seu PC como se fossem comandos, misturando configuração do sistema com os dados do programa.
 */



/* 04. Testando valores com espaços
O serviço apareceu completo?
Sim! Usando as aspas, o Node entendeu que "Troca de teclado" é uma coisa só, mesmo tendo espaços no meio.

Por que usamos aspas?
Elas servem como uma "cola". Elas avisam ao terminal que tudo o que está ali dentro deve ser tratado como um único bloco de texto, e não como comandos separados.

O que aconteceria se escrevêssemos sem aspas?
O Minimist ia se perder. Ele pegaria apenas a palavra "Troca" para o serviço e as outras palavras ("de" e "teclado") ficariam soltas, como se fossem comandos novos ou erros.

Comparação dos resultados:

Com aspas: O objeto fica limpo: { servico: 'Troca de teclado' }.

Sem aspas: O objeto fica zoneado: { servico: 'Troca', _: ['de', 'teclado'] }. Ele joga o resto do texto num array de "sobras".
*/

/* 05. Usando os dados recebidos
De onde vieram os valores?
Vieram direto do que você digitou no terminal. O código só pegou o que tava na frente das etiquetas e salvou nas variáveis.

Tava escrito no código?
Nada. O código agora é só a lógica, ele não conhece o "Bruno" nem a "Impressora" até você dar o comando.

Qual a vantagem?
É a praticidade. Você não precisa abrir o arquivo e mudar o código toda vez que mudar o cliente. O programa fica dinâmico e aceita qualquer valor na hora de rodar.
*/

/* 06. Juntando minimist com fs e path
O arquivo foi criado e o atendimento salvo?
Sim! Se a pasta já existia, o Node criou o arquivo sozinho e jogou a linha com o nome do Carlos e o serviço lá dentro.

O conteúdo veio do código ou do terminal?
Veio do terminal. O código só serviu como a "ponte" que pegou o que você digitou e escreveu no arquivo.

Qual método foi usado para não apagar o que já estava lá?
Foi o fs.appendFileSync. A sacada dele é que ele não sobrescreve o arquivo; ele só "pendura" a nova informação no final da lista, mantendo o histórico.
*/

/*
07. Registrando vários atendimentos
Os registros anteriores foram mantidos? Sim, o arquivo só foi crescendo. Nada do que a gente salvou antes sumiu.

Cada atendimento ficou em uma nova linha? Ficou sim, porque a gente usou o \n no código. Ele funciona como o "Enter", jogando cada novo registro para a linha de baixo.

O sistema já funciona como um histórico? Com certeza. Mesmo sendo simples, ele já guarda tudo o que aconteceu de forma organizada, criando uma trilha de atendimentos que você pode consultar depois.
*/

/*08. Criando a pasta no automático
A pasta apareceu sozinha?
Sim! Agora o código não depende de você criar nada na mão. Se ele não vê a pasta lá, ele mesmo cria.

Quais foram os comandos?
fs.existsSync: É o que "dá uma olhada" para ver se a pasta já existe.
fs.mkdirSync: É o que coloca a mão na massa e cria a pasta de verdade.

Por que isso é melhor?
Deixa o sistema à prova de erros. Antes, se a pasta não estivesse lá, o programa crashava. Agora ele se vira sozinho e garante que o atendimento vai ser salvo de qualquer jeito.
*/

/*09. Exibindo o histórico após salvar
O programa salvou e leu o arquivo?
Sim! Agora ele faz o ciclo completo: primeiro ele escreve o atendimento novo e, logo em seguida, abre o arquivo para ver o que tem dentro.

O histórico apareceu no terminal?
Apareceu. Graças ao console.log(historico), tudo o que estava guardado no .txt foi jogado na tela de uma vez.

Qual parte salva e qual lê?
Salva: O fs.appendFileSync. É ele quem coloca a informação lá no fim do arquivo.
Lê: O fs.readFileSync. É ele quem "puxa" o texto do arquivo para dentro de uma variável (usando o utf-8 para a gente conseguir ler as letras certinho).
*/

/*10. Validando dados
O que rola se faltar algo?
O programa não deixa passar. Se faltar o nome ou o serviço, ele te dá um esporro avisando que precisa dos dois e para tudo antes de fazer qualquer besteira no arquivo.

Pra que serve o process.exit()?
É o famoso "parar tudo". Se o dado tá errado, esse comando mata o processo na hora. Ele impede que o código continue rodando e tente salvar um registro incompleto.

Por que validar é importante?
Pra evitar lixo no sistema. Em sistemas reais, se você não valida, o banco de dados vira uma bagunça de campos vazios e erros. Isso garante que o programa só trabalhe com informação que presta.
*/
