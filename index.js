const executaApiRotacaoCredenciais = require('./executaApiRotacaoCredencial.js');

async function main() {
	
	console.log("inicializa");

    await executaApiRotacaoCredenciais.executa();

	console.log("finalizado com sucesso");
	
}

main();