import { useEffect, useState } from 'react';
import Table from '../../../components/common/Table';
import Pagination from '../../../components/common/Pagination';
import Loading from '../../../components/common/Loading';
import { useToast } from '../../../context/ToastContext';
import { adjustmentService } from '../../../services/inventoryService';
import { PAGE_SIZE } from '../../../utils/constants';
import { formatDate } from '../../../utils/formatDate';

const columns = [
  { key: 'createdAt', label: 'Date', render: (r) => formatDate(r.createdAt, true) },
  { key: 'product', label: 'Product', render: (r) => r.product?.name ?? '—' },
  { key: 'quantity', label: 'Change', align: 'right' },
  { key: 'reason', label: 'Reason' },
  { key: 'user', label: 'Recorded by', render: (r) => r.user?.name ?? '—' },
];

export default function StockAdjustmentsPage() {
  const toast = useToast();
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    adjustmentService.list({ page, limit: PAGE_SIZE })
      .then((res) => { if (active) { setRows(res.data ?? []); setTotal(res.total ?? 0); } })
      .catch((err) => toast.error(err.userMessage))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [page, toast]);

  return (
    <section>
      <header className="page-head"><h1>Stock adjustments</h1><p>Manual corrections to stock counts.</p></header>
      {loading ? <Loading /> : <Table columns={columns} rows={rows} />}
      <Pagination page={page} total={total} pageSize={PAGE_SIZE} onChange={setPage} />
    </section>
  );
}
