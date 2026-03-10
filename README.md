# PERFURE Piercing Corporal — Formulário em etapas

Formulário de agendamento em etapas, pensado primeiro para celular. Feito com Next.js, React Hook Form, Zod, Tailwind CSS e Framer Motion.

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Integração com Google Sheets

Os envios do formulário vão para `/api/submit`, que encaminha os dados para uma Web App do Google Apps Script.

### 1. Criar o script

1. Crie uma nova [Planilha Google](https://sheets.google.com).
2. **Extensões → Apps Script**. Substitua o código padrão pelo conteúdo de `scripts/Code.js` (ou use o script que está nessa pasta).
3. Execute o script uma vez (no menu de funções, escolha **testarDoPost** e clique em Executar) e autorize o app.
4. **Implantar → Nova implantação → Aplicativo da Web**:
   - **Executar como:** Eu  
   - **Quem tem acesso:** Qualquer pessoa  
5. Copie a **URL do aplicativo da Web**.

### 2. Configurar o projeto

Crie `.env.local` na raiz do projeto:

```env
GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/SEU_SCRIPT_ID/exec
```

Reinicie o servidor de desenvolvimento. Os envios serão adicionados em uma aba chamada **Envios** (criada automaticamente com os cabeçalhos em português, se não existir).

## Variáveis de ambiente

| Variável | Descrição |
|----------|-----------|
| `GOOGLE_SCRIPT_URL` | URL da Web App do Google Apps Script (usada por `/api/submit`). |

## Stack

- **Next.js 16** (App Router)
- **React Hook Form** + **Zod** (validação)
- **Tailwind CSS**
- **Framer Motion** (transições, botões, tela de sucesso)
- **Lucide React** (ícones)

## Build

```bash
npm run build
npm start
```
