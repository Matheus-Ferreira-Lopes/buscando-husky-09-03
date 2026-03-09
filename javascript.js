// Definição da URL da API como constante (Boa prática para manutenção)
const API_URL = 'https://dog.ceo/api/breed/husky/images/random';

/**
 * Função assíncrona para buscar a imagem do Husky
 * Utiliza async/await para gerenciar a promessa da requisição HTTP
 */
async function fetchHuskyImage() {
  try {
    // 1. Realiza a requisição HTTP
    const response = await fetch(API_URL);

    // Verifica se a requisição foi bem-sucedida (status 200-299)
    if (!response.ok) {
      throw new Error(`Erro na requisição: ${response.status}`);
    }

    // 2. Converte a resposta para JSON
    const data = await response.json();

    // 3. Validação e Exibição da Saída
    if (data.status === 'success') {
      console.log(`🐺 Husky: ${data.message}`);
    } else {
      console.error(' A API retornou um status diferente de sucesso.');
    }

  } catch (error) {
    // 4. Tratamento de Erros
    console.error(' Ocorreu um erro ao tentar buscar a imagem:', error.message);
  }
}

// Execução da função
fetchHuskyImage();