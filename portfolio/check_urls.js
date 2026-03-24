import https from 'https';

const usernameGH = "MauricioSts";
const projects = [
  { title: 'Jokenpo', github: `https://github.com/${usernameGH}/APP_jokenpo` },
  { title: 'YouTube Clone', github: `https://github.com/${usernameGH}/APP_youtube` },
  { title: 'Álcool ou Gasolina', github: `https://github.com/${usernameGH}/APP_alcool-ou-gasolina` },
  { title: 'Lista de Tarefas', github: `https://github.com/${usernameGH}/APP-lista_de_tarefas` },
  { title: 'Preço Bitcoin', github: `https://github.com/${usernameGH}/APP-preco_bitcoin` },
  { title: 'ATM Consultoria', github: `https://github.com/${usernameGH}/APP_ATM-consultoria` },
  { title: 'Clima', github: `https://github.com/${usernameGH}/APP_clima` },
  { title: 'Aprendendo Inglês', github: `https://github.com/${usernameGH}/APP_aprendendo_ingles` },
  { title: 'Notas Diárias', github: `https://github.com/${usernameGH}/APP_notas_diarias` },
  { title: 'Notícias', github: `https://github.com/${usernameGH}/APP_noticias` },
  { title: 'Frase do Dia', github: `https://github.com/${usernameGH}/APP_frase-do-dia` },
  { title: 'Cara ou Coroa', github: `https://github.com/${usernameGH}/APP_cara-coroa` },
  { title: 'Cara ou C: Remastered', github: `https://github.com/${usernameGH}/APP_cara-ou-coroa-remasterizado` },
  { title: 'Utilizando Sons', github: `https://github.com/${usernameGH}/APP_utilizando_Sons` },
  { title: 'Banco de Dados', github: `https://github.com/${usernameGH}/APP_banco-de-dados` },
  { title: 'Consumo de Serviços', github: `https://github.com/${usernameGH}/APP-consumo_de_servicos` },
  { title: 'Requisições', github: `https://github.com/${usernameGH}/APP_requisicoes` },
  { title: 'Executando Vídeos', github: `https://github.com/${usernameGH}/APP_executando_videos` },
  { title: 'Dissmissible', github: `https://github.com/${usernameGH}/APP_dissmissible` },
  { title: 'Tab Abas', github: `https://github.com/${usernameGH}/APP_tabs_abas` },
  { title: 'Entrada de Dados', github: `https://github.com/${usernameGH}/APP_entrada-de-dados` },
  { title: 'Navegação: Páginas', github: `https://github.com/${usernameGH}/APP_navegacao_entre_paginas` },
  { title: 'Games List', github: `https://github.com/${usernameGH}/APP_Games` },
  { title: 'Manipulação de Dados', github: `https://github.com/${usernameGH}/APP_manipulacao_de_dados` },
  { title: 'ListView', github: `https://github.com/${usernameGH}/APP_listview` },
  { title: 'App Firebase', github: `https://github.com/MauricioSts/APP-firebase` },
  { title: 'App Zapzap', github: `https://github.com/MauricioSts/App-zapzap` },
  { title: 'Clean Dart', github: `https://github.com/MauricioSts/CleanDart` },
  { title: 'Flutter Animations', github: `https://github.com/MauricioSts/flutter-animations` },
  { title: 'MyPacks App', github: `https://github.com/MauricioSts/mypacks_app` }
];

async function checkURL(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      resolve(res.statusCode);
    }).on('error', (e) => {
      resolve(0);
    });
  });
}

async function main() {
  for (const p of projects) {
    const status = await checkURL(p.github);
    console.log(`${status} - ${p.title} - ${p.github}`);
  }
}
main();
