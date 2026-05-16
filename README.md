# S7VEN - site da loja

Site estático para loja de roupas e artigos militares, com catálogo separado por categorias, carrinho e atendimento pelo WhatsApp.

## Como abrir no computador

Abra o arquivo `index.html` no navegador.

## Como deixar produtos iguais em qualquer dispositivo

No GitHub Pages o site é estático. Ele mostra o site, mas não consegue gravar produtos sozinho. Para adicionar um produto no painel e aparecer automaticamente no celular, use um banco online como Firebase.

No arquivo `script.js`, o Firebase já está configurado assim:

```js
firebase: {
  apiKey: "AIzaSyDUNnGBoo7yzKdQV5-YkiLoIV8gb9geK5U",
  authDomain: "s7ven-1babc.firebaseapp.com",
  projectId: "s7ven-1babc",
},
```

Com Firebase configurado, todo produto salvo, editado ou excluído no painel passa a aparecer para todos os clientes, inclusive no celular.

Os produtos ficam salvos em documentos separados no Firestore para evitar o limite de tamanho quando houver várias fotos no catálogo.

Antes de funcionar, ative o Firestore neste projeto:

```text
https://console.developers.google.com/apis/api/firestore.googleapis.com/overview?project=s7ven-1babc
```

Depois, no Firebase, abra `Build > Firestore Database`, crie o banco e cole as regras do arquivo `firestore.rules` na aba `Rules`.

Se usar uma hospedagem com PHP em vez de GitHub Pages, o site também suporta:

- `products.json`: catálogo público que todos os aparelhos leem
- `api.php`: salva automaticamente os produtos do painel nesse catálogo público

## Trocar o WhatsApp

No arquivo `script.js`, altere:

```js
whatsappNumber: "5500000000000",
```

Use DDI + DDD + número, sem espaços. Exemplo:

```js
whatsappNumber: "5511999999999",
```

O segundo WhatsApp fica em:

```js
whatsappSecondaryNumber: "559286149741",
```

## Trocar o Instagram

No arquivo `script.js`, altere:

```js
instagramUrl: "https://www.instagram.com/",
```

Coloque o link real do Instagram da loja. Exemplo:

```js
instagramUrl: "https://www.instagram.com/s7ven",
```

## Editar produtos

O catálogo começa vazio. Os produtos aparecem somente quando você adiciona pelo painel escondido do site. No GitHub Pages, configure o Firebase para o painel salvar automaticamente para todos os aparelhos.

Para acessar o painel, abra o site e coloque isto no final do endereço:

```text
#s7ven-admin
```

Exemplo:

```text
index.html#s7ven-admin
```

No cadastro, cada produto deve ter nome, categoria, preço, tamanhos, cores e pode ter até 3 fotos. Use os campos `Foto 1`, `Foto 2` e `Foto 3`. Quando um produto tiver mais de uma foto, o cliente passa pelas imagens usando as setas de esquerda e direita no card.

Para mostrar preço de promoção ou preço no cartão, marque `Ativar promoção neste produto` no painel e preencha o `Preço de promoção à vista`. O preço no cartão é opcional. Se a opção ficar desmarcada, o cliente vê apenas o preço normal.

Para produtos como facas e armamentos, confira as regras legais da sua cidade/estado antes de anunciar ou vender.

Login inicial do painel:

```text
Usuário: admin
Senha: s7ven2026
```

Observação: se abrir pelo arquivo `index.html` direto no computador, os produtos ficam salvos somente nesse navegador. Para aparecer automaticamente em qualquer dispositivo pelo GitHub Pages, configure o Firebase no `script.js`.

## Arquivos principais

- `index.html`: estrutura do site
- `styles.css`: visual preto com detalhes militares
- `script.js`: produtos, painel de cadastro, carrinho e WhatsApp
- `firestore.rules`: regras para liberar o catálogo no Firebase
- `products.json`: lista pública de produtos
- `api.php`: salvamento do painel online
- `assets/s7ven-hero.png`: imagem principal do topo
