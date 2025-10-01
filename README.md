# 🦉 OWL VOTE - Sistema de Automação Web Educacional

## ⚠️ AVISO LEGAL E ÉTICO

**Este projeto é destinado EXCLUSIVAMENTE para fins educacionais e de pesquisa.**

O objetivo deste código é:

- Estudar técnicas de automação web usando Node.js e Puppeteer
- Compreender mecanismos de defesa anti-bot (Cloudflare, CAPTCHA, etc.)
- Aprender sobre interceptação e análise de requisições HTTP
- Explorar os limites da automação web de forma ética

**NÃO utilize este código para:**

- Violar termos de serviço de qualquer website
- Realizar ações maliciosas ou fraudulentas
- Contornar sistemas de segurança de forma não autorizada
- Qualquer atividade ilegal ou antiética

O script foi intencionalmente projetado para **PAUSAR e aguardar intervenção humana** na resolução do CAPTCHA, demonstrando que a automação completa não é o objetivo.

---

## 📋 Sobre o Projeto

Este projeto demonstra como criar um script de automação web sofisticado que:

1. **Emula um navegador real** usando Puppeteer com plugin Stealth
2. **Usa perfil persistente** para manter cookies e histórico entre sessões
3. **Mascara propriedades de detecção** (webdriver, plugins, permissions)
4. **Simula comportamento humano** com delays aleatórios, movimento de mouse e scrolls
5. **Intercepta requisições de rede** para análise de headers e payloads
6. **Aguarda intervenção humana** para resolução de CAPTCHA
7. **Analisa respostas da API** para fins educacionais

### 🛡️ **NOVO: Técnicas Avançadas de Bypass do Cloudflare**

O script agora implementa técnicas avançadas para reduzir drasticamente a frequência de desafios CAPTCHA:

- ✅ **Navegação em duas etapas** (homepage → página de voto)
- ✅ **Perfil de navegador persistente** (mantém cookies entre execuções)
- ✅ **Mascaramento avançado** (webdriver, hardwareConcurrency, deviceMemory, etc.)
- ✅ **Headers HTTP realistas** (Sec-Fetch-\*, Accept, etc.)
- ✅ **Simulação intensa de comportamento humano** (8+ movimentos, 3+ scrolls, timing variável)
- ✅ **Propriedades específicas do Turnstile** (connection, vendor, top/frameElement)
- ✅ **User-Agent atualizado** (Chrome 131)

**Estratégia:** O script agora **visita a homepage PRIMEIRO**, interage naturalmente (mouse, scroll, aguarda 5-8s), e **SÓ DEPOIS** vai para a página de voto. Isso simula um usuário real explorando o site! 🎯

**Resultado:** Na primeira execução pode aparecer CAPTCHA (normal), mas nas próximas execuções o Cloudflare geralmente reconhece o navegador e permite a entrada direta!

📖 **Guias Completos:**

- **[CHROME-REAL-SETUP.md](CHROME-REAL-SETUP.md)** ⭐ **NOVO!** - Use seu Chrome real (80% menos CAPTCHA!)
- **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** 🔧 **NOVO!** - Solução de problemas do Chrome debug
- **[CLOUDFLARE-BYPASS.md](CLOUDFLARE-BYPASS.md)** - Técnicas implementadas
- **[CAPTCHA-TIPS.md](CAPTCHA-TIPS.md)** - Como resolver o CAPTCHA corretamente
- **[QUICK-START.md](QUICK-START.md)** - Início rápido

### 🎯 Tecnologias Utilizadas

- **Node.js** (v18+)
- **Puppeteer** - Automação de navegadores Chromium
- **Puppeteer Extra** - Framework extensível para Puppeteer
- **Stealth Plugin** - Mascara propriedades de detecção de automação
- **dotenv** - Gerenciamento de variáveis de ambiente

---

## 🚀 Instalação

### Pré-requisitos

Certifique-se de ter o Node.js instalado (versão 18 ou superior):

```bash
node --version
```

### Passo 1: Clonar/Baixar o Projeto

```bash
cd owl-vote
```

### Passo 2: Instalar Dependências

```bash
npm install
```

Este comando instalará todas as dependências necessárias, incluindo o Chromium embarcado do Puppeteer (~170MB).

### Passo 3: Configurar Variáveis de Ambiente

Copie o arquivo de exemplo e ajuste conforme necessário:

```bash
# Windows (PowerShell)
Copy-Item .env.example .env

# Linux/Mac
cp .env.example .env
```

