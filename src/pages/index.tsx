import { useState } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../lib/supabaseClient';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      alert(error.message);
      return;
    }
    const user = data.user;
    // Try to read profile role
    const { data: profile, error: pErr } = await supabase.from('profiles').select('role').eq('id', user!.id).single();
    const role = profile?.role;
    // If role is pt or email is admin email, go to dashboard
    if (role === 'pt' || email.toLowerCase() === 'rlcoaching.geral@gmail.com') {
      router.push('/dashboard');
      return;
    }
    // otherwise find cliente id and go to cliente page
    const { data: cliente } = await supabase.from('clientes').select('id').eq('user_id', user!.id).single();
    const clienteId = cliente?.id || user!.id;
    router.push(`/cliente/${clienteId}`);
  };

  return (
    <div className="container">
      <h1>RL Fit Pro</h1>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button onClick={handleLogin}>Entrar</button>
      <p style={{marginTop:12}}>Se és cliente, cria conta ou pede ao PT para te convidar.</p>
    </div>
  );
}
