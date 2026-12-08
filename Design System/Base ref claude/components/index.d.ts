// Mari Mou — tipos dos componentes (documentação; não são type-checked pela página).
// Cada *Props alimenta o cartão de API do componente. React global: window.MariMou.

import type { ReactNode } from "react";

/** Botão de ação. Consolida os vários tamanhos do site em sm/md/lg e três variantes. */
export interface ButtonProps {
  /** primary = campo lima; secondary = contorno; ghost = só texto. Padrão: primary. */
  variant?: "primary" | "secondary" | "ghost";
  /** Padrão: md (≈ cápsula base do site). */
  size?: "sm" | "md" | "lg";
  /** Ícone à esquerda do rótulo (ReactNode, use MariMou.icons). */
  iconLeft?: ReactNode;
  /** Ícone à direita do rótulo. */
  iconRight?: ReactNode;
  /** Mostra spinner e bloqueia o clique. */
  loading?: boolean;
  /** Ocupa 100% da largura. */
  full?: boolean;
  disabled?: boolean;
  children?: ReactNode;
}

/** Botão circular só com ícone (controle do header/menu). */
export interface IconButtonProps {
  size?: "sm" | "md";
  /** Ícone a renderizar. */
  icon?: ReactNode;
  /** Rótulo acessível obrigatório (vira aria-label). */
  label: string;
  disabled?: boolean;
}

interface FieldBase {
  label?: string;
  /** Texto de apoio abaixo do campo. */
  hint?: string;
  /** Mensagem de erro; quando presente, marca o campo como inválido. */
  error?: string;
  /** Força o estado inválido sem mensagem. */
  invalid?: boolean;
  size?: "sm" | "md";
  disabled?: boolean;
}
/** Campo de texto de uma linha. */
export interface InputProps extends FieldBase { placeholder?: string; type?: string; value?: string; }
/** Campo de texto multilinha. */
export interface TextareaProps extends FieldBase { placeholder?: string; rows?: number; value?: string; }
/** Seletor estilizado sobre o <select> nativo. */
export interface SelectProps extends FieldBase {
  options: Array<string | { value: string; label: string }>;
  value?: string;
}

/** Caixa de seleção. */
export interface CheckboxProps { label?: string; checked?: boolean; defaultChecked?: boolean; disabled?: boolean; }
/** Botão de rádio (use dentro de um grupo com o mesmo name). */
export interface RadioProps { label?: string; name?: string; checked?: boolean; defaultChecked?: boolean; disabled?: boolean; }
/** Interruptor ligado/desligado. */
export interface SwitchProps { label?: string; checked?: boolean; onChange?: (next: boolean) => void; disabled?: boolean; }

/** Etiqueta curta de status ou categoria. */
export interface BadgeProps {
  variant?: "solid" | "outline" | "muted";
  icon?: ReactNode;
  children?: ReactNode;
}

/** Cápsula seletora (padrão Sicredi): repouso contorno, ativo preenchido em lima. */
export interface FilterPillProps {
  selected?: boolean;
  onChange?: (next: boolean) => void;
  children?: ReactNode;
}

/** Abas em cápsula. */
export interface TabsProps {
  items: Array<string | { value: string; label: string }>;
  value?: string;
  onChange?: (value: string) => void;
}

/** Cartão de conteúdo sobre superfície. Eyebrow lima opcional, como nos callouts do case. */
export interface CardProps {
  /** Rótulo curto em lima, caixa alta (ex.: "Período e fonte"). */
  eyebrow?: string;
  title?: string;
  /** Cor do título: ivory (padrão) ou accent (lima). */
  titleTone?: "ivory" | "accent";
  /** Faixa lima no topo. */
  strip?: boolean;
  footer?: ReactNode;
  children?: ReactNode;
}

/** Barra de meta: pares rótulo + valor numa linha (papel, período, plataforma, escopo). */
export interface SpecBarProps {
  items: Array<{ label: string; value: string }>;
}