Edite o arquivo `.env` e ajuste a URL alvo se necessário:

```env
TARGET_URL=https://topragnarok.online/server/42
```

---

## 🎮 Como Usar

### Executar o Script

```bash
npm start
```

### Fluxo de Execução

#### 🆕 Primeira Execução (Setup)

1. **Inicialização**: O script criará o diretório `browser-data/` e abrirá o navegador
2. **Navegação**: Navegará automaticamente para a URL configurada
3. **⚠️ PROVÁVEL CAPTCHA**: O Cloudflare pode exigir verificação (isso é NORMAL!)
   - **AÇÃO NECESSÁRIA**: Resolva o CAPTCHA manualmente
4. **Simulação Humana**: Movimentos de mouse e scrolls automáticos
5. **Aguarde**: O script pausará por 60 segundos para você verificar tudo
6. **Clique Automático**: Localizará e clicará no botão de votar
7. **Interceptação**: Capturará e exibirá os dados da requisição POST
8. **Salvamento**: Cookies e sessão serão salvos em `browser-data/`
9. **Encerramento**: Fechará o navegador

#### 🎯 Execuções Seguintes (Otimizado)

1. **Inicialização**: Reutiliza o perfil salvo em `browser-data/`
2. **Navegação**: Vai para a URL
3. **✅ SEM CAPTCHA**: O Cloudflare reconhece o navegador! (geralmente)
4. **Simulação Humana**: Movimentos e scrolls automáticos
5. **Resto do fluxo**: Continua normalmente
6. **Muito mais rápido**: Menos espera, menos intervenção manual!

> **💡 Dica:** Na primeira vez, seja paciente e resolva o CAPTCHA com calma. Nas próximas vezes, o script será muito mais fluido!

### Saída Esperada

O console exibirá informações detalhadas:

```
🦉 Iniciando OWL VOTE - Sistema de Automação Educacional

📦 Configurando navegador com perfil anti-detecção...
✅ Navegador iniciado com sucesso

🌐 Navegando para: https://topragnarok.online/server/42
⏳ Aguardando carregamento completo da página...

✅ Página carregada com sucesso

🤖 ATENÇÃO: INTERVENÇÃO HUMANA NECESSÁRIA!
════════════════════════════════════════════════════════════
Por favor, resolva o CAPTCHA manualmente no navegador.
O script aguardará 60 segundos antes de prosseguir.
════════════════════════════════════════════════════════════

[... após resolução do CAPTCHA ...]

🎯 REQUISIÇÃO INTERCEPTADA!
════════════════════════════════════════════════════════════
URL: https://api.topragnarok.online/server/42/vote
Método: POST

📋 Headers da Requisição:
{
  "accept": "application/json",
  "content-type": "application/json",
  "origin": "https://topragnarok.online",
  "referer": "https://topragnarok.online/",
  ...
}

📦 Payload (Body):
{"captchaToken":"...","serverId":42}
════════════════════════════════════════════════════════════

📥 RESPOSTA DA API RECEBIDA!
════════════════════════════════════════════════════════════
Status: 200 OK

📄 Corpo da Resposta:
{"success":true,"message":"Voto registrado com sucesso"}
════════════════════════════════════════════════════════════
```

---

## 🔧 Configurações Avançadas

### Ajustar Tempo de Espera do CAPTCHA

Edite o arquivo `index.js` na linha que contém:

```javascript
await page.waitForTimeout(60000); // 60 segundos
```

Altere `60000` para o tempo desejado em milissegundos (ex: `120000` para 2 minutos).

### Modo Headless (Sem Interface Gráfica)

**⚠️ NÃO RECOMENDADO** para este projeto, pois impede a resolução manual do CAPTCHA.

Se desejar testar, altere em `index.js`:

```javascript
browser = await puppeteer.launch({
  headless: true, // ou "new" para o novo modo headless
  // ...
});
```

### Ajustar Seletores do Botão

Se o script não encontrar o botão de votar, ajuste a array `possibleSelectors` em `index.js`:

```javascript
const possibleSelectors = [
  'button[type="submit"]',
  "button.seu-seletor-customizado",
  "#id-do-botao",
  // Adicione mais seletores conforme necessário
];
```

---

## 📚 Conceitos Educacionais Demonstrados

### 1. Plugin Stealth

O plugin Stealth modifica propriedades do navegador para evitar detecção:

- Remove `navigator.webdriver` (flag principal de automação)
- Modifica `navigator.plugins` e `navigator.mimeTypes`
- Ajusta `navigator.permissions`
- Mascara propriedades do Chrome DevTools Protocol

