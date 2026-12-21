import { useEffect, useState } from 'react';
import Table from '../../../components/common/Table';
import Pagination from '../../../components/common/Pagination';
import Loading from '../../../components/common/Loading';
import { useToast } from '../../../context/ToastContext';
import { stockOverviewService } from '../../../services/inventoryService';
import { PAGE_SIZE } from '../../../utils/constants';

const columns = [
  { key: 'sku', label: 'SKU' },
  { key: 'product', label: 'Product', render: (r) => r.product?.name ?? r.name },
  { key: 'branch', label: 'Branch', render: (r) => r.branch?.name ?? '—' },
  { key: 'quantity', label: 'On hand', align: 'right' },
  { key: 'reorderLevel', label: 'Reorder level', align: 'right' },
];

export default function StockOverviewPage() {
  const toast = useToast();
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    stockOverviewService.list({ page, limit: PAGE_SIZE })
      .then((res) => { if (active) { setRows(res.data ?? []); setTotal(res.total ?? 0); } })
      .catch((err) => toast.error(err.userMessage))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [page, toast]);

  return (
    <section>
      <header className="page-head"><h1>Stock overview</h1><p>Current quantity of each product by branch.</p></header>
      {loading ? <Loading /> : <Table columns={columns} rows={rows} />}
      <Pagination page={page} total={total} pageSize={PAGE_SIZE} onChange={setPage} />
    </section>
  );
}
