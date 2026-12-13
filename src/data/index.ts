import chatNowNowImg from "../projectsMidia/chat-nownow.jpeg";
import violetaElizImg from "../projectsMidia/violeta-eliz.png";
import amevisImg from "../projectsMidia/amevis.png";

export interface IExperience {
  name: string;
  badge?: string;
  date: string;
  role: string;
  description: string;
  highlights?: string[];
  tags?: string[];
  links?: { name: string; href: string }[];
}

export const experiences: IExperience[] = [
  {
    name: "FWK Global",
    date: "Dez 2025 – Atual",
    role: "Desenvolvedora Full Stack (Trainee)",
    description:
      "Desenvolvimento e evolução da plataforma Orfeu e integração da freireAI ao sistema.",
    highlights: [
      "Projetei a arquitetura e os fluxos do matchmaking do Orfeu, conectando desafios de grandes corporações a startups do ecossistema.",
      "Restruturei o fluxo de convites separando a entidade Invites da tabela de usuários, garantindo RBAC por grupo no onboarding.",
      "Diagnostiquei um gargalo de conexões no MongoDB Atlas e, com o padrão Singleton sobre o pool, reduzi de 65 para 5 conexões, eliminando timeouts em produção.",
      "Reproduzi um vazamento de estado global em rotas assíncronas com testes locais de concorrência (Bash/Curl) e isolei o contexto por requisição (req.user), protegendo a integridade dos logs de auditoria.",
      "Integro a freireAI à plataforma Orfeu, conectando rotas, componentes e prompts aos fluxos do sistema.",
    ],
    tags: [
      "Node.js",
      "TypeScript",
      "MongoDB",
      "PostgreSQL",
      "Concorrência",
      "RBAC",
    ],
  },
  {
    name: "Programa Impulse (FWK Global & CanPack)",
    date: "Dez 2025 – Atual",
    badge: "Programa de Inovação",
    role: "Monitora Técnica & Aluna Destaque",
    description:
      "Programa de inovação tecnológica da FWK Global em parceria com a CanPack.",
    highlights: [
      "Liderei o projeto “Inova Tech” (CRM para academias), da prototipação ao pitch, como aluna do programa.",
      "Como monitora técnica, oriento squads na concepção, na arquitetura e na entrega de projetos de inovação, com revisão de código.",
    ],
    tags: [
      "Mentoria Técnica",
      "Liderança de Squads",
      "Gestão de Produto",
      "Desenvolvimento web"
    ],
  },
  {
    name: "Comunidade Frontend Fusion",
    date: "2025",
    badge: "Trabalho Voluntário",
    role: "Desenvolvedora Full Stack",
    description:
      "Desenvolvimento voluntário de sistemas web para ONGs.",
    highlights: [
      "Desenvolvi o website da Associação Cultural e Educacional Violeta Eliz, do planejamento técnico à entrega.",
      "Apoio a estruturação de squads da comunidade e revisões de código, com foco em boas práticas, acessibilidade e interfaces responsivas.",
    ],
    tags: [
      "React",
      'Next.js',
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Code Review",
      "Trabalho Voluntário",
    ],
    links: [
      { name: "GitHub", href: "https://github.com/Projeto-FrontEnd-Fusion" },
    ],
  },
];

export interface IProject {
  name: string;
  tags: string[];
  links: { name: "GitHub" | "Figma" | "Deploy"; href: string }[];
  shortDescription: string;
  image?: string;
  description: string;
  featuresAndDetails: string[];
}

