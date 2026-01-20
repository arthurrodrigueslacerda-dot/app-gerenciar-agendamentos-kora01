'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, Users, Zap, Globe, Shield, TrendingUp, Star, ArrowRight, AlertCircle, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { useUser } from '@/hooks/useUser';

export default function LandingPage() {
  const router = useRouter();
  const { user, loading, isSupabaseConfigured } = useUser();

  // Redirecionar usuários autenticados para o dashboard
  useEffect(() => {
    if (!loading && user && isSupabaseConfigured) {
      router.push('/dashboard');
    }
  }, [user, loading, isSupabaseConfigured, router]);

  // Mostrar loading enquanto verifica autenticação
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-800 to-gray-600 flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Clock className="w-8 h-8 text-white" />
          </div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  // Se usuário está autenticado, não mostrar landing page (vai redirecionar)
  if (user && isSupabaseConfigured) {
    return null;
  }

  // Se Supabase não está configurado, mostrar banner de aviso
  const showSupabaseWarning = !isSupabaseConfigured;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Banner de Aviso Supabase */}
      {showSupabaseWarning && (
        <div className="bg-orange-500 text-white">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm">Configuração Necessária</p>
                  <p className="text-sm opacity-90">
                    Configure o Supabase para ativar todas as funcionalidades do app
                  </p>
                </div>
              </div>
              <Button
                variant="secondary"
                size="sm"
                className="bg-white text-orange-600 hover:bg-orange-50"
                asChild
              >
                <a 
                  href="https://supabase.com/dashboard" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  Ir para Supabase
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-800 to-gray-600 flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Kora</h1>
              <p className="text-xs text-gray-600">Seu tempo no lugar certo</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-gray-600 hover:text-gray-900 transition">
              Funcionalidades
            </Link>
            <Link href="#pricing" className="text-gray-600 hover:text-gray-900 transition">
              Preços
            </Link>
            <Link href="#about" className="text-gray-600 hover:text-gray-900 transition">
              Sobre
            </Link>
          </nav>
          
          <div className="flex items-center gap-3">
            {isSupabaseConfigured ? (
              <>
                <Link href="/auth/login">
                  <Button variant="ghost" className="hidden sm:inline-flex">
                    Entrar
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button className="bg-gray-900 hover:bg-gray-800">
                    Começar Grátis
                  </Button>
                </Link>
              </>
            ) : (
              <Button 
                variant="outline" 
                size="sm"
                asChild
              >
                <a 
                  href="https://supabase.com/dashboard" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  Configurar Supabase
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-gray-700 text-sm mb-6">
            <Zap className="w-4 h-4" />
            <span>Sistema completo de agendamentos para o seu negócio</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Gerencie agendamentos com{' '}
            <span className="bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent">
              simplicidade
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Plataforma completa para salões, clínicas, barbearias e estúdios. 
            Agendamentos online, gestão de clientes e muito mais.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {isSupabaseConfigured ? (
              <>
                <Link href="/auth/register">
                  <Button size="lg" className="bg-gray-900 hover:bg-gray-800 text-lg px-8 gap-2">
                    Começar Grátis
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link href="#features">
                  <Button size="lg" variant="outline" className="text-lg px-8">
                    Ver Funcionalidades
                  </Button>
                </Link>
              </>
            ) : (
              <Button 
                size="lg" 
                className="bg-orange-500 hover:bg-orange-600 text-lg px-8 gap-2"
                asChild
              >
                <a 
                  href="https://supabase.com/dashboard" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  Configurar Supabase Primeiro
                  <ExternalLink className="w-5 h-5" />
                </a>
              </Button>
            )}
          </div>
          
          <p className="text-sm text-gray-500 mt-4">
            {isSupabaseConfigured 
              ? "Sem cartão de crédito • Configuração em 2 minutos • Suporte em português"
              : "Configure o Supabase para começar a usar o app"
            }
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tudo que você precisa
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ferramentas profissionais para gerenciar seu negócio de forma eficiente
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Calendar className="w-8 h-8" />}
              title="Agendamentos Online"
              description="Permita que seus clientes agendem 24/7 através do seu perfil público"
            />
            <FeatureCard
              icon={<Users className="w-8 h-8" />}
              title="Gestão de Clientes"
              description="Histórico completo, preferências e sistema de pontos de fidelidade"
            />
            <FeatureCard
              icon={<Clock className="w-8 h-8" />}
              title="Agenda Inteligente"
              description="Visualização diária, semanal e mensal com prevenção de conflitos"
            />
            <FeatureCard
              icon={<Globe className="w-8 h-8" />}
              title="Multi-idioma"
              description="Suporte para 23 idiomas, múltiplas moedas e fusos horários"
            />
            <FeatureCard
              icon={<Shield className="w-8 h-8" />}
              title="Seguro e Confiável"
              description="Seus dados protegidos com criptografia de nível empresarial"
            />
            <FeatureCard
              icon={<TrendingUp className="w-8 h-8" />}
              title="Relatórios e Análises"
              description="Acompanhe receita, agendamentos e desempenho da equipa"
            />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Planos simples e transparentes
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comece grátis e faça upgrade quando precisar de mais funcionalidades
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 hover:border-gray-300 transition">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Básico</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-gray-900">Grátis</span>
                </div>
                <p className="text-gray-600 mt-2">Para começar</p>
              </div>
              
              <ul className="space-y-3 mb-8">
                <Feature text="Marcações ilimitadas" />
                <Feature text="Marcações online" />
                <Feature text="Perfil público" />
                <Feature text="Lista básica de clientes" />
                <Feature text="Confirmação por e-mail" />
                <Feature text="Lembretes na app" />
              </ul>
              
              {isSupabaseConfigured ? (
                <Link href="/auth/register">
                  <Button variant="outline" className="w-full">
                    Começar Grátis
                  </Button>
                </Link>
              ) : (
                <Button variant="outline" className="w-full" disabled>
                  Configure Supabase Primeiro
                </Button>
              )}
            </div>
            
            {/* Pro Plan */}
            <div className="bg-gray-900 text-white rounded-2xl border-2 border-gray-900 p-8 relative hover:scale-105 transition-transform">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Star className="w-4 h-4" />
                  Mais Popular
                </span>
              </div>
              
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">PRO</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">20€</span>
                  <span className="text-gray-400">/mês + IVA</span>
                </div>
                <p className="text-gray-400 mt-2">+4€/mês por utilizador adicional</p>
              </div>
              
              <ul className="space-y-3 mb-8">
                <Feature text="Tudo do plano Básico" light />
                <Feature text="Histórico ilimitado" light />
                <Feature text="Lembretes por SMS" light />
                <Feature text="Fila de espera" light />
                <Feature text="Widget para sites" light />
                <Feature text="Campanhas por SMS" light />
                <Feature text="Relatórios avançados" light />
                <Feature text="Campos personalizados" light />
              </ul>
              
              {isSupabaseConfigured ? (
                <Link href="/auth/register">
                  <Button className="w-full bg-white text-gray-900 hover:bg-gray-100">
                    Começar Teste Grátis
                  </Button>
                </Link>
              ) : (
                <Button className="w-full bg-white/20 text-white cursor-not-allowed" disabled>
                  Configure Supabase Primeiro
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Pronto para começar?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Junte-se a milhares de negócios que já confiam no Kora
          </p>
          {isSupabaseConfigured ? (
            <Link href="/auth/register">
              <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100 text-lg px-8 gap-2">
                Criar Conta Grátis
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          ) : (
            <Button 
              size="lg" 
              className="bg-orange-500 hover:bg-orange-600 text-lg px-8 gap-2"
              asChild
            >
              <a 
                href="https://supabase.com/dashboard" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                Configurar Supabase
                <ExternalLink className="w-5 h-5" />
              </a>
            </Button>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-800 to-gray-600 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-gray-900">Kora</span>
              </div>
              <p className="text-sm text-gray-600">
                Seu tempo no lugar certo
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Produto</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="#features" className="hover:text-gray-900">Funcionalidades</Link></li>
                <li><Link href="#pricing" className="hover:text-gray-900">Preços</Link></li>
                <li><Link href="#" className="hover:text-gray-900">Segmentos</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="#" className="hover:text-gray-900">Sobre</Link></li>
                <li><Link href="#" className="hover:text-gray-900">Blog</Link></li>
                <li><Link href="#" className="hover:text-gray-900">Contacto</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="#" className="hover:text-gray-900">Privacidade</Link></li>
                <li><Link href="#" className="hover:text-gray-900">Termos</Link></li>
                <li><Link href="#" className="hover:text-gray-900">Cookies</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 text-center text-sm text-gray-600">
            <p>© 2024 Kora. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all">
      <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-gray-900 mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function Feature({ text, light = false }: { text: string; light?: boolean }) {
  return (
    <li className="flex items-center gap-2">
      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${light ? 'bg-white/20' : 'bg-gray-100'}`}>
        <svg className={`w-3 h-3 ${light ? 'text-white' : 'text-gray-900'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <span className={light ? 'text-gray-100' : 'text-gray-700'}>{text}</span>
    </li>
  );
}
