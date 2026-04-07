# Notificação Aerolinea

Frontend Angular para sistema de notificação de voos de aerolinea. Esta aplicação permite gerenciar voos, assentos e notificações relacionadas aos passageiros.

## 🚀 Tecnologias Utilizadas

- **Angular 18.2.0** - Framework principal
- **TypeScript** - Linguagem de programação
- **SCSS** - Pré-processador CSS
- **RxJS** - Programação reativa
- **Angular SSR** - Server-Side Rendering

## 📋 Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Backend da aplicação rodando (ver seção Backend)

## 🔧 Instalação

1. Clone o repositório:

```bash
git clone <url-do-repositorio>
cd notificao-aerolinea
```

2. Instale as dependências:

```bash
npm install
```

3. Configure as variáveis de ambiente (opcional):
   - Copie o arquivo `.env` e ajuste conforme necessário
   - As configurações padrão já estão definidas nos arquivos de ambiente

## ⚙️ Configuração do Ambiente

### Desenvolvimento

- **API Base URL**: `http://localhost:3333/api`
- **Porta do Frontend**: `4200`

### Produção

- **API Base URL**: `https://backend-aeroline.onrender.com/api`
- **Build otimizado** com SSR

## 🏃‍♂️ Executando a Aplicação

### Desenvolvimento

```bash
npm start
# ou
ng serve
```

Acesse: `http://localhost:4200`

### Produção (Build)

```bash
npm run build
```

### SSR (Server-Side Rendering)

```bash
npm run build:ssr
npm run serve:ssr
```

## 🔐 Autenticação

O sistema utiliza autenticação básica. Credenciais de exemplo:

- **Username**: `admin`
- **Password**: `password123`

## 📡 Endpoints da API

### Autenticação

- `POST /api/login` - Login do usuário

### Testes

- `GET /api/test/hello` - Teste simples
- `GET /api/test/health` - Health check
- `GET /api/test/info` - Informações da aplicação

### Voos

- `POST /api/flights` - Criar voo
- `GET /api/flights` - Listar todos os voos
- `GET /api/flights/{id}` - Obter voo por ID
- `PUT /api/flights/{id}` - Atualizar voo
- `DELETE /api/flights/{id}` - Deletar voo

## 🏗️ Estrutura do Projeto

```
src/
├── app/
│   ├── components/          # Componentes reutilizáveis
│   │   └── modal-chairs/    # Modal para seleção de assentos
│   ├── guards/              # Guards de rota
│   ├── interfaces/          # Interfaces TypeScript
│   ├── pages/               # Páginas da aplicação
│   │   ├── home/            # Página principal (gerenciamento de voos)
│   │   ├── login/           # Página de login
│   │   └── not-found/       # Página 404
│   ├── services/            # Serviços para API
│   │   ├── login.service.ts # Serviço de autenticação
│   │   ├── test.service.ts  # Serviço de testes
│   │   └── flights.service.ts # Serviço de voos
│   └── guards/              # Guards de autenticação
├── environments/            # Configurações de ambiente
│   ├── environment.ts       # Desenvolvimento
│   └── environment.prod.ts  # Produção
└── styles.scss              # Estilos globais
```

## 🧪 Testes

### Unitários

```bash
npm test
# ou
ng test
```

### E2E (End-to-End)

```bash
npm run e2e
# ou
ng e2e
```

## 📦 Scripts Disponíveis

- `npm start` - Inicia servidor de desenvolvimento
- `npm run build` - Build para produção
- `npm run build:ssr` - Build com SSR
- `npm run serve:ssr` - Serve aplicação com SSR
- `npm test` - Executa testes unitários
- `npm run format` - Formata código com Prettier
- `npm run format:check` - Verifica formatação do código

## 🔄 Desenvolvimento

### Gerando Componentes

```bash
ng generate component components/nome-do-componente
```

### Gerando Serviços

```bash
ng generate service services/nome-do-servico
```

### Gerando Guards

```bash
ng generate guard guards/nome-do-guard
```

## 🚀 Deploy

### Build de Produção

```bash
ng build --configuration=production
```

Os arquivos serão gerados em `dist/notificao-aerolinea/browser/`

### Com SSR

```bash
ng run notificao-aerolinea:server
```

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Para dúvidas ou problemas, abra uma issue no repositório ou entre em contato com a equipe de desenvolvimento.

---

**Nota**: Este projeto faz parte de um sistema maior de notificação de aerolinea. Certifique-se de que o backend esteja rodando antes de iniciar o frontend.
