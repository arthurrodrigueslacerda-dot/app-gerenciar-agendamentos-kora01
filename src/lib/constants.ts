// Planos e preços
export const PLANS = {
  FREE: {
    id: 'free',
    name: 'Básico',
    price: 0,
    currency: '€',
    features: [
      'Marcações ilimitadas',
      'Marcações online',
      'Perfil público de marcações',
      'Lista básica de clientes',
      'Confirmação por e-mail',
      'Lembretes na app',
      'Intervalos entre compromissos',
    ],
  },
  PRO: {
    id: 'pro',
    name: 'Pro',
    price: 20,
    currency: '€',
    additionalUserPrice: 4,
    features: [
      'Tudo do plano Básico',
      'Histórico ilimitado de clientes',
      'Lembretes ilimitados por SMS',
      'Fila de espera e memos',
      'Widget de marcação para sites',
      'Campanhas por SMS',
      'Filtros avançados',
      'Listas de permissões e proibições',
      'Compromissos recorrentes',
      'Gestão de recursos',
      'Colaboradores ilimitados',
      'Histórico de alterações',
      'Campos personalizados',
      'Dados analíticos e relatórios',
    ],
  },
} as const;

// Preço de SMS
export const SMS_PRICE = 0.05;

// Idiomas suportados
export const SUPPORTED_LANGUAGES = [
  { code: 'pt-PT', name: 'Português (Portugal)', flag: '🇵🇹' },
  { code: 'pt-BR', name: 'Português (Brasil)', flag: '🇧🇷' },
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'nl', name: 'Nederlands', flag: '🇳🇱' },
  { code: 'sv', name: 'Svenska', flag: '🇸🇪' },
  { code: 'pl', name: 'Polski', flag: '🇵🇱' },
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'zh', name: '简体中文', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'bn', name: 'বাংলা', flag: '🇧🇩' },
  { code: 'ur', name: 'اردو', flag: '🇵🇰' },
  { code: 'id', name: 'Bahasa Indonesia', flag: '🇮🇩' },
  { code: 'sw', name: 'Kiswahili', flag: '🇰🇪' },
  { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'th', name: 'ไทย', flag: '🇹🇭' },
] as const;

// Moedas suportadas
export const SUPPORTED_CURRENCIES = [
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'BRL', symbol: 'R$', name: 'Brazilian Real' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham' },
  { code: 'TRY', symbol: '₺', name: 'Turkish Lira' },
] as const;

// Tipos de negócio
export const BUSINESS_TYPES_INFO = {
  hair_salon: { icon: '💇', name: 'Cabeleireiro' },
  barber: { icon: '✂️', name: 'Barbearia' },
  beauty: { icon: '💄', name: 'Estética' },
  nails: { icon: '💅', name: 'Pés e Unhas' },
  tattoo: { icon: '🎨', name: 'Tatuagens' },
  tanning: { icon: '☀️', name: 'Solários' },
  massage: { icon: '💆', name: 'Massagens' },
  medical: { icon: '🏥', name: 'Medicina' },
  osteopathy: { icon: '🦴', name: 'Osteopatia' },
  physiotherapy: { icon: '🏃', name: 'Fisioterapia' },
  podiatry: { icon: '🦶', name: 'Podologia' },
  dental: { icon: '🦷', name: 'Dentistas' },
  psychology: { icon: '🧠', name: 'Psicologia' },
  training: { icon: '🎯', name: 'Treino' },
  consulting: { icon: '💼', name: 'Consultoria' },
  photography: { icon: '📸', name: 'Fotografia' },
  legal: { icon: '⚖️', name: 'Direito' },
  government: { icon: '🏛️', name: 'Governo' },
  automotive: { icon: '🚗', name: 'Automóvel' },
  cycling: { icon: '🚴', name: 'Ciclismo' },
  repair: { icon: '🔧', name: 'Reparação' },
  cleaning: { icon: '🧹', name: 'Limpeza' },
  pets: { icon: '🐾', name: 'Animais' },
  golf: { icon: '⛳', name: 'Golfe' },
  fitness: { icon: '💪', name: 'Fitness' },
  entertainment: { icon: '🎭', name: 'Entretenimento' },
  venues: { icon: '🏢', name: 'Espaços' },
  other: { icon: '📋', name: 'Outros Serviços' },
} as const;

// Status de agendamento
export const APPOINTMENT_STATUS_INFO = {
  scheduled: { label: 'Agendado', color: 'bg-blue-100 text-blue-800' },
  confirmed: { label: 'Confirmado', color: 'bg-green-100 text-green-800' },
  completed: { label: 'Concluído', color: 'bg-gray-100 text-gray-800' },
  cancelled: { label: 'Cancelado', color: 'bg-red-100 text-red-800' },
  no_show: { label: 'Não Compareceu', color: 'bg-orange-100 text-orange-800' },
} as const;

// Roles de usuário
export const USER_ROLES_INFO = {
  super_admin: { label: 'Super Admin', color: 'bg-purple-100 text-purple-800' },
  company_admin: { label: 'Administrador', color: 'bg-blue-100 text-blue-800' },
  staff: { label: 'Colaborador', color: 'bg-green-100 text-green-800' },
  client: { label: 'Cliente', color: 'bg-gray-100 text-gray-800' },
} as const;

// Navegação do dashboard
export const DASHBOARD_NAV_ITEMS = [
  { href: '/dashboard', label: 'Visão Geral', icon: 'LayoutDashboard' },
  { href: '/dashboard/appointments', label: 'Agendamentos', icon: 'Calendar' },
  { href: '/dashboard/clients', label: 'Clientes', icon: 'Users' },
  { href: '/dashboard/services', label: 'Serviços', icon: 'Briefcase' },
  { href: '/dashboard/staff', label: 'Equipe', icon: 'UserCog' },
  { href: '/dashboard/reports', label: 'Relatórios', icon: 'BarChart3' },
  { href: '/dashboard/settings', label: 'Configurações', icon: 'Settings' },
] as const;

// Navegação do super admin
export const ADMIN_NAV_ITEMS = [
  { href: '/admin', label: 'Painel Admin', icon: 'Shield' },
  { href: '/admin/companies', label: 'Empresas', icon: 'Building2' },
  { href: '/admin/users', label: 'Utilizadores', icon: 'Users' },
  { href: '/admin/plans', label: 'Planos', icon: 'CreditCard' },
  { href: '/admin/analytics', label: 'Análises Globais', icon: 'TrendingUp' },
  { href: '/admin/settings', label: 'Configurações Globais', icon: 'Settings' },
] as const;
