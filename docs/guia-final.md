# Guia do projeto completo

## Executar
```bash
npm install
npx expo start
```
Terminal (`npx expo login`) e Expo Go na mesma conta. Se a porta estiver ocupada, pare o servidor antigo com Ctrl+C.

## Verificar
```bash
npm test
npm run typecheck
npx expo-doctor
```

## Como o código se organiza
| Pasta | Função |
|---|---|
| `src/app` | Telas e navegação. `(tabs)` são as abas; `dica/[id]` é o detalhe de uma dica. |
| `src/components` | Peças visuais reutilizáveis. |
| `src/context` | `AppDataContext`: carrega os dados, salva cada alteração e reagenda lembretes. |
| `src/hooks` | `useRoutine` (ações) e `useDailyProgress` (contagem do dia). |
| `src/services` | Únicos pontos que falam com AsyncStorage e com as notificações. |
| `src/utils` | Regras puras (datas, progresso, lembretes), cobertas por testes. |
| `src/data` | Dicas, ingredientes e dados do primeiro uso. |
| `src/types` | Formato dos dados. |

## Decisões para estudar
- **Um só estado compartilhado:** as abas ficam montadas; assim todas mostram o mesmo dado.
- **Arquivar em vez de apagar:** o calendário não perde o histórico.
- **Lembretes:** a cada mudança, cancela todos e agenda de novo. Limite de 12 ativos.
- **Armazenamento:** dado corrompido é copiado para uma chave `:corrupt` e o app usa o padrão.
- **Datas:** sempre no fuso do aparelho.

## Teste manual no celular
1. Marque um cuidado, feche o app por completo e abra de novo: deve continuar marcado.
2. Em Perfil, ative um lembrete para daqui a 2 minutos, aceite a permissão e saia do app.
3. Desative o lembrete e confira que não avisa mais.
4. Abra o diário e digite nas observações: o teclado não deve cobrir o campo.
5. Favorite uma dica e filtre por Favoritas.
6. Em Perfil, use "Apagar todos os dados".
