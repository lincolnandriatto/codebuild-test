const {
  SecretsManagerClient,
  PutSecretValueCommand,
  CreateSecretCommand,
} = require("@aws-sdk/client-secrets-manager");

const client = new SecretsManagerClient({ region: "sa-east-1" }); // Altere para sua região

async function upsertSecret(secretName, secretValue) {
  // Converte para string JSON caso você passe um objeto
  const secretString =
    typeof secretValue === "string" ? secretValue : JSON.stringify(secretValue);

  try {
    // 1. Tenta atualizar o valor do segredo existente
    const updateCommand = new PutSecretValueCommand({
      SecretId: secretName,
      SecretString: secretString,
    });

    const response = await client.send(updateCommand);
    console.log("Segredo atualizado com sucesso:", response.ARN);
    return response;
  } catch (error) {
    // 2. Se o erro for porque o segredo não existe, cria um novo
    if (error.name === "ResourceNotFoundException") {
      console.log("Segredo não encontrado. Criando um novo...");

      const createCommand = new CreateSecretCommand({
        Name: secretName,
        SecretString: secretString,
        Description: "Segredo criado via Node.js SDK", // Opcional
      });

      const createResponse = await client.send(createCommand);
      console.log("Segredo criado com sucesso:", createResponse.ARN);
      return createResponse;
    }

    // 3. Se for outro erro (ex: falta de permissão, segredo marcado para exclusão), repassa o erro
    console.error("Erro ao manipular o segredo:", error);
    throw error;
  }
}

module.exports = { upsertSecret }
