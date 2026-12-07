// Seção 1: declaração da função e validação dos parâmetros
function analyzeBudget(prices, items, budget) {

    if (prices.length !== items.length) {
        throw new Error("Os vetores 'prices' e 'items' devem ter o mesmo tamanho.");
    }

    // Seção 2: declaração das variáveis
    let affordableItems = [];
    let totalAffordableCost = 0;
    let unaffordableCount = 0;

    // Seção 3: estrutura de repetição e verificação dos itens
    for (let i = 0; i < items.length; i++) {
        if (prices[i] <= budget) {
            affordableItems.push(items[i]);
            totalAffordableCost += prices[i];
        } else {
            unaffordableCount++;
        }
    }

    // Seção 4: exibição dos resultados
    console.log(`Affordable items: ${affordableItems.join(", ")}`);
    console.log(`Total cost of affordable items: ${totalAffordableCost}`);
    console.log(`Items out of budget: ${unaffordableCount}`);

    // Seção 5: retorno dos resultados
    return {
        affordableItems: affordableItems,
        totalAffordableCost: totalAffordableCost,
        unaffordableCount: unaffordableCount
    };
}

// Seção 6: chamada da função
const resultado = analyzeBudget([10, 50, 30], ["Caneta", "Mochila", "Caderno"], 30);