export const projects: IProject[] = [
  {
    name: "Associação Violeta Eliz",
    tags: [
      "Fullstack",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "PostgreSQL",
      "Docker",
      "Bulletproof React",
    ],
    image: violetaElizImg,
    links: [
      {
        name: "GitHub",
        href: "https://github.com/Projeto-FrontEnd-Fusion/Aceve-website-development",
      },
      { name: "Deploy", href: "https://violetaeliz.org.br/" },
    ],
    shortDescription:
      "Plataforma institucional para a ONG Violeta Eliz com gestão de doações via PayPal, Pix e transparência de projetos sociais.",
    description:
      "Website institucional desenvolvido para fortalecer a presença digital e a credibilidade da Associação Violeta Eliz. A solução simplifica o fluxo de doações via integração com a API do PayPal e geração automatizada de QR Code para Pix, além de oferecer um painel de prestação de contas com galeria das ações sociais viabilizadas por meio das doações. Construído com arquitetura em módulos por feature e ambiente containerizado, para evoluir sem acoplar doação, conteúdo e prestação de contas.",
    featuresAndDetails: [
      "Integração com a API do PayPal e checkout facilitado com QR Code dinâmico para Pix",
      "Galeria de prestação de contas e transparência das ações sociais",
      "Arquitetura baseada no padrão Bulletproof React (módulos isolados por feature)",
      "Gerenciamento de estado global reativo com Zustand e validação de formulários com Zod",
      "Ambiente containerizado para desenvolvimento e deploy com Docker e PostgreSQL",
    ],
  },
  {
    name: "Amevis Perfumes — Catálogo digital",
    tags: [
      "Fullstack",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "E-commerce",
      "UX/UI",
    ],
    image: amevisImg,
    links: [
      { name: "Deploy", href: "https://amevis.com.br/" },
    ],
    shortDescription:
      "Catálogo digital que eliminou o envio manual de tabelas de preço: o cliente monta o carrinho e o pedido chega pronto no WhatsApp.",
    description:
      "Catálogo digital desenvolvido para a Amevis focado na otimização da jornada de compra e redução do tempo de atendimento. O sistema substitui o envio manual de catálogos e tabelas de preços por uma vitrine interativa com carrinho de compras integrado, gerando uma mensagem estruturada no WhatsApp com os itens selecionados para a finalização imediata do pedido.",
    featuresAndDetails: [
      "Catálogo interativo com detalhes do produto e preços visíveis",
      "Gestão de carrinho de compras reativo no frontend",
      "Checkout direcionado para o WhatsApp com resumo estruturado do pedido",
      "Otimização do fluxo de atendimento ao cliente (redução do tempo de negociação no chat)",
      "Interface responsiva focada em navegação mobile-first",
    ],
  },
  {
    name: "2FA Authentication Service",
    tags: ["Backend", "NestJS", "TypeScript", "TypeORM", "Nodemailer", "Jest"],
    links: [
      { name: "GitHub", href: "https://github.com/elenndev/2fa-backend" },
    ],
    shortDescription:
      "Microserviço de autenticação segura e verificação de dois fatores (2FA) via e-mail.",
    description:
      "API desenvolvida em NestJS estruturada sob padrões de Clean Architecture para gestão de identidades e autenticação de dois fatores. Implementa geração, envio e validação temporal de PINs de segurança, garantindo controle estrito de expiração, revogação de tokens e auditoria de tentativas.",
    featuresAndDetails: [
      "Fluxo seguro de autenticação com múltiplos fatores (2FA)",
      "Geração e validação de PIN temporal com controle de expiração",
      "Integração automatizada com serviço de e-mail (Nodemailer)",
      "Arquitetura escalável utilizando NestJS e TypeORM",
      "Validação robusta de payloads e tratamento global de erros",
    ],
  },
  {
    name: "Chat NowNow (Real-time Engine)",
    shortDescription:
      "Plataforma de comunicação concorrente em tempo real utilizando WebSockets.",
    tags: ["Fullstack", "Node.js", "Express", "Socket.IO", "React", "TypeScript"],
    image: chatNowNowImg,
    description:
      "Aplicação de mensageria instantânea com comunicação bidirecional via WebSockets. Permite gestão dinâmica de salas de bate-papo, controle de acesso concorrente por moderadores e tráfego direto de mensagens em tempo real.",
    featuresAndDetails: [
      "Comunicação bidirecional de baixa latência via Socket.IO",
      "Sistema de modulação de acesso (aprovação/rejeição de novos membros na sala)",
      "Gestão de presença e eventos concorrentes no servidor",
      "Interface reativa construída com React e TypeScript",
    ],
    links: [
      { name: "GitHub", href: "https://github.com/elenndev/chat-nownow" },
    ],
  },
  {
    name: "React & Testing Playground",
    tags: ["React", "TypeScript", "MUI", "Jest", "RTL"],
    links: [
      {
        name: "GitHub",
        href: "https://github.com/elenndev/react-mui-jest-playground",
      },
    ],
    shortDescription:
      "Repositório focado em testes unitários, de integração e boas práticas com React Testing Library e MUI.",
    description:
      "Ambiente de engenharia dedicado ao estudo e implementação de suítes de testes automatizados para aplicações frontend. Explora padrões de componentização fortemente tipados, testes de comportamento visual com Material UI e cobertura com Jest.",
    featuresAndDetails: [
      "Testes unitários e de integração com Jest e React Testing Library",
      "Design System e acessibilidade utilizando Material UI (MUI)",
      "Padrões avançados de tipagem de propriedades e estados com TypeScript",
    ],
  },
];
