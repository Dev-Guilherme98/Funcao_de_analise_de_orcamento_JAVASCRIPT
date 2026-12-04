# Função de análise de orçamento em JAVASCRIPT
Comecei declarando uma função chamada analyzeBudget(prices, items, budget), que recebe três parâmetros: a lista de preços, a lista de itens e o orçamento disponível. Dentro das chaves da função, organizei o código em 5 seções, e ao final fiz a chamada da função:

Seção 1: declaração da função e validação dos parâmetros: utilizei a palavra-chave function para criar a função analyzeBudget, que recebe três parâmetros: prices, um vetor (array) com os preços dos itens; items, um vetor com os nomes dos itens; e budget, o valor máximo que a pessoa pode gastar em cada item. Os dois vetores são paralelos, ou seja, o preço na posição 0 de prices corresponde ao item na posição 0 de items. Em seguida, utilizei a estrutura if para comparar o tamanho dos dois vetores com a propriedade length e o operador !== (diferente). Se os tamanhos forem diferentes, o comando throw new Error() interrompe a função e exibe uma mensagem de erro, evitando resultados incorretos.

Seção 2: declaração das variáveis: utilizei a palavra-chave let para declarar três variáveis que armazenam os resultados da análise:

affordableItems: um vetor vazio ([]), que guardará os nomes dos itens que cabem no orçamento;
totalAffordableCost: inicia em 0 e acumulará a soma dos preços dos itens que cabem no orçamento;
unaffordableCount: inicia em 0 e contará quantos itens estão acima do orçamento.

Seção 3: estrutura de repetição e verificação dos itens: utilizei o laço for com a variável de controle i, que começa em 0 e se repete enquanto i for menor que items.length (a quantidade de itens), aumentando de 1 em 1 (i++). A cada repetição, a estrutura if/else verifica o preço do item atual:

Se o preço (prices[i]) for menor ou igual ao orçamento (budget), o item cabe no orçamento. Nesse caso, o método push() adiciona o nome do item (items[i]) ao vetor affordableItems, e o operador += soma o preço desse item ao totalAffordableCost;
Caso contrário (else), o item está acima do orçamento, e o operador ++ aumenta em 1 o contador unaffordableCount.

Seção 4: exibição dos resultados: utilizei o comando console.log() com template strings (textos entre crases), que permitem inserir o valor das variáveis dentro do texto usando ${}. São exibidos três resultados: a lista de itens que cabem no orçamento, o custo total desses itens e a quantidade de itens fora do orçamento. O método join(", ") une os elementos do vetor em um único texto separado por vírgula e espaço, deixando a exibição mais legível.

Seção 5: retorno dos resultados: utilizei o comando return para devolver um objeto contendo os três resultados (affordableItems, totalAffordableCost e unaffordableCount). Assim, os valores podem ser reaproveitados em outras partes do programa, por exemplo com resultado.totalAffordableCost.

Seção 6: chamada da função: fora das chaves da função, utilizei a linha const resultado = analyzeBudget([10, 50, 30], ["Caneta", "Mochila", "Caderno"], 30); para executar a função com valores de exemplo e armazenar o objeto retornado na constante resultado. Sem essa chamada, a função seria apenas declarada e nada seria exibido.
