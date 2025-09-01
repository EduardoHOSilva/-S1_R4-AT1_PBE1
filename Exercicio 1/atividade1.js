const express = require('express');
const app = express();
const PORT = 8081;

app.get('/soma/:numUm/:numDois', (req, res) => {
  const { numUm, numDois } = req.params;

  if (numUm == undefined || isNaN(numUm) || numDois == undefined || isNaN(numDois)) {
    return res.status(400).send("Os números são OBRIGATÓRIOS!!!");
  }

  const soma = Number(numUm) + Number(numDois);
  res.send(`Resultado da soma: ${soma}`);
});



app.get('/sub/:numUm/:numDois', (req, res) => {
  const { numUm, numDois } = req.params;

  if (numUm == undefined || isNaN(numUm) || numDois == undefined || isNaN(numDois)) {
    return res.status(400).send("Os números são OBRIGATÓRIOS!!!");
  }

  const sub = Number(numUm) - Number(numDois);
  res.send(`Resultado da subtração: ${sub}`);
});


app.get('/multi/:numUm/:numDois', (req, res) => {
  const { numUm, numDois } = req.params;

  if (numUm == undefined || isNaN(numUm) || numDois == undefined || isNaN(numDois)) {
    return res.status(400).send("Os números são OBRIGATÓRIOS!!!");
  }

  const multi = Number(numUm) * Number(numDois);
  res.send(`Resultado da multiplicação: ${multi}`);
});


app.get('/divi/:numUm/:numDois', (req, res) => {
  const { numUm, numDois } = req.params;

  if (numUm == undefined || isNaN(numUm) || numDois == undefined || isNaN(numDois)) {
    return res.status(400).send("Os números são OBRIGATÓRIOS!!!");
  }

  if (Number(numDois) === 0) {
    return res.status(400).send("Divisão por zero não é permitida!!!");
  }

  const divi = Number(numUm) / Number(numDois);
  res.send(`Resultado da divisão: ${divi}`);
});




app.get('/Calculadora/:numUm/:numDois', (req, res)=>{
    try {
        const {numUm, numDois} = req.params;

         if (numUm == undefined || numDois == undefined) {
            return res.status(400).send("Os parâmetros são OBRIGATÓRIOS!!!")
          }
        
        res.status(200).send(`A soma deu: ${resultado}`);

    } catch (error) {
        
      console.error(`Erro ao dizer olá: ${error}`);
      res.status(500).send("Erro ao processar a requisição!");

    }


});


app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});


