# Mega-Sena Bolão - Aplicativo PWA

## 📱 Descrição

Aplicativo PWA (Progressive Web App) para gerenciar o registro de apostas de bolão da Mega-Sena de forma eficiente. O aplicativo oferece um sistema completo de abas com funcionalidades de registro, visualização, repetição e controle administrativo.

## ✨ Funcionalidades Principais

### Aba: Aposta
- **Registro de Jogos**: Tela principal para criação de apostas
- **Seleção de Números**: Grid interativo de 1 a 60
- **Reconhecimento de Números**: Cole ou digite números separados por vírgula ou espaço
- **Geração Aleatória**: Botão para gerar jogos aleatórios
- **Multijogos**: Adicione múltiplos jogos antes de salvar
- **Campo Nome**: Identificação do apostador

### Aba: Apostas Registradas
- **Visualização**: Tabela com todas as apostas salvas
- **Numeração Automática**: Números de sequência automáticos
- **Exportação**: Botão para exportar para Excel (CSV)
- **Limpeza**: Botão para limpar todas as apostas

### Aba: Repetir
- **Repetição de Apostas**: Carregue apostas anteriores para criar novos bolões
- **Rápido Acesso**: Clique para repetir qualquer aposta salva

### Aba: REG+
- Reservada para futuras funcionalidades

### Aba: ADM
- **Controle de Acesso**: Bloqueie/Desbloqueie o registro de novas apostas
- **Proteção por Senha**: Senha padrão: `1234`
- **Mensagem de Bloqueio**: "Bolão em andamento, aguarde termos um ganhador"

## 🎨 Design

- **Filosofia**: Minimalismo Moderno
- **Paleta de Cores**: Azul Profundo (#1E3A8A) + Branco + Cinza Neutro
- **Tipografia**: Poppins (títulos), Inter (corpo), IBM Plex Mono (números)
- **Transições**: Suaves e não distrativas (200-300ms)

## 🚀 Deployment

### Opção 1: Manus (Recomendado)
O aplicativo está pronto para deploy na plataforma Manus:
1. Clique no botão "Publish" na interface de gerenciamento
2. Escolha um domínio personalizado ou use o domínio automático
3. O aplicativo será publicado instantaneamente

### Opção 2: Hospedagem Estática (Vercel, Netlify, etc.)
```bash
# Build do projeto
npm run build

# Os arquivos estão em dist/public/
# Faça upload desses arquivos para sua hospedagem
```

### Opção 3: Servidor Node.js
```bash
# Build do projeto
npm run build

# Inicie o servidor
npm start

# O servidor estará disponível em http://localhost:3000
```

## 💾 Armazenamento Local

Todos os dados são armazenados no localStorage do navegador:
- **mega_sena_apostas**: Array de apostas salvas
- **mega_sena_admin**: Estado do controle administrativo

Os dados persistem entre sessões e funcionam offline.

## 📲 PWA Features

O aplicativo é um PWA completo com:
- **Offline-First**: Funciona sem conexão de internet
- **Installable**: Pode ser instalado como app no celular/desktop
- **Service Worker**: Cache automático de assets
- **Manifest**: Configuração de ícones e metadados

### Instalação em Dispositivos

**Android/Chrome:**
1. Abra o aplicativo no Chrome
2. Clique no menu (⋮)
3. Selecione "Instalar aplicativo"

**iOS/Safari:**
1. Abra o aplicativo no Safari
2. Clique no botão Compartilhar
3. Selecione "Adicionar à Tela Inicial"

## 🔐 Segurança

- **Dados Locais**: Todos os dados ficam no dispositivo do usuário
- **Sem Servidor**: Não há transmissão de dados para servidores
- **Senha Admin**: Proteja o acesso administrativo com a senha padrão (1234)

## 📋 Requisitos

- Navegador moderno com suporte a ES6+
- JavaScript habilitado
- LocalStorage habilitado

## 🛠️ Desenvolvimento

### Instalação de Dependências
```bash
pnpm install
```

### Desenvolvimento Local
```bash
npm run dev
```
Acesse http://localhost:5173

### Build para Produção
```bash
npm run build
```

### Preview da Build
```bash
npm run preview
```

## 📝 Notas Importantes

1. **Senha Admin Padrão**: `1234` - Altere em produção se necessário
2. **Contato WhatsApp**: Atualize o link do WhatsApp no header (linha 233 em Home.tsx)
3. **Dados em LocalStorage**: Limpe o cache do navegador para resetar dados
4. **Exportação CSV**: O arquivo é exportado com numeração correta

## 🐛 Troubleshooting

**Dados não aparecem após recarregar?**
- Verifique se o localStorage está habilitado no navegador
- Verifique se você está no mesmo domínio/origem

**Números não aparecem selecionados?**
- Recarregue a página (F5)
- Limpe o cache do navegador

**PWA não instala?**
- Certifique-se de que está em HTTPS (em produção)
- Verifique se o manifest.json está acessível

## 📞 Suporte

O botão "Suporte WhatsApp 📞" no header fornece um link direto para contato.

## 📄 Licença

MIT

---

**Desenvolvido com ❤️ usando React 19 + Tailwind CSS 4 + shadcn/ui**