### 2. Simulação de Comportamento Humano

```javascript
// Movimento suave do mouse
await page.mouse.move(x, y, { steps: 10 });

// Delays aleatórios
await randomDelay(2000, 4000);

// Clique com delay
await page.mouse.click(x, y, { delay: randomInt(50, 150) });
```

### 3. Interceptação de Requisições

```javascript
await page.setRequestInterception(true);

page.on("request", (interceptedRequest) => {
  // Analisa headers e payload
  // Continua a requisição
});
```

### 4. Headers Importantes para CORS

```javascript
{
  "origin": "https://topragnarok.online",
  "referer": "https://topragnarok.online/",
  "user-agent": "Mozilla/5.0...",
  "accept-language": "pt-BR,pt;q=0.9"
}
```

---

## 🐛 Solução de Problemas

### 🛡️ Cloudflare: CAPTCHA aparece toda vez

**Problema:** CAPTCHA sempre aparece, mesmo depois de resolver na primeira execução.

**Soluções:**

1. **Verifique se o diretório `browser-data/` existe:**

   ```bash
   # Windows
   dir browser-data

   # Se não existir, o script criará automaticamente
   ```

2. **Apague o diretório e tente novamente (reset completo):**

   ```bash
   # Windows PowerShell
   Remove-Item -Recurse -Force browser-data

   # Depois execute: npm start
   ```

3. **Aguarde mais tempo após resolver o CAPTCHA:**

   - O script aguarda 60 segundos por padrão
   - Deixe o navegador aberto por mais tempo antes de fechar
   - Isso garante que todos os cookies sejam salvos corretamente

4. **Verifique seu IP:**
   - IPs de VPN/Proxy podem ser mais suspeitos para o Cloudflare
   - Tente usar sua conexão residencial direta
   - Aguarde 1-2 horas se receber muitos CAPTCHAs (cooldown)

### Erro: "Não foi possível localizar o botão de votação"

**Soluções:**

1. Inspecione a página manualmente e identifique o seletor correto
2. Adicione o seletor à array `possibleSelectors` no código
3. Verifique se a página carregou completamente

### Erro: "Nenhuma requisição foi interceptada"

**Causas possíveis:**

- CAPTCHA não foi resolvido corretamente
- O botão clicado não era o correto
- A URL da API mudou
- Bloqueio pelo Cloudflare WAF

### 🔥 Cloudflare: Erro 403 Forbidden

**Problema:** Página não carrega, retorna erro 403.

**Causa:** IP temporariamente bloqueado pelo Cloudflare (comportamento suspeito detectado).

**Soluções:**

1. **Aguarde 1-2 horas** (cooldown automático)
2. **Troque de rede** (outro WiFi, dados móveis)
3. **Use VPN** de um provedor confiável
4. **Reduza a frequência** de execução do script

### Chromium não baixa durante instalação

```bash
# Forçar reinstalação do Puppeteer
npm install --force puppeteer
```

### Erro de permissões no Windows

Execute o PowerShell como Administrador:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

---

## 📖 Recursos de Aprendizado

### Documentação Oficial

- [Puppeteer Docs](https://pptr.dev/)
- [Puppeteer Extra](https://github.com/berstend/puppeteer-extra)
- [Stealth Plugin](https://github.com/berstend/puppeteer-extra/tree/master/packages/puppeteer-extra-plugin-stealth)

### Artigos Recomendados

- [Web Scraping com Puppeteer](https://developer.mozilla.org/pt-BR/docs/Learn/Tools_and_testing/Client-side_JavaScript_frameworks)
- [Bot Detection Techniques](https://www.cloudflare.com/learning/bots/what-is-bot-detection/)
- [CORS e Segurança Web](https://developer.mozilla.org/pt-BR/docs/Web/HTTP/CORS)

---

## 🤝 Contribuições

Este é um projeto educacional. Contribuições são bem-vindas para:

- Melhorar técnicas de emulação humana
- Adicionar mais exemplos educacionais
- Melhorar documentação
- Corrigir bugs

---

## 📄 Licença

MIT License - Veja o arquivo LICENSE para detalhes.

---

## 👨‍💻 Autor

Desenvolvido para fins educacionais e de pesquisa.

**Lembre-se**: Use este conhecimento de forma ética e responsável!

---

## 🔗 Links Úteis

- [Node.js Download](https://nodejs.org/)
- [Git Download](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/)

---

**Bons estudos e automação responsável! 🦉**
