# Skincare & Autocuidado

Aplicativo para organizar a rotina de skincare, acompanhar a constância e registrar como a pele está. Funciona sem servidor: os dados ficam salvos no próprio aparelho.

## Funcionalidades

- **Início:** dica do dia, progresso diário, resumo das rotinas e próximos lembretes
- **Rotinas:** manhã, noite e personalizadas, com horários e marcação de cuidados
- **Calendário:** histórico mensal e sequência de dias com cuidados
- **Dicas:** biblioteca por categorias, com favoritos
- **Diário da pele:** condição, ressecamento, oleosidade, produtos e observações
- **Perfil:** nome, lembretes, preferências e exclusão dos dados

Os lembretes usam notificações locais e não funcionam na versão web.

## Tecnologias

- React Native e Expo (SDK 58)
- TypeScript
- Expo Router
- AsyncStorage
- expo-notifications
- date-fns

## Como executar

Requer Node.js 22.13 ou mais recente (linha 22) ou 24.3+.

```bash
git clone https://github.com/Suellempr/skincareApp.git
cd skincareApp
npm install
npx expo start
```

Abra com o Expo Go no celular. Pode ser necessário entrar com a mesma conta Expo no terminal (`npx expo login`) e no aplicativo.

## Testes

```bash
npm test            # testes das regras (datas, progresso, lembretes)
npm run typecheck   # checagem de tipos
```

## Estrutura

```text
src/
  app/          telas e navegação
  components/   componentes reutilizáveis
  context/      estado compartilhado do app
  data/         dicas e dados iniciais
  hooks/        ações de rotina e progresso
  services/     armazenamento e notificações
  types/        tipos dos dados
  utils/        regras e funções auxiliares
tests/          testes automatizados
```

## Aviso

O conteúdo é educativo. O app não faz diagnósticos nem substitui a orientação de um dermatologista.
