# mbl-db-test

Projeto de testes automatizados para validar integrações de negociação em bancos SQL Server.

## Tecnologias

- Node.js 18 ou superior
- TypeScript
- Jest
- ts-jest
- SQL Server via `mssql`/`tedious`
- dotenv para configuração por ambiente

## Pré-requisitos

Antes de executar os testes, garanta que você tenha:

- Node.js instalado na versão 18 ou superior
- Acesso aos bancos SQL Server usados pelo fluxo
- Usuários e senhas com permissão para consultar e executar os scripts necessários
- Variáveis de ambiente configuradas no arquivo `.env`

## Instalação

Instale as dependências do projeto:

```bash
npm install
```

## Configuração de ambiente

Crie um arquivo `.env` na raiz do projeto com as credenciais dos bancos.

Exemplo:

```env
DB_SERVER=servidor-portal
DB_PORT=1433
DB_USER=usuario_portal
DB_PASSWORD=senha_portal
DB_NAME=nome_banco_portal
DB_NAME_STAGE=nome_banco_stage

DB_SERVER_TOIS=servidor-tois
DB_USER_TOIS=usuario_tois
DB_PASSWORD_TOIS=senha_tois
DB_NAME_TOIS=nome_banco_tois

DB_CONNECTION_TIMEOUT=30000
DB_REQUEST_TIMEOUT=60000
```

O arquivo `.env` não deve ser versionado, pois contém dados sensíveis.

## Comandos

Executar todos os testes:

```bash
npm test
```

Executar os testes em modo observação:

```bash
npm run test:watch
```

Validar tipos TypeScript:

```bash
npm run typecheck
```

## Estrutura do projeto

```text
src/
  config/              Configuração dos bancos via variáveis de ambiente
  database/            Conexão, execução de queries e carregamento de scripts SQL
  database/scripts/    Scripts SQL usados pelos testes
  repositories/        Funções que orquestram consultas e comandos no banco
  reports/             Geração de relatório JSON local
  services/            Queries e comandos SQL usados pelos repositórios
  utils/               Utilitários compartilhados
tests/
  helpers/             Asserções reutilizáveis dos testes
  negociacao.spec.ts   Cenário principal de validação de negociação
```

## Relatórios

Ao final da suíte, o projeto gera um relatório JSON no diretório `reports/`, como:

```text
reports/negociacao-report.json
```

Esse diretório é gerado localmente e deve permanecer fora do versionamento.

## Observações para execução

- Revise os IDs e massas usados em `tests/negociacao.spec.ts` antes de executar em outro ambiente.
- Os testes acessam os bancos `portal`, `tois` e `stage`.
- Alguns blocos de preparação de massa estão comentados no teste principal. Ative apenas o que for necessário para o cenário que será validado.
- Tenha cuidado ao executar scripts que alteram dados, como desativação ou inserção de negociações.

## Versionamento

Use o arquivo `.gitignore` do projeto para manter fora do repositório:

- Dependências locais (`node_modules/`)
- Arquivos de ambiente (`.env`)
- Relatórios de teste (`reports/`)
- Saídas de build, cache e logs
