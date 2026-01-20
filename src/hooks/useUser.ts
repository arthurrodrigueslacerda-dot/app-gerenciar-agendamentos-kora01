"use client";

import { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';
import type { User } from '@/lib/types';

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;

    async function loadUser() {
      try {
        setLoading(true);
        setError(null);

        // Se Supabase não está configurado, não tentar carregar usuário
        if (!isSupabaseConfigured) {
          if (mounted) {
            setUser(null);
            setLoading(false);
          }
          return;
        }

        // Pegar sessão atual
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        
        if (sessionError) throw sessionError;
        
        if (!session) {
          if (mounted) {
            setUser(null);
            setLoading(false);
          }
          return;
        }

        // Buscar dados completos do usuário
        const { data: userData, error: userError } = await supabase
          .from('users')
          .select('*')
          .eq('id', session.user.id)
          .single();

        if (userError) throw userError;

        if (mounted) {
          setUser(userData);
        }
      } catch (err) {
        console.error('Error loading user:', err);
        if (mounted) {
          setError(err instanceof Error ? err : new Error('Failed to load user'));
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadUser();

    // Escutar mudanças de autenticação apenas se Supabase está configurado
    if (isSupabaseConfigured) {
      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session) {
          loadUser();
        } else {
          setUser(null);
          setLoading(false);
        }
      });

      return () => {
        mounted = false;
        subscription.unsubscribe();
      };
    }

    return () => {
      mounted = false;
    };
  }, []);

  const signOut = async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    setUser(null);
  };

  return {
    user,
    loading,
    error,
    signOut,
    isAuthenticated: !!user,
    isSuperAdmin: user?.role === 'super_admin',
    isCompanyAdmin: user?.role === 'company_admin',
    isStaff: user?.role === 'staff',
    isClient: user?.role === 'client',
    isSupabaseConfigured,
  };
}
