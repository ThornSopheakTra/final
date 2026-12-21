import { useEffect, useState } from 'react';
import Button from '../../../components/common/Button';
import Input from '../../../components/common/Input';
import Loading from '../../../components/common/Loading';
import Modal from '../../../components/common/Modal';
import Pagination from '../../../components/common/Pagination';
import Table from '../../../components/common/Table';
import { useToast } from '../../../context/ToastContext';
import { productService } from '../../../services/productService';
import { PAGE_SIZE } from '../../../utils/constants';
import { formatCurrency } from '../../../utils/formatCurrency';

const EMPTY = { sku: '', name: '', price: '', stock: '' };

const columns = [
  { key: 'sku', label: 'SKU' },
  { key: 'name', label: 'Name' },
  { key: 'category', label: 'Category', render: (r) => r.category?.name ?? '—' },
  { key: 'price', label: 'Price', align: 'right', render: (r) => formatCurrency(r.price) },
  { key: 'stock', label: 'In stock', align: 'right' },
];

export default function ProductsPage() {
  const toast = useToast();
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [reload, setReload] = useState(0);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    productService.list({ page, limit: PAGE_SIZE })
      .then((res) => { if (active) { setRows(res.data ?? []); setTotal(res.total ?? 0); } })
      .catch((err) => toast.error(err.userMessage))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [page, reload, toast]);

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await productService.create({ ...form, price: Number(form.price), stock: Number(form.stock) });
      toast.success('Product added.');
      setOpen(false);
      setForm(EMPTY);
      setReload((n) => n + 1);
    } catch (err) {
      toast.error(err.userMessage || 'The product could not be saved.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section>
      <header className="page-head page-head-row">
        <div><h1>Products</h1><p>Items available for sale.</p></div>
        <Button onClick={() => setOpen(true)}>Add product</Button>
      </header>
      {loading ? <Loading /> : <Table columns={columns} rows={rows} />}
      <Pagination page={page} total={total} pageSize={PAGE_SIZE} onChange={setPage} />

      <Modal
        open={open}
        title="Add product"
        onClose={() => setOpen(false)}
        footer={(
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" form="product-form" loading={saving}>Save product</Button>
          </>
        )}
      >
        <form id="product-form" onSubmit={save}>
          <Input label="SKU" name="sku" value={form.sku} onChange={change} required />
          <Input label="Name" name="name" value={form.name} onChange={change} required />
          <Input label="Price" name="price" type="number" min="0" step="0.01" value={form.price} onChange={change} required />
          <Input label="Opening stock" name="stock" type="number" min="0" step="1" value={form.stock} onChange={change} required />
        </form>
      </Modal>
    </section>
  );
}
