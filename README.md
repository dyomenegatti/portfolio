# Portfolio

Portfolio pessoal desenvolvido com **Nuxt 4**, com foco em apresentar meus projetos, experiências e habilidades como desenvolvedora.

---

## 🚀 Tecnologias

* **Nuxt 4**
* **Vue.js**
* **TypeScript**
* **Tailwind CSS**
* **Vercel**
* **Git / GitHub**

---

## 📁 Estrutura do projeto

A aplicação segue uma estrutura organizada por responsabilidade:

```text
app/
├── components/
│   ├── base/          # Componentes reutilizáveis
│   └── landing/       # Componentes específicos da landing page
│
├── data/              # Dados e conteúdos da aplicação
│
├── pages/             # Páginas da aplicação
│
├── assets/            # Estilos e arquivos processados pelo Nuxt
│
└── app.vue            # Componente raiz da aplicação
```

---

## ⚙️ Instalação

Clone o repositório:

```bash
git clone <repository-url>
```

Entre no diretório:

```bash
cd <project-name>
```

Instale as dependências:

```bash
npm install
```

---

## 💻 Desenvolvimento

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

A aplicação estará disponível em:

```text
http://localhost:3000
```

---

## 📦 Build

Para gerar a versão de produção:

```bash
npm run build
```

Para visualizar localmente a versão de produção:

```bash
npm run preview
```

---

## ☁️ Deploy

O projeto utiliza **Vercel** para hospedagem e deploy contínuo.

A branch de produção é conectada ao projeto na Vercel. A cada alteração enviada ao GitHub, um novo deployment é iniciado automaticamente.

```text
Código
  ↓
Git
  ↓
GitHub
  ↓
Vercel
  ↓
Build
  ↓
Deploy
```

Para publicar uma alteração:

```bash
git add .
git commit -m "feat: update portfolio"
git push origin main
```

A Vercel realiza o build e disponibiliza automaticamente a nova versão.

---

## 🌐 Domínio

O projeto utiliza um domínio personalizado configurado na Vercel.

O domínio é independente da hospedagem do projeto, permitindo que o código continue sendo gerenciado pelo GitHub e hospedado pela Vercel.

---

## 📜 Licença

Este projeto é de uso pessoal e foi desenvolvido como parte do meu portfólio profissional.
