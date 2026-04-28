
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