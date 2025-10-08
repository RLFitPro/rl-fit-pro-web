import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { Line } from 'react-chartjs-2';
import Navbar from '../../components/Navbar';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function Progresso() {
  const router = useRouter();
  const { id } = router.query;
  const [chartData, setChartData] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    (async () => {
      const { data } = await supabase.from('registos')
        .select('data, count(id) as total')
        .eq('cliente_id', id)
        .group('data')
        .order('data', { ascending: true });
      const labels = data?.map((r:any)=> r.data);
      const values = data?.map((r:any)=> Number(r.total));
      setChartData({
        labels,
        datasets: [{ label: 'Registos', data: values, borderColor: 'green', backgroundColor: 'rgba(0,128,0,0.2)' }]
      });
    })();
  }, [id]);

  if (!chartData) return <div className="container">Carregando...</div>;
  return (
    <>
      <Navbar />
      <div className="container">
        <h2>Progresso</h2>
        <Line data={chartData} />
      </div>
    </>
  );
}
