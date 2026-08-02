<h1 align='center'>Neofi</h1>

> Site fictício sobre ser o futuro da conexão, segurança e escalabilidade em tecnologia blockchain.

![site em funcionamento](/src/assets/images/website-working.png)

## Pré-requisitos
Para rodar este projeto é necessário ter:
  
  - Uma IDE de sua preferência.
  - <a href='https://git-scm.com/'>Git</a> 
  - <a href='https://nodejs.org/pt-br/download'>Node</a>
  - <a href='https://www.npmjs.com/'>Npm</a> 
  - <a href='https://angular.dev/tools/cli/setup-local'>Angular CLI</a> 

## Instalando o Git
Entre no site oficial do [Git](https://git-scm.com/install/) e siga os passos para o seu respectivo sistema operacional.

## Instalando o Node / Npm
> Este comando abaixo funciona tanto no **terminal do Linux** quanto no **git bash** no Windows.

```bash
# Baixar e instalar o nvm:
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash

# Carregar o nvm sem precisar reiniciar o terminal
\. "$HOME/.nvm/nvm.sh"

# Baixar e instalar o Node.js:
nvm install 24

# Verifique a versão do Node.js:
node -v # Deve exibir "v24.14.0".

# Verificar a versão do npm:
npm -v # Deve imprimir "11.9.0".
```

## Instalando Angular CLI
Com Npm instalado rode este comando no terminal:
```bash
# Instalando o angular globalmente(-g)
npm install -g @angular/cli
```

## Como rodar o projeto
1. Clone este repositório.
2. Abra o terminal dentro da pasta do projeto.
3. instale as dependências do projeto com o comando `` npm i ``.
4. Inicie o projeto com o comando `` ng serve -o `` para rodar localmente.

## Estrutura das pastas
```
.
├── .vscode/
│   ├── extensions.json
│   ├── launch.json
│   ├── mcp.json
│   ├── settings.json
│   └── tasks.json
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── blockchain-technology-section/
│   │   │   ├── faq-section/
│   │   │   ├── features-section/
│   │   │   ├── footer/
│   │   │   ├── header/
│   │   │   ├── hero-section/
│   │   │   ├── partner-section/
│   │   │   ├── revolutonary-section/
│   │   │   └── statistics-section/
│   │   ├── services/
│   │   ├── app.config.ts
│   │   ├── app.html
│   │   ├── app.routes.ts
│   │   ├── app.scss
│   │   └── app.spec.ts
│   ├── assets/
│   │   ├── icons/
│   │   │   ├── icon-arrow-right.svg
│   │   │   ├── icon-blockchain.svg
│   │   │   ├── icon-close.svg
│   │   │   ├── icon-connectivity.svg
│   │   │   ├── icon-decentralization.svg
│   │   │   ├── icon-email.svg
│   │   │   ├── icon-play.svg
│   │   │   ├── icon-plus-sign.svg
│   │   │   ├── icon-scalability.svg
│   │   │   ├── icon-security.svg
│   │   │   ├── icon-ubiquity.svg
│   │   │   ├── icon-user.svg
│   │   │   ├── logo-neofi.svg
│   │   │   ├── logo-partner-1.svg
│   │   │   ├── logo-partner-2.svg
│   │   │   ├── logo-partner-3.svg
│   │   │   ├── logo-partner-4.svg
│   │   │   └── logo-partner-5.svg
│   │   └── images/
│   │       ├── hero-image.png
│   │       ├── image-blockchain-technology.png
│   │       └── website-working.png
│   ├── environments/
│   │   ├── environment.development.ts
│   │   └── environment.ts
│   ├── styles/
│   │   ├── _mixins.scss
│   │   └── _styles.scss
│   ├── index.html
│   └── main.ts
├── .editorconfig
├── .gitignore
├── .prettierrc
├── angular.json
├── image.png
├── LICENSE
├── package-lock.json
├── package.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
└── tsconfig.spec.json
```

## Ferramentas utilizadas
![Angular logo](/src/assets/icons/angular-logo.svg)
![Vite logo](/src/assets/icons/vite-logo.svg)
![Vitest logo](/src/assets/icons/vitest-logo.svg)
![Html logo](/src/assets/icons/html-logo.svg)
![Sass logo](/src/assets/icons/sass-logo.svg)
![Typescript logo](/src/assets/icons/typescript-logo.svg)

## Licença
Este projeto é de uso acadêmico e não possui fins comerciais.