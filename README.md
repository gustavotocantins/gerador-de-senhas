# Barbershop Manager

Aplicativo Expo para gestão completa de barbearias, com cadastro de clientes, agendamentos inteligentes, controle financeiro, estoque, fidelização e assinaturas VIP.

## Funcionalidades principais

- **Cadastro de clientes** com foto, preferências e histórico de serviços.
- **Agendamento online** com escolha de barbeiro, serviço, data/horário disponível e confirmação automática.
- **Gestão interna** com painel de agenda, controle de disponibilidade e acompanhamento de estoque.
- **Controle financeiro** com registro de vendas, despesas, comissões e pagamentos (PIX/cartões).
- **Fidelização** via pontos, recompensas e assinaturas mensais.
- **Galeria e vitrine de serviços** para promover cortes, estilos e preços atualizados.
- **Localização com rota** para facilitar a chegada dos clientes.

## Como executar

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Inicie o aplicativo com o Expo:

   ```bash
   npm start
   ```

3. Abra o projeto no aplicativo Expo Go (Android/iOS) ou em um simulador/emulador.

## Estrutura do projeto

- `App.tsx`: ponto de entrada com as seções principais da aplicação.
- `src/context/AppDataContext.tsx`: contexto centralizado com estados e ações de clientes, agenda, finanças, estoque e fidelização.
- `src/screens/`: componentes de interface para cada módulo (clientes, agenda, serviços, galeria, etc.).
- `src/components/`: componentes compartilhados de UI.
- `src/types.ts`: tipagens utilizadas em todo o app.

## Scripts disponíveis

- `npm start`: inicia o servidor Metro do Expo.
- `npm run android`: abre o app em um emulador Android.
- `npm run ios`: abre o app em um simulador iOS.
- `npm run web`: roda o app no navegador.
- `npm run lint`: executa o ESLint com as regras do Expo/Universe.
