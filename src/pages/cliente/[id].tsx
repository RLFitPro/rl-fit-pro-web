import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import Navbar from '../../components/Navbar';

export default function ClientePage() {
  const router = useRouter();
  const { id } = router.query;
  const [planos, setPlanos] = useState<any[]>([]);

  useEffect(() => {
    if (!id) return;
    (async () => {
      const { data } = await supabase.from('planos').select('*, exercicios(*)').eq('cliente_id', id);
      setPlanos(data || []);
    })();
  }, [id]);

  return (
    <>
      <Navbar />
      <div className="container">
        <h2>Plano</h2>
        {planos.map(pl => (
          <div key={pl.id} className="card">
            <h3>{pl.nome}</h3>
            <p>{pl.descricao}</p>
            <h4>Exercícios</h4>
            {pl.exercicios?.map((ex:any)=>(
              <div key={ex.id} className="exercise">
                <strong>{ex.nome}</strong>
                <div>{ex.series} x {ex.repeticoes} • {ex.carga || '—'} • {ex.tempo_descanso || 0}s</div>
                {ex.video_url && <a href={ex.video_url} target="_blank" rel="noreferrer">Ver vídeo</a>}
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
