import { useEffect, useState } from 'react';
import Table from '../../../components/common/Table';
import Pagination from '../../../components/common/Pagination';
import Loading from '../../../components/common/Loading';
import { useToast } from '../../../context/ToastContext';
import { promotionService } from '../../../services/productService';
import { PAGE_SIZE } from '../../../utils/constants';
import { formatCurrency } from '../../../utils/formatCurrency';
import { formatDate } from '../../../utils/formatDate';

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'value', label: 'Discount', render: (r) => (r.type === 'percent' ? r.value + '%' : formatCurrency(r.value)) },
  { key: 'startsAt', label: 'Starts', render: (r) => formatDate(r.startsAt) },
  { key: 'endsAt', label: 'Ends', render: (r) => formatDate(r.endsAt) },
  { key: 'active', label: 'Status', render: (r) => (r.active ? 'Active' : 'Inactive') },
];

export default function PromotionsPage() {
  const toast = useToast();
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    promotionService.list({ page, limit: PAGE_SIZE })
      .then((res) => { if (active) { setRows(res.data ?? []); setTotal(res.total ?? 0); } })
      .catch((err) => toast.error(err.userMessage))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [page, toast]);

  return (
    <section>
      <header className="page-head"><h1>Promotions</h1><p>Discounts that apply at the register.</p></header>
      {loading ? <Loading /> : <Table columns={columns} rows={rows} />}
      <Pagination page={page} total={total} pageSize={PAGE_SIZE} onChange={setPage} />
    </section>
  );
}
