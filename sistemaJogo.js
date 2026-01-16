import entradaDados from "readline-sync";

let pontos = entradaDados.questionInt("Quantos pontos voce possui: ");

console.log("----MENU DE ACOES----");
console.log("1 - Vitoria");
console.log("2 - Derrota");
console.log("3 - Penalidade");
console.log("4 - Bônus surpresa");

let acao = entradaDados.questionInt("Escolha uma acao para o jogo: ");

switch (acao) {
  case 1: //Vitoria
    pontos += 2;

    if (pontos >= 10) {
      console.log("Jogador em nível avançado.");
    } else {
      console.log("Jogador em nível iniciante.");
    }
    break;

  case 2: //Derrota
    pontos--;

    if (pontos < 0) {
      pontos = 0;
    }

    console.log("Pontos atualizados após derrota: " + pontos);
    break;

  case 3: //Penalidade
    pontos -= 2;

    if (pontos <= 0) {
      pontos = 0;
      console.log("Jogador sem pontos");
    } else {
      console.log("Jogador penalizado");
    }
    break;

  case 4: //Bônus
    pontos++;

    if (pontos % 2 === 0) {
      console.log("Bônus par!");
    } else {
      console.log("Bônus ímpar!");
    }
    break;

  default:
    console.log("Ação inválida.");
    break;
}

console.log("Pontuação final: " + pontos);
