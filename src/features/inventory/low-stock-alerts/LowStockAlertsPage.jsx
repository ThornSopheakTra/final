import { useEffect, useState } from 'react';
import Table from '../../../components/common/Table';
import Pagination from '../../../components/common/Pagination';
import Loading from '../../../components/common/Loading';
import { useToast } from '../../../context/ToastContext';
import { lowStockService } from '../../../services/inventoryService';
import { PAGE_SIZE } from '../../../utils/constants';

const columns = [
  { key: 'product', label: 'Product', render: (r) => r.product?.name ?? r.name },
  { key: 'branch', label: 'Branch', render: (r) => r.branch?.name ?? '—' },
  { key: 'quantity', label: 'On hand', align: 'right' },
  { key: 'reorderLevel', label: 'Reorder level', align: 'right' },
];

export default function LowStockAlertsPage() {
  const toast = useToast();
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    lowStockService.list({ page, limit: PAGE_SIZE })
      .then((res) => { if (active) { setRows(res.data ?? []); setTotal(res.total ?? 0); } })
      .catch((err) => toast.error(err.userMessage))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [page, toast]);

  return (
    <section>
      <header className="page-head"><h1>Low-stock alerts</h1><p>Products at or below their reorder level.</p></header>
      {loading ? <Loading /> : <Table columns={columns} rows={rows} />}
      <Pagination page={page} total={total} pageSize={PAGE_SIZE} onChange={setPage} />
    </section>
  );
}
