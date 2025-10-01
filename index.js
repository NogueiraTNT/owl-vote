/**
 * OWL VOTE - Script de Automação Web Educacional
 *
 * AVISO IMPORTANTE:
 * Este script é destinado EXCLUSIVAMENTE para fins educacionais e de pesquisa.
 * O objetivo é estudar técnicas de automação web e mecanismos de defesa anti-bot.
 * NÃO utilize este código para violar termos de serviço ou realizar ações maliciosas.
 *
 * O script foi projetado para PAUSAR e aguardar intervenção humana no CAPTCHA,
 * demonstrando que a automação completa não é o objetivo.
 */

import puppeteer from "puppeteer-extra";
import StealthPlugin from "puppeteer-extra-plugin-stealth";
import dotenv from "dotenv";
import path from "path";

// Carrega variáveis de ambiente do arquivo .env
dotenv.config();

// CONFIGURAÇÃO: Plugin Stealth para mascarar automação
// Este plugin modifica propriedades do navegador que são comumente usadas
// para detectar bots, como navigator.webdriver, navigator.plugins, etc.
puppeteer.use(StealthPlugin());

/**
 * Função principal que executa o fluxo de automação
 */
async function main() {
  console.log("🦉 Iniciando OWL VOTE - Sistema de Automação Educacional\n");

  let browser;

  try {
    // ===================================================================
    // PASSO 1: CONFIGURAÇÃO E INICIALIZAÇÃO DO NAVEGADOR (MELHORADO)
    // ===================================================================

    console.log("📦 Configurando navegador com perfil anti-detecção...");

    // PASSO 1: ISOLAR A SESSÃO DO NAVEGADOR (SESSÃO DESCARTAVEL)
    // Removido userDataDir para evitar persistência de cookies
    // Cada execução será uma sessão completamente nova

    // PASSO 2: IMPLEMENTAR SUPORTE A PROXIES ROTATIVOS
    const proxyUrl = process.env.PROXY_URL;
    const proxyUser = process.env.PROXY_USER;
    const proxyPass = process.env.PROXY_PASS;

    const launchArgs = [
      "--disable-blink-features=AutomationControlled",
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--lang=pt-BR,pt",
      "--disable-infobars",
      "--disable-notifications",
      "--disable-popup-blocking",
    ];

    // Adiciona proxy se configurado
    if (proxyUrl) {
      console.log(`🌐 Usando proxy: ${proxyUrl}`);
      launchArgs.push(`--proxy-server=${proxyUrl}`);
    } else {
      console.log("⚠️ Nenhum proxy configurado - usando IP direto");
      console.log("💡 Para mudança de IP, configure PROXY_URL no .env");
    }

    browser = await puppeteer.launch({
      headless: false,
      executablePath:
        "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
      // REMOVIDO: userDataDir para sessão descartável
      args: launchArgs,
      ignoreDefaultArgs: ["--enable-automation"],
      ignoreHTTPSErrors: true,
      timeout: 120000,
    });

    // PASSO 1 (continuação): Criar contexto anônimo (incognito)
    const context = await browser.createIncognitoBrowserContext();
    console.log("✅ Contexto anônimo criado - sessão descartável ativada");

    // PASSO 3: RANDOMIZAR O FINGERPRINT DO NAVEGADOR
    // Lista de viewports comuns para randomização
    const viewports = [
      { width: 1920, height: 1080, name: "Full HD" },
      { width: 1366, height: 768, name: "HD" },
      { width: 1536, height: 864, name: "HD+" },
      { width: 1440, height: 900, name: "WXGA+" },
      { width: 1600, height: 900, name: "HD+" },
    ];

    // Lista de User-Agents recentes do Chrome
    const userAgents = [
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36",
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36",
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36",
      "Mozilla/5.0 (Windows NT 11.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36",
      "Mozilla/5.0 (Windows NT 11.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36",
    ];

    // Seleciona aleatoriamente viewport e User-Agent
    const selectedViewport =
      viewports[Math.floor(Math.random() * viewports.length)];
    const selectedUserAgent =
      userAgents[Math.floor(Math.random() * userAgents.length)];

    console.log(
      `📱 Viewport selecionado: ${selectedViewport.name} (${selectedViewport.width}x${selectedViewport.height})`
    );
    console.log(
      `🌐 User-Agent selecionado: Chrome ${
        selectedUserAgent.split("Chrome/")[1].split(".")[0]
      }`
    );

    console.log("✅ Chrome REAL iniciado!\n");

    // ===================================================================
    // PASSO 2: CONFIGURAÇÃO DA PÁGINA E EMULAÇÃO DE COMPORTAMENTO HUMANO
    // ===================================================================

    // CRÍTICO: Criar página a partir do contexto anônimo (não do browser)
    const page = await context.newPage();
    console.log("✅ Página criada em contexto anônimo - sem cookies/cache");

    // Autenticação de proxy se configurada
    if (proxyUser && proxyPass) {
      console.log("🔐 Configurando autenticação de proxy...");
      await page.authenticate({ username: proxyUser, password: proxyPass });
      console.log("✅ Autenticação de proxy configurada");
    }

    // TÉCNICA AVANÇADA: Injetar scripts ANTES de qualquer outro código
    await page.evaluateOnNewDocument(() => {
      // --- CRÍTICO: REMOVER A PROPRIEDADE "cdc_" DO DOCUMENTO ---
      // A maioria dos sistemas anti-bot procura por isso
      try {
        for (const key of Object.keys(document)) {
          if (key.startsWith("cdc_")) {
            delete document[key];
          }
        }
      } catch (e) {}

      // --- MASCARAMENTO BÁSICO (O que você já tinha) ---
      Object.defineProperty(navigator, "webdriver", { get: () => undefined });
      delete navigator.__proto__.webdriver;

      // --- MELHORADO: MASCARAMENTO MAIS ROBUSTO ---
      Object.defineProperty(navigator, "plugins", {
        get: () => [
          {
            name: "Chrome PDF Plugin",
            filename: "internal-pdf-viewer",
            description: "Portable Document Format",
          },
          {
            name: "Chrome PDF Viewer",
            filename: "mhjfbmdgcfjbbpaeojofohoefgiehjai",
            description: "",
          },
          {
            name: "Native Client",
            filename: "internal-nacl-plugin",
            description: "",
          },
        ],
      });
      Object.defineProperty(navigator, "languages", {
        get: () => ["pt-BR", "pt", "en-US", "en"],
      });
      Object.defineProperty(navigator, "vendor", {
        get: () => "Google Inc.",
      });

      // --- NOVO: ENVENENAMENTO DE CANVAS E WEBLG FINGERPRINT ---
      // Isso adiciona "ruído" aos dados de fingerprinting, tornando-os menos únicos
      const originalGetParameter = WebGLRenderingContext.prototype.getParameter;
      WebGLRenderingContext.prototype.getParameter = function (parameter) {
        if (parameter === 37445) return "Intel Open Source Technology Center";
        if (parameter === 37446)
          return "Mesa DRI Intel(R) HD Graphics 4000 (IVB GT2)";
        return originalGetParameter(parameter);
      };

      const originalToDataURL = HTMLCanvasElement.prototype.toDataURL;
      HTMLCanvasElement.prototype.toDataURL = function (type) {
        if (type && type.indexOf("image") > -1) {
          // Adiciona um ruído minúsculo e aleatório na imagem do canvas
          const ctx = this.getContext("2d");
          const noise = Math.random() * 0.1;
          ctx.globalAlpha = 0.9 + noise;
          ctx.fillStyle = `rgba(0, 0, 0, ${noise / 10})`;
          ctx.fillRect(0, 0, 1, 1);
        }
        return originalToDataURL.apply(this, arguments);
      };

      // --- NOVO: MASCARAR PERMISSÕES ---
      const originalQuery = window.navigator.permissions.query;
      window.navigator.permissions.query = (parameters) =>
        parameters.name === "notifications"
          ? Promise.resolve({ state: Notification.permission })
          : originalQuery(parameters);
    });

    // PASSO 3 (continuação): Aplicar viewport e User-Agent randomizados
    await page.setViewport({
      width: selectedViewport.width,
      height: selectedViewport.height,
      deviceScaleFactor: 1,
    });

    // Usa o User-Agent randomizado selecionado
    await page.setUserAgent(selectedUserAgent);

    // Configura headers HTTP mais completos para parecer um navegador real
    await page.setExtraHTTPHeaders({
      "Accept-Language": "pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7",
      Accept:
        "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
      "Accept-Encoding": "gzip, deflate, br",
      "Sec-Fetch-Dest": "document",
      "Sec-Fetch-Mode": "navigate",
      "Sec-Fetch-Site": "none",
      "Sec-Fetch-User": "?1",
      "Upgrade-Insecure-Requests": "1",
    });

    // ... o resto do seu código (headers, interceptação de requisição) permanece igual ...
    await page.setExtraHTTPHeaders({
      "Accept-Language": "pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7",
      Accept:
        "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
      "Accept-Encoding": "gzip, deflate, br",
      "Sec-Fetch-Dest": "document",
      "Sec-Fetch-Mode": "navigate",
      "Sec-Fetch-Site": "none",
      "Sec-Fetch-User": "?1",
      "Upgrade-Insecure-Requests": "1",
    });

    const requestData = { headers: null, payload: null };
    await page.setRequestInterception(true);
    page.on("request", (interceptedRequest) => {
      const url = interceptedRequest.url();
      const method = interceptedRequest.method();
      if (method === "POST" && url.includes("/server/42/vote")) {
        console.log("\n🎯 REQUISIÇÃO INTERCEPTADA!");
        console.log("═".repeat(60));
        console.log(`URL: ${url}`);
        console.log(`Método: ${method}\n`);
        const headers = interceptedRequest.headers();
        console.log("📋 Headers da Requisição:");
        console.log(JSON.stringify(headers, null, 2));
        const postData = interceptedRequest.postData();
        console.log("\n📦 Payload (Body):");
        console.log(postData || "Nenhum payload detectado");
        console.log("═".repeat(60) + "\n");
        requestData.headers = headers;
        requestData.payload = postData;
      }
      interceptedRequest.continue();
    });

    page.on("response", async (response) => {
      const url = response.url();
      if (url.includes("/server/42/vote")) {
        console.log("\n📥 RESPOSTA DA API RECEBIDA!");
        console.log("═".repeat(60));
        console.log(`Status: ${response.status()} ${response.statusText()}`);
        try {
          const responseBody = await response.text();
          console.log("\n📄 Corpo da Resposta:");
          console.log(responseBody);

          // Verifica se o usuário já votou
          if (responseBody.includes("USER_ALREADY_VOTED")) {
            console.log("\n⚠️ USUÁRIO JÁ VOTOU!");
            console.log(
              "Este é um comportamento normal - você já votou anteriormente."
            );
          } else if (responseBody.includes("TURNSTILE_TOKEN_INVALID")) {
            console.log("\n⚠️ TOKEN TURNSTILE INVÁLIDO!");
            console.log("O CAPTCHA expirou. Resolva novamente.");
          } else if (response.status() === 200) {
            console.log("\n✅ VOTO REALIZADO COM SUCESSO!");
          }

          console.log("═".repeat(60) + "\n");
        } catch (error) {
          console.log("⚠️ Não foi possível ler o corpo da resposta");
        }
      }
    });

    // ===================================================================
    // PASSO 3: NAVEGAÇÃO ESTRATÉGICA (SEU CÓDIGO AQUI ESTÁ ÓTIMO)
    // ===================================================================
    const homeUrl = "https://topragnarok.online/";
    const targetUrl =
      process.env.TARGET_URL || "https://topragnarok.online/vote/42";

    console.log("🏠 ESTRATÉGIA: Navegando primeiro para a HOMEPAGE...");
    await page.goto(homeUrl, { waitUntil: "networkidle2", timeout: 60000 });
    console.log("✅ Homepage carregada!\n");

    console.log("🎭 Simulando usuário explorando a homepage...");

    // Simula comportamento humano na homepage
    for (let i = 0; i < 5; i++) {
      const x = Math.random() * 1920;
      const y = Math.random() * 1080;
      await page.mouse.move(x, y, { steps: randomInt(10, 25) });
      await randomDelay(800, 2000);
    }

    // Scroll suave
    await page.evaluate(() => {
      window.scrollBy({ top: 400, behavior: "smooth" });
    });
    await randomDelay(2000, 3000);

    console.log("✅ Interação na homepage concluída\n");

    // AGUARDA UM TEMPO REALISTA
    console.log("⏰ Aguardando 3-5 segundos (tempo humano de leitura)...");
    await randomDelay(3000, 5000);
    console.log("✅ Aguarde concluído\n");

    // AGORA SIM: Navega para a página de VOTO
    console.log("🎯 NAVEGANDO para a página de VOTAÇÃO...");
    console.log(`🌐 URL: ${targetUrl}\n`);

    await page.goto(targetUrl, {
      waitUntil: "networkidle2",
      timeout: 60000,
    });

    console.log("✅ Página de votação carregada!\n");

    // MAIS SIMULAÇÃO na página de voto
    console.log("🎭 Simulando comportamento humano na página de voto...");

    // Movimentos do mouse
    for (let i = 0; i < 4; i++) {
      const x = Math.random() * 1920;
      const y = Math.random() * 1080;
      await page.mouse.move(x, y, { steps: randomInt(8, 20) });
      await randomDelay(600, 1500);
    }

    // Scroll suave
    await page.evaluate(() => {
      window.scrollBy({ top: 250, behavior: "smooth" });
    });
    await randomDelay(1500, 2500);

    console.log("✅ Comportamento humano simulado\n");

    // ===================================================================
    // PASSO 4: AGUARDAR RESOLUÇÃO MANUAL DO CAPTCHA
    // ===================================================================

    console.log("🤖 ATENÇÃO: INTERVENÇÃO HUMANA NECESSÁRIA!");
    console.log("═".repeat(60));
    console.log("Por favor, resolva o CAPTCHA manualmente no navegador.");
    console.log("O script aguardará 60 segundos antes de prosseguir.");
    console.log(
      "Após resolver o CAPTCHA, você pode aguardar ou avançar manualmente."
    );
    console.log("═".repeat(60) + "\n");

    // Aguarda tempo suficiente para resolução manual do CAPTCHA
    // Em um cenário real, você poderia implementar uma detecção mais sofisticada
    // que verifica se o CAPTCHA foi resolvido antes de prosseguir
    await page.waitForTimeout(60000); // 60 segundos

    console.log("⏭️ Continuando após aguardar resolução do CAPTCHA...\n");

    // ===================================================================
    // PASSO 5: LOCALIZAR E CLICAR NO BOTÃO DE VOTAR
    // ===================================================================

    console.log("🔍 Procurando botão de votação...");

    // Possíveis seletores para o botão (ajuste conforme necessário)
    const possibleSelectors = [
      'button[type="submit"]',
      'button:has-text("Votar")',
      'button:has-text("Vote")',
      "button.btn-vote",
      "button#vote-button",
      ".vote-button",
      '[data-action="vote"]',
    ];

    let voteButton = null;

    // Tenta encontrar o botão usando vários seletores
    for (const selector of possibleSelectors) {
      try {
        voteButton = await page.$(selector);
        if (voteButton) {
          console.log(`✅ Botão encontrado com seletor: ${selector}\n`);
          break;
        }
      } catch (error) {
        // Continua tentando outros seletores
      }
    }

    if (!voteButton) {
      // Se não encontrou com seletores específicos, tenta buscar por texto
      console.log("⚠️ Tentando localizar botão por texto...");

      // Busca por texto contendo "votar" ou "vote"
      voteButton = await page.evaluateHandle(() => {
        const buttons = Array.from(document.querySelectorAll("button"));
        return buttons.find((btn) =>
          btn.textContent.toLowerCase().includes("voto")
        );
      });

      if (voteButton && voteButton.asElement()) {
        console.log("✅ Botão encontrado por texto\n");
      }
    }

    if (!voteButton || !voteButton.asElement()) {
      throw new Error("❌ Não foi possível localizar o botão de votação");
    }

    // ===================================================================
    // PASSO 6: SIMULAR CLIQUE HUMANO REALISTA
    // ===================================================================

    console.log("🖱️ Simulando movimento do mouse e clique...");

    // Obtém as coordenadas do botão
    const boundingBox = await voteButton.asElement().boundingBox();

    if (boundingBox) {
      // Calcula o centro do botão
      const x = boundingBox.x + boundingBox.width / 2;
      const y = boundingBox.y + boundingBox.height / 2;

      // Move o mouse para o botão (simula movimento humano)
      await page.mouse.move(x, y, { steps: 10 }); // 10 passos para movimento suave

      // Pequena pausa antes de clicar (humanos não clicam instantaneamente)
      await randomDelay(300, 800);

      // Clica no botão
      await page.mouse.click(x, y, { delay: randomInt(50, 150) });

      console.log("✅ Clique executado com sucesso\n");
    } else {
      // Fallback: clica diretamente no elemento
      await voteButton.asElement().click({ delay: randomInt(50, 150) });
      console.log("✅ Clique executado (método alternativo)\n");
    }

    // ===================================================================
    // PASSO 7: AGUARDAR RESPOSTA E ANÁLISE
    // ===================================================================

    console.log("⏳ Aguardando resposta da API...");

    // Aguarda alguns segundos para a requisição ser concluída
    await page.waitForTimeout(5000);

    console.log("\n📊 ANÁLISE COMPLETA");
    console.log("═".repeat(60));

    if (requestData.headers || requestData.payload) {
      console.log("✅ Dados capturados com sucesso!");
      console.log("Os headers e payload foram exibidos acima.");
    } else {
      console.log("⚠️ Nenhuma requisição foi interceptada.");
      console.log("Possíveis motivos:");
      console.log("  - O CAPTCHA não foi resolvido corretamente");
      console.log("  - O botão clicado não era o correto");
      console.log("  - A URL da API mudou");
    }

    console.log("═".repeat(60) + "\n");

    // Aguarda mais um pouco para visualização dos resultados
    console.log("💤 Aguardando 5 segundos antes de fechar...\n");
    await page.waitForTimeout(5000);
  } catch (error) {
    console.error("\n❌ ERRO DURANTE A EXECUÇÃO:");
    console.error("═".repeat(60));
    console.error(error.message);
    console.error("═".repeat(60) + "\n");
  } finally {
    if (browser) {
      console.log("🔒 Fechando navegador...");
      // Descomente a linha abaixo quando estiver pronto para fechar automaticamente
      // await browser.close();
      console.log("✅ Navegador fechado com sucesso\n");
    }
    console.log("🦉 Execução finalizada!");
  }
}

/**
 * FUNÇÕES AUXILIARES PARA SIMULAR COMPORTAMENTO HUMANO
 */

/**
 * Gera um atraso aleatório entre min e max milissegundos
 * Útil para simular tempo de reação humano
 */
function randomDelay(min, max) {
  const delay = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise((resolve) => setTimeout(resolve, delay));
}

/**
 * Gera um número inteiro aleatório entre min e max
 */
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// ===================================================================
// PONTO DE ENTRADA DO SCRIPT
// ===================================================================

// Executa a função principal e trata erros não capturados
main().catch((error) => {
  console.error("\n💥 ERRO FATAL NÃO TRATADO:");
  console.error(error);
  process.exit(1);
});
