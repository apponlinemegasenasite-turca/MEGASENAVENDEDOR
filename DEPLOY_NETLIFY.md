# Guia de Deploy - Mega-Sena Bolão na Netlify

## Pré-requisitos
- Conta no GitHub
- Conta na Netlify (https://netlify.com)

## Passos para Deploy

### 1. Preparar o Repositório Git
```bash
cd /home/ubuntu/mega_sena_bolao
git init
git add .
git commit -m "Initial commit: Mega-Sena Bolão PWA"
git branch -M main
git remote add origin https://github.com/seu-usuario/mega-sena-bolao.git
git push -u origin main
```

### 2. Conectar à Netlify
1. Acesse https://netlify.com e faça login
2. Clique em "New site from Git"
3. Selecione GitHub e autorize
4. Selecione o repositório `mega-sena-bolao`
5. Configure as opções de build:
   - **Build command**: `pnpm run build`
   - **Publish directory**: `dist/public`
6. Clique em "Deploy site"

### 3. Configurações Automáticas
O arquivo `netlify.toml` já está configurado com:
- Comando de build correto
- Redirecionamento de rotas (SPA)
- Publicação na pasta correta

## Estrutura de Arquivos para Deploy
```
mega_sena_bolao/
├── client/
│   ├── public/          # Arquivos estáticos
│   │   ├── manifest.json
│   │   ├── sw.js
│   │   ├── icon-*.png
│   │   └── images/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   └── vite.config.ts
├── package.json
├── netlify.toml         # Configuração Netlify
└── .gitignore
```

## Funcionalidades Implementadas
✅ Sistema multi-vendedor com código de identificação
✅ Grid de números 1-60 (5 colunas mobile-first)
✅ Reconhecimento automático de números
✅ Carrinho de apostas com multijogos
✅ Numeração automática (Jogo 1, Jogo 2, etc)
✅ Exportação em PDF com formato "Bingão Mega-Sena"
✅ Armazenamento local (localStorage)
✅ PWA completo (offline-ready)
✅ Layout otimizado para smartphone
✅ Controle administrativo

## Variáveis de Ambiente
Nenhuma variável de ambiente é necessária para este aplicativo.
Todos os dados são armazenados localmente no dispositivo do usuário.

## Troubleshooting

### Build falha
- Verifique se `pnpm` está instalado
- Execute `pnpm install` antes de fazer push

### Rotas não funcionam após deploy
- O arquivo `netlify.toml` já está configurado
- Se ainda houver problemas, verifique se o redirect está ativo

### PWA não instala
- Verifique se `manifest.json` está em `client/public/`
- Verifique se `sw.js` está em `client/public/`
- Teste em HTTPS (Netlify fornece automaticamente)

## Suporte
Para dúvidas sobre o aplicativo, entre em contato:
- WhatsApp Business: (11) 97819-3552
- App: SRBTurcA
