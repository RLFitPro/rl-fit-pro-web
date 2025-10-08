import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import Navbar from '../components/Navbar';

export default function Dashboard() {
  const [clientes, setClientes] = useState<any[]>([]);
  const [planos, setPlanos] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const { data: c } = await supabase.from('clientes').select('*').order('created_at', { ascending: false });
      setClientes(c || []);
      const { data: p } = await supabase.from('planos').select('*').order('created_at', { ascending: false });
      setPlanos(p || []);
    })();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container">
        <h2>Dashboard — RL Coaching</h2>
        <section>
          <h3>Clientes</h3>
          {clientes.map(cl => (
            <div key={cl.id} className="card">
              <strong>{cl.nome}</strong><br/>{cl.email}
            </div>
          ))}
        </section>
        <section>
          <h3>Planos</h3>
          {planos.map(pl => (
            <div key={pl.id} className="card">
              <strong>{pl.nome}</strong>
              <p>{pl.descricao}</p>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
