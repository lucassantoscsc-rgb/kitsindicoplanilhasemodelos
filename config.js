/*
 * ============================================================
 *  CONFIGURAÇÃO CENTRAL — Kit Síndico
 *  Altere tudo aqui. Não é preciso mexer no HTML.
 *
 *  Regra geral: um valor vazio ("") ou ainda entre colchetes
 *  (ex.: "[LINK_CHECKOUT_27]") é tratado como NÃO PREENCHIDO.
 *  Seções opcionais com valores não preenchidos ficam ocultas.
 * ============================================================
 */
window.KIT_CONFIG = {
  // ---- Checkout (links externos) ----------------------------
  checkout: {
    essencial: "https://pay.cakto.com.br/35dbjmr",
    completo: "https://pay.cakto.com.br/3pmy9fp_1169380"
  },

  // ---- Preços (número, em reais) ---------------------------
  // Black Friday 2026: preços promocionais. Preços normais: 17 e 27.
  // Ao fim da campanha, volte para 17 e 27 (e altere também na Cakto).
  precos: {
    essencial: 14.9,
    completo: 19.9
  },

  // Preço anterior REAL (se nunca existiu, deixe vazio).
  // Quando preenchido, aparece riscado no card ("De R$X").
  precoAnterior: {
    essencial: 17, // preço praticado antes da Black Friday
    completo: 27
  },

  // ---- Oferta ------------------------------------------------
  garantiaDias: 7,                       // [PRAZO_GARANTIA]
  formasPagamento: "Pix e cartão",       // [FORMAS_PAGAMENTO]

  // Urgência REAL (ex.: "Preço de lançamento válido até 10/11").
  // Vazio = nenhuma mensagem de urgência na página.
  urgencia: "Preço de Black Friday válido até 30/11 (segunda-feira), às 23h59.",

  // Campanha com prazo real. Depois de "fim", a página esconde sozinha a faixa,
  // o selo de desconto, o preço riscado e a urgência (os preços acima NÃO mudam
  // sozinhos: altere-os aqui e na Cakto). Para desligar, use: campanha: null
  campanha: {
    nome: "Black Friday",
    fim: "2026-11-30T23:59:59-03:00"
  },

  // Mostrar o selo "Mais vendido" no lugar de "Recomendado"?
  // Só mude para true se isso for verdade.
  maisVendidoConfirmado: false,

  // ---- Contato e páginas legais ------------------------------
  emailSuporte: "suporteplanilhass@gmail.com",
  links: {
    privacidade: "/privacidade",
    termos: "/termos"
  },

  // Responsável pela venda (aparece nos Termos e na Política de Privacidade).
  // Vazio = os textos usam "Kit Síndico" e omitem o documento.
  responsavel: {
    nome: "[NOME_OU_RAZAO_SOCIAL]",      // ex.: "Lucas Santos" ou "Empresa X Ltda."
    documento: "[CPF_OU_CNPJ]"           // ex.: "CNPJ 00.000.000/0001-00"
  },

  // ---- Rastreamento (só carrega se preenchido) ---------------
  metaPixelId: "1405292048401353",
  ga4Id: "[GA4_ID]",                     // ex.: "G-XXXXXXXXXX"

  // ---- Prova social (seção oculta enquanto estiver vazia) ----
  // Use SOMENTE depoimentos reais, com autorização.
  // funcao: "Síndico morador" | "Síndica profissional" | etc.
  depoimentos: [
    // { nome: "[DEPOIMENTO_1_NOME]", funcao: "[DEPOIMENTO_1_FUNCAO]", cidade: "[DEPOIMENTO_1_CIDADE]", texto: "[DEPOIMENTO_1]", foto: "" },
    // { nome: "[DEPOIMENTO_2_NOME]", funcao: "[DEPOIMENTO_2_FUNCAO]", cidade: "[DEPOIMENTO_2_CIDADE]", texto: "[DEPOIMENTO_2]", foto: "" },
    // { nome: "[DEPOIMENTO_3_NOME]", funcao: "[DEPOIMENTO_3_FUNCAO]", cidade: "[DEPOIMENTO_3_CIDADE]", texto: "[DEPOIMENTO_3]", foto: "" }
  ],

  // ---- Sobre o criador (seção oculta enquanto estiver vazia) --
  sobreAutor: {
    nome: "[AUTOR_NOME]",
    texto: "[SOBRE_O_AUTOR]",            // 2–4 frases curtas
    foto: ""                             // ex.: "assets/img/autor.webp" (400x400)
  }
};
