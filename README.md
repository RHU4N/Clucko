# 🐔 Clucko

Aplicativo mobile de delivery de frango, feito em **React Native + Expo** a partir de um protótipo no Figma.

🎨 **[Protótipo no Figma](https://www.figma.com/design/DKiAtQnoZOHJoUAke8pQ3o/CLUCKO---design?node-id=1-3&t=PqfDwPD3AGVpYFKE-1)**

> Projeto de estudo: não há back-end. Login, cadastro, pagamento e entrega são demonstrativos.

## Telas

| Tela | O que faz |
| --- | --- |
| Splash | Abertura com a marca |
| Entrada | Escolha entre entrar ou criar conta |
| Login e Cadastro | Formulários demonstrativos (qualquer dado avança) |
| Home | Busca, carrossel de ofertas, ofertas rápidas, filtros e cardápio |
| Detalhes do produto | Extras, sabor do refrigerante, picância, quantidade e total |
| Carrinho | Itens, quantidades, remoção, resumo e finalização |
| Acompanhamento | Contagem regressiva, status do pedido e mapa ilustrativo |

## Fluxo de compra

```
Home → Detalhes do produto → Carrinho → Acompanhamento
```

O carrinho é compartilhado entre as telas com a Context API. Os valores são calculados em centavos, para não acumular erros de arredondamento. Nada é salvo: ao fechar o app, o carrinho e o pedido somem.

## Duas versões

| Branch | Navegação | Nome no celular | ID Android |
| --- | --- | --- | --- |
| `main` | Pilha, sem barra inferior | Clucko | `com.rhuan.clucko` |
| `feat/bottom-tab` | Barra inferior personalizada | Clucko Tabs | `com.rhuan.clucko.tabs` |

Como os IDs são diferentes, as duas podem ficar instaladas no mesmo celular.

A barra inferior tem **Início**, **Favoritos**, **Carrinho** (botão central), **Pedidos** e **Perfil**. Favoritos e Perfil ainda mostram o aviso "Funcionalidade em desenvolvimento".

## Tecnologias

- [Expo](https://docs.expo.dev/) SDK 58 e React Native 0.88
- JavaScript
- [React Navigation](https://reactnavigation.org/)
- Context API
- Ícones Feather
- Fontes Fraunces, Inter e Azeret Mono

## Como rodar

Você precisa do [Node.js](https://nodejs.org/) (versão LTS) e do app **Expo Go** no celular, ou de um emulador Android.

```bash
git clone https://github.com/RHU4N/Clucko.git
cd Clucko
npm install
npx expo start
```

Depois, leia o QR code com o Expo Go ou aperte `a` para abrir no emulador.

Para ver a versão com a barra inferior:

```bash
git switch feat/bottom-tab
npm install
npx expo start
```

## Gerar o APK

Com uma conta Expo (o perfil `preview` do `eas.json` gera um APK instalável):

```bash
npx eas-cli login
npx eas-cli build --platform android --profile preview
```

Ou localmente, com Android SDK e JDK instalados:

```bash
npx expo prebuild --platform android
cd android
./gradlew assembleRelease
```

O APK sai em `android/app/build/outputs/apk/release/`. Essa compilação local usa a chave de depuração: serve para testar, não para publicar em loja.

> **Windows:** se a compilação falhar com `Filename longer than 260 characters`, use o CMake 3.31 ou mais novo do Android SDK (aponte `cmake.dir` em `android/local.properties`) e ative os caminhos longos do Windows.

## Estrutura

```
src/
├── assets/      imagens e fontes
├── components/  componentes reutilizáveis
├── context/     carrinho (CartContext)
├── data/        produtos, acompanhamentos, preços e status
├── routes/      navegação
├── screens/     telas
└── themes/      cores e tipografia
```

Cada componente e tela fica na própria pasta, com o código em `index.js` e os estilos em um arquivo separado.

## Autor

Feito por [RHU4N](https://github.com/RHU4N).