/** Cartão de fluxo: título e blocos empilhados; um bloco pode ficar ativo em lima. */
export interface StepStackProps {
  title?: string;
  titleTone?: "ivory" | "accent";
  /** Cada item é um rótulo ou { label, active }. */
  items: Array<string | { label: string; active?: boolean }>;
  /** Mostra a seta entre os blocos. Padrão: true. */
  connectors?: boolean;
}

/** Linha do tempo horizontal do case (Roadmap: Mês 01/02/03) com pontos, progresso e chips. */
export interface StepperStep {
  /** Rótulo do ponto (padrão: "Mês 0N"). */
  eyebrow?: string;
  title?: string;
  description?: string;
  /** Chips de etapa, ligados por seta. */
  items?: string[];
}
export interface StepperProps {
  steps: StepperStep[];
  /** Índice ativo; os anteriores ficam completos e a linha preenche até ele. */
  active?: number;
  onSelect?: (index: number) => void;
}

/** Card de projeto da home: arte com mockups atrás, eyebrow, índice, título, métrica e CTA. */
export interface CaseCardProps {
  href?: string;
  /** Rótulo em caixa alta (ex.: "Pesquisa & experiência web"). */
  focus?: string;
  /** Número do índice (ex.: "01"). */
  index?: string;
  title?: ReactNode;
  /** Métrica em destaque (ex.: "+260 mil"). */
  metric?: string;
  /** Legenda da métrica. */
  metricLabel?: string;
  /** Texto do CTA. Padrão: "Conhecer o projeto". */
  cta?: string;
  /** Mockups a mostrar na arte (PhoneMockup, BrowserMockup...). */
  media?: ReactNode;
  /** Cor de fundo da arte (ex.: paleta do case). */
  artBg?: string;
  artInk?: string;
}

/** Mockup de celular Android único: status bar (hora, sino, sinal, wifi, bateria), raio do token. */
export interface PhoneMockupProps {
  /** Imagem da tela. */
  src?: string;
  alt?: string;
  /** Alternativa a src: conteúdo próprio da tela. */
  children?: ReactNode;
}

/** Mockup de navegador Mac/Safari escuro, conteúdo 16:9. */
export interface BrowserMockupProps {
  /** Texto da barra de endereço. */
  label?: string;
  src?: string;
  alt?: string;
  children?: ReactNode;
}

/** Header do site: flutuante no topo ou fixado (pinned); compact = mobile. */
export interface SiteHeaderProps {
  /** true aplica o estado fixado (cápsula destacada, surface + blur + sombra). */
  pinned?: boolean;
  /** true usa a versão mobile (gatilho + painel). */
  compact?: boolean;
  /** Abre o painel mobile. */
  open?: boolean;
  onToggle?: () => void;
  items?: Array<{ label: string; href: string; current?: boolean }>;
  /** Ação à direita (padrão: Button "Baixar currículo"). */
  cta?: ReactNode;
  homeHref?: string;
}

/** Footer do site: marca + chamada, colunas de links, copyright. */
export interface SiteFooterProps {
  headline?: string;
  columns?: Array<{ title: string; links: Array<{ label: string; href: string; external?: boolean }> }>;
  copyright?: string;
  homeHref?: string;
}

/** "Pergunte à Mari": launcher + painel, reescrito com tokens do DS. */
export interface AskMariModalProps {
  open?: boolean;
  /** Mostra o launcher mesmo fechado. */
  visible?: boolean;
  wide?: boolean;
  topics?: string[];
  topic?: number;
  questions?: string[];
  value?: string;
  /** Imagem do launcher (memoji); sem ela, usa o sinal ✳. */
  avatar?: string;
  onOpen?: () => void;
  onClose?: () => void;
  onToggleWide?: () => void;
  onTopic?: (index: number) => void;
  onAsk?: (question: string) => void;
  onChange?: (e: unknown) => void;
  onSend?: () => void;
  /** Histórico da conversa; sem ele, mostra a tela de boas-vindas. */
  children?: ReactNode;
}

/** Avatar circular com imagem ou iniciais. */
export interface AvatarProps {
  src?: string;
  name?: string;
  initials?: string;
  size?: "sm" | "md" | "lg";
}
