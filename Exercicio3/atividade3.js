const express = require('express');
const app = express();
const PORT = 8081;

app.get('/operacao/:tipo', (req, res) => {
  const { tipo } = req.params;
  const { numUm, numDois } = req.query;

  
  if (numUm == undefined || isNaN(numUm) || numDois == undefined || isNaN(numDois)) {
    return res.status(400).send("Os parâmetros 'numUm' e 'numDois' são obrigatórios!");
  }



  
  let resultado = Number;

  switch (tipo) {
    case 'soma':
      resultado = parseFloat(numUm) + parseFloat(numDois);
      break;

    case 'subtracao':
      resultado = parseFloat(numUm) - parseFloat(numDois);
      break;

    case 'multiplicacao':
      resultado = parseFloat(numUm) * parseFloat(numDois);
      break;

    case 'divisao':
      if (numDois === 0) {
        return res.status(400).send("Divisão por zero não é permitida!");
      }
      resultado = parseFloat(numUm) / parseFloat(numDois);
      break;

    default:
      return res.status(400).send("Operação inválida! Use: soma, subtracao, multiplicacao ou divisao.");
  }

  res.send(`Resultado da ${tipo}: ${resultado}`);
});



app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
