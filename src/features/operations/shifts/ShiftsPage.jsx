import { useEffect, useState } from 'react';
import Table from '../../../components/common/Table';
import Pagination from '../../../components/common/Pagination';
import Loading from '../../../components/common/Loading';
import { useToast } from '../../../context/ToastContext';
import { shiftService } from '../../../services/operationsService';
import { PAGE_SIZE } from '../../../utils/constants';
import { formatCurrency } from '../../../utils/formatCurrency';
import { formatDate } from '../../../utils/formatDate';

const columns = [
  { key: 'employee', label: 'Employee', render: (r) => r.employee?.name ?? '—' },
  { key: 'branch', label: 'Branch', render: (r) => r.branch?.name ?? '—' },
  { key: 'openedAt', label: 'Opened', render: (r) => formatDate(r.openedAt, true) },
  { key: 'closedAt', label: 'Closed', render: (r) => (r.closedAt ? formatDate(r.closedAt, true) : 'Open') },
  { key: 'cashTotal', label: 'Cash counted', align: 'right', render: (r) => formatCurrency(r.cashTotal) },
];

export default function ShiftsPage() {
  const toast = useToast();
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    shiftService.list({ page, limit: PAGE_SIZE })
      .then((res) => { if (active) { setRows(res.data ?? []); setTotal(res.total ?? 0); } })
      .catch((err) => toast.error(err.userMessage))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [page, toast]);

  return (
    <section>
      <header className="page-head"><h1>Shifts</h1><p>Register sessions opened by staff.</p></header>
      {loading ? <Loading /> : <Table columns={columns} rows={rows} />}
      <Pagination page={page} total={total} pageSize={PAGE_SIZE} onChange={setPage} />
    </section>
  );
}
