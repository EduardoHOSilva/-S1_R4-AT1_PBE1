const express = require('express');
const app = express();
const PORT = 8081;

app.get('/ano/:anoUm', (req, res) => {
    try{

        const  anoUm = Number (req.params);

        if (anoUm == undefined || isNaN(anoUm)) {
         return res.status(400).send("O parâmetro precisa ser um número!");
    }


  
  


  if(anoUm % 4 == 0){

    return res.send(`O ano ${anoUm} é bissexto`);

  } else{

    return res.send(`O ano ${anoUm} não é bissexto`);
  }

} catch (error) {
        
      console.error(`Erro ao dizer olá: ${error}`);
      res.status(500).send("Erro ao processar a requisição!");

    }
});


app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
