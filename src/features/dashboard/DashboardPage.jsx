import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Loading from '../../components/common/Loading';
import { useToast } from '../../context/ToastContext';
import { reportService } from '../../services/reportService';
import { formatCurrency } from '../../utils/formatCurrency';

export default function DashboardPage() {
  const toast = useToast();
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportService.summary()
      .then(setData)
      .catch((err) => toast.error(err.userMessage))
      .finally(() => setLoading(false));
  }, [toast]);

  if (loading) return <Loading />;
  return (
    <section>
      <header className="page-head"><h1>Dashboard</h1><p>Figures for today across all branches.</p></header>
      <dl className="figures">
        <div><dt>Sales today</dt><dd>{formatCurrency(data.salesToday)}</dd></div>
        <div><dt>Transactions today</dt><dd>{data.transactionsToday ?? 0}</dd></div>
        <div><dt>Items low on stock</dt><dd>{data.lowStockCount ?? 0}</dd></div>
        <div><dt>Open shifts</dt><dd>{data.openShifts ?? 0}</dd></div>
      </dl>
      {data.lowStockCount > 0 && (
        <p className="note"><Link to="/inventory/low-stock-alerts">Review low-stock items</Link></p>
      )}
    </section>
  );
}
