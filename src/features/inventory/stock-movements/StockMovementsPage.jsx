import { useEffect, useState } from 'react';
import Table from '../../../components/common/Table';
import Pagination from '../../../components/common/Pagination';
import Loading from '../../../components/common/Loading';
import { useToast } from '../../../context/ToastContext';
import { movementService } from '../../../services/inventoryService';
import { PAGE_SIZE } from '../../../utils/constants';
import { formatDate } from '../../../utils/formatDate';

const columns = [
  { key: 'createdAt', label: 'Date', render: (r) => formatDate(r.createdAt, true) },
  { key: 'product', label: 'Product', render: (r) => r.product?.name ?? '—' },
  { key: 'type', label: 'Type' },
  { key: 'quantity', label: 'Quantity', align: 'right' },
  { key: 'reference', label: 'Reference' },
];

export default function StockMovementsPage() {
  const toast = useToast();
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    movementService.list({ page, limit: PAGE_SIZE })
      .then((res) => { if (active) { setRows(res.data ?? []); setTotal(res.total ?? 0); } })
      .catch((err) => toast.error(err.userMessage))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [page, toast]);

  return (
    <section>
      <header className="page-head"><h1>Stock movements</h1><p>Every change in quantity, with its source.</p></header>
      {loading ? <Loading /> : <Table columns={columns} rows={rows} />}
      <Pagination page={page} total={total} pageSize={PAGE_SIZE} onChange={setPage} />
    </section>
  );
}
