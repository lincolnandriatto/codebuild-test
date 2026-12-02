const secret = require('./secretManager.js');

async function main() {
	
	console.log("inicializa");

    const nomeDoSegredo = "app/user";
    const dadosDoSegredo = {
		apiKey: "abcde",
		url: "https://exemplo.com",
    };

    await secret.upsertSecret(nomeDoSegredo, dadosDoSegredo);

	console.log("finalizado com sucesso");
	
}

main();