"use client";

import AppLayout from '@/components/layout/AppLayout';
import { useUser } from '@/hooks/useUser';
import { 
  Calendar, 
  Users, 
  Briefcase, 
  TrendingUp,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  Plus
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, loading } = useUser();

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </AppLayout>
    );
  }

  // Dados de exemplo (serão substituídos por dados reais do Supabase)
  const stats = [
    {
      name: 'Agendamentos Hoje',
      value: '12',
      change: '+8%',
      changeType: 'increase',
      icon: Calendar,
      color: 'bg-blue-500',
    },
    {
      name: 'Clientes Ativos',
      value: '248',
      change: '+12%',
      changeType: 'increase',
      icon: Users,
      color: 'bg-green-500',
    },
    {
      name: 'Receita Mensal',
      value: '€3,240',
      change: '+23%',
      changeType: 'increase',
      icon: TrendingUp,
      color: 'bg-purple-500',
    },
    {
      name: 'Taxa de Ocupação',
      value: '78%',
      change: '-3%',
      changeType: 'decrease',
      icon: Briefcase,
      color: 'bg-orange-500',
    },
  ];

  const recentAppointments = [
    {
      id: 1,
      client: 'Maria Silva',
      service: 'Corte de Cabelo',
      time: '10:00',
      status: 'confirmed',
      staff: 'João Santos',
    },
    {
      id: 2,
      client: 'Pedro Costa',
      service: 'Barba',
      time: '11:30',
      status: 'scheduled',
      staff: 'Ana Oliveira',
    },
    {
      id: 3,
      client: 'Sofia Rodrigues',
      service: 'Coloração',
      time: '14:00',
      status: 'confirmed',
      staff: 'João Santos',
    },
    {
      id: 4,
      client: 'Carlos Mendes',
      service: 'Corte + Barba',
      time: '15:30',
      status: 'scheduled',
      staff: 'Ana Oliveira',
    },
  ];

  const statusConfig = {
    confirmed: { label: 'Confirmado', icon: CheckCircle2, color: 'text-green-600 bg-green-50' },
    scheduled: { label: 'Agendado', icon: Clock, color: 'text-blue-600 bg-blue-50' },
    cancelled: { label: 'Cancelado', icon: XCircle, color: 'text-red-600 bg-red-50' },
    completed: { label: 'Concluído', icon: CheckCircle2, color: 'text-gray-600 bg-gray-50' },
  };

  return (
    <AppLayout>
      <div className="py-6 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Bem-vindo, {user?.full_name || 'Utilizador'}! 👋
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Aqui está um resumo do seu negócio hoje
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.name}
                className="bg-white overflow-hidden rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-600 truncate">
                        {stat.name}
                      </p>
                      <p className="mt-2 text-3xl font-bold text-gray-900">
                        {stat.value}
                      </p>
                    </div>
                    <div className={`${stat.color} p-3 rounded-lg`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-sm">
                    {stat.changeType === 'increase' ? (
                      <ArrowUpRight className="h-4 w-4 text-green-600 mr-1" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-600 mr-1" />
                    )}
                    <span className={stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'}>
                      {stat.change}
                    </span>
                    <span className="text-gray-500 ml-2">vs. mês anterior</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Ações Rápidas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/dashboard/appointments/new"
              className="flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Plus className="h-5 w-5 mr-2" />
              Novo Agendamento
            </Link>
            <Link
              href="/dashboard/clients/new"
              className="flex items-center justify-center px-4 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
            >
              <Plus className="h-5 w-5 mr-2" />
              Novo Cliente
            </Link>
            <Link
              href="/dashboard/services"
              className="flex items-center justify-center px-4 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
            >
              <Briefcase className="h-5 w-5 mr-2" />
              Gerir Serviços
            </Link>
            <Link
              href="/dashboard/reports"
              className="flex items-center justify-center px-4 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
            >
              <TrendingUp className="h-5 w-5 mr-2" />
              Ver Relatórios
            </Link>
          </div>
        </div>

        {/* Recent Appointments */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-6 py-5 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Agendamentos de Hoje
              </h2>
              <Link
                href="/dashboard/appointments"
                className="text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                Ver todos
              </Link>
            </div>
          </div>
          <div className="divide-y divide-gray-200">
            {recentAppointments.length > 0 ? (
              recentAppointments.map((appointment) => {
                const StatusIcon = statusConfig[appointment.status as keyof typeof statusConfig].icon;
                const statusColor = statusConfig[appointment.status as keyof typeof statusConfig].color;
                const statusLabel = statusConfig[appointment.status as keyof typeof statusConfig].label;

                return (
                  <div
                    key={appointment.id}
                    className="px-6 py-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 flex-1 min-w-0">
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold">
                            {appointment.client[0]}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {appointment.client}
                          </p>
                          <p className="text-sm text-gray-500 truncate">
                            {appointment.service} • {appointment.staff}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 ml-4">
                        <div className="text-right">
                          <p className="text-sm font-medium text-gray-900">
                            {appointment.time}
                          </p>
                          <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor} mt-1`}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {statusLabel}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="px-6 py-12 text-center">
                <AlertCircle className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">
                  Nenhum agendamento
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Não há agendamentos para hoje.
                </p>
                <div className="mt-6">
                  <Link
                    href="/dashboard/appointments/new"
                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Criar Agendamento
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
