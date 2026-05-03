export const WHATSAPP_NUMBER = "5513997034815";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type KPI = {
  count: number;
  label: string;
  prefix?: string;
  suffix?: string;
};

export const KPIS: readonly KPI[] = [
  { count: 12400, suffix: "+", label: "causas trabalhistas" },
  { count: 480, prefix: "R$ ", suffix: " mi", label: "recuperados em verbas" },
  { count: 94, suffix: "%", label: "taxa de êxito em 1ª instância" },
  { count: 37, suffix: " anos", label: "de história forense" },
];

export const AREAS = [
  { n: "01", title: "Verbas rescisórias e FGTS", desc: "Aviso prévio, multa de 40%, depósitos não recolhidos." },
  { n: "02", title: "Assédio moral e sexual", desc: "Apuração, dano extrapatrimonial e indenizações." },
  { n: "03", title: "Horas extras e banco de horas", desc: "Jornada 12×36, sobreaviso, intervalos suprimidos." },
  { n: "04", title: "Equiparação salarial", desc: "Funções idênticas, mesma produtividade e perfeição." },
  { n: "05", title: "Terceirização ilícita", desc: "Vínculo direto, fraude, responsabilidade subsidiária." },
  { n: "06", title: "Acidente de trabalho", desc: "Estabilidade, pensão vitalícia, dano estético." },
  { n: "07", title: "Reclamatórias coletivas", desc: "Sindicatos, dissídios e ações de cumprimento." },
  { n: "08", title: "Compliance trabalhista", desc: "Auditoria preventiva e adequação à reforma." },
] as const;

export const TEAM = [
  { fig: "01", initials: "HA", name: "Helena Almeida", role: "sócia gestora", credential: "TST · Doutora USP" },
  { fig: "02", initials: "MV", name: "Marcos Vasconcelos", role: "litígios estratégicos", credential: "Mestre PUC-SP" },
  { fig: "03", initials: "BA", name: "Beatriz Aoki", role: "negociação coletiva", credential: "Pós LSE Londres" },
  { fig: "04", initials: "RD", name: "Rafael Dornelles", role: "compliance trabalhista", credential: "Master Berkeley" },
] as const;

export const FAQ_ITEMS = [
  {
    q: "Quanto custa contratar o escritório? E se eu perder a ação?",
    a: 'Para reclamatórias trabalhistas, atuamos no regime de <strong>honorários de êxito</strong>: você só paga se ganharmos a ação. O percentual é definido em contrato (geralmente entre 20 % e 30 % do valor recebido). Se a ação for perdida, você não paga nada além das custas processuais — que, para quem comprova insuficiência financeira, são gratuitas (justiça gratuita).',
  },
  {
    q: "Quanto tempo demora um processo trabalhista?",
    a: "Em média, de <strong>8 a 18 meses</strong> em primeira instância na Justiça do Trabalho de SP. Casos com acordo na audiência inicial podem ser resolvidos em <strong>60 a 90 dias</strong>. Recursos podem estender o prazo, mas, na prática, 70 % dos nossos casos terminam em acordo antes do julgamento.",
  },
  {
    q: "Posso processar mesmo já tendo assinado a rescisão e dado quitação?",
    a: "<strong>Sim.</strong> A homologação da rescisão e a assinatura do TRCT (Termo de Rescisão) <strong>não impedem</strong> o ajuizamento de reclamatória. Você tem até <strong>2 anos</strong> a partir da extinção do contrato para entrar com a ação, abrangendo verbas dos últimos 5 anos trabalhados.",
  },
  {
    q: "Meu antigo chefe ou empresa pode descobrir que estou processando?",
    a: "A empresa será citada — é um requisito processual. Mas existe a <strong>Lei nº 9.029/95</strong> que proíbe expressamente discriminação em razão de ações trabalhistas. Empresas sérias não consultam essa informação em processos seletivos. Além disso, processos trabalhistas têm publicidade <strong>restrita</strong> no PJe-JT, e seu nome não aparece em buscas públicas comuns.",
  },
  {
    q: "Preciso ir ao escritório ou a alguma audiência presencialmente?",
    a: "Não. Todo o atendimento é <strong>100 % digital</strong> — anexos por WhatsApp ou e-mail, assinatura eletrônica de contrato e procuração. Audiências telepresenciais por videoconferência são a regra na Justiça do Trabalho desde 2020. Apenas em casos excepcionais (oitiva de testemunhas estratégicas) você precisa comparecer.",
  },
  {
    q: "Quanto posso receber? Como sei se vale a pena?",
    a: "Depende do tempo de empresa, salário e verbas devidas. Em <strong>análise gratuita de 24 h</strong>, um sócio calcula a estimativa real do seu caso e te liga com o valor projetado e a estratégia. Sem custo, sem compromisso. Em média, nossos clientes recuperam entre <strong>R$ 8 mil e R$ 90 mil</strong>.",
  },
] as const;
