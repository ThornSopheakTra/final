import { useEffect, useState } from 'react';
import Table from '../../../components/common/Table';
import Pagination from '../../../components/common/Pagination';
import Loading from '../../../components/common/Loading';
import { useToast } from '../../../context/ToastContext';
import { transactionService } from '../../../services/salesService';
import { PAGE_SIZE } from '../../../utils/constants';
import { formatCurrency } from '../../../utils/formatCurrency';
import { formatDate } from '../../../utils/formatDate';

const columns = [
  { key: 'reference', label: 'Receipt' },
  { key: 'createdAt', label: 'Date', render: (r) => formatDate(r.createdAt, true) },
  { key: 'cashier', label: 'Cashier', render: (r) => r.cashier?.name ?? '—' },
  { key: 'paymentMethod', label: 'Payment' },
  { key: 'total', label: 'Total', align: 'right', render: (r) => formatCurrency(r.total) },
];

export default function TransactionsPage() {
  const toast = useToast();
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    transactionService.list({ page, limit: PAGE_SIZE })
      .then((res) => { if (active) { setRows(res.data ?? []); setTotal(res.total ?? 0); } })
      .catch((err) => toast.error(err.userMessage))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [page, toast]);

  return (
    <section>
      <header className="page-head"><h1>Transactions</h1><p>Completed sales across all registers.</p></header>
      {loading ? <Loading /> : <Table columns={columns} rows={rows} />}
      <Pagination page={page} total={total} pageSize={PAGE_SIZE} onChange={setPage} />
    </section>
  );
}
