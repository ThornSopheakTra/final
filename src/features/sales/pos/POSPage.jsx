import { useEffect, useState } from 'react';
import Button from '../../../components/common/Button';
import Input from '../../../components/common/Input';
import Loading from '../../../components/common/Loading';
import { useCart } from '../../../context/CartContext';
import { useToast } from '../../../context/ToastContext';
import { productService } from '../../../services/productService';
import { transactionService } from '../../../services/salesService';
import { PAYMENT_METHODS, VAT_RATE } from '../../../utils/constants';
import { formatCurrency } from '../../../utils/formatCurrency';

export default function POSPage() {
  const { items, addItem, setQty, clear, subtotal } = useCart();
  const toast = useToast();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [method, setMethod] = useState(PAYMENT_METHODS[0]);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      productService.list({ search, limit: 48 })
        .then((res) => setProducts(res.data ?? []))
        .catch((err) => toast.error(err.userMessage))
        .finally(() => setLoading(false));
    }, 250);
    return () => clearTimeout(timer);
  }, [search, toast]);

  const tax = subtotal * VAT_RATE;
  const total = subtotal + tax;

  const checkout = async () => {
    setPaying(true);
    try {
      await transactionService.create({
        items: items.map((i) => ({ productId: i.id, quantity: i.qty, price: i.price })),
        paymentMethod: method,
        subtotal,
        tax,
        total,
      });
      toast.success('Sale completed.');
      clear();
    } catch (err) {
      toast.error(err.userMessage || 'The sale could not be saved.');
    } finally {
      setPaying(false);
    }
  };

  return (
    <section>
      <header className="page-head"><h1>Point of sale</h1></header>
      <div className="pos">
        <div>
          <Input label="Search products" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Name or SKU" />
          {loading ? <Loading /> : (
            <div className="pos-grid">
              {products.map((p) => (
                <button key={p.id} className="tile" disabled={p.stock <= 0} onClick={() => addItem(p)}>
                  <span className="tile-name">{p.name}</span>
                  <span className="tile-price">{formatCurrency(p.price)}</span>
                  <span className="tile-stock">{p.stock > 0 ? `${p.stock} in stock` : 'Out of stock'}</span>
                </button>
              ))}
              {products.length === 0 && <p className="receipt-empty">No products match this search.</p>}
            </div>
          )}
        </div>

        <aside className="receipt">
          <h2>Current sale</h2>
          {items.length === 0 ? (
            <p className="receipt-empty">Select a product to start a sale.</p>
          ) : (
            <ul className="receipt-lines">
              {items.map((i) => (
                <li key={i.id} className="receipt-line">
                  <span>{i.name}</span>
                  <span>{formatCurrency(i.price * i.qty)}</span>
                  <span className="qty">
                    <button onClick={() => setQty(i.id, i.qty - 1)} aria-label={`Remove one ${i.name}`}>−</button>
                    {i.qty}
                    <button onClick={() => setQty(i.id, i.qty + 1)} aria-label={`Add one ${i.name}`}>+</button>
                  </span>
                </li>
              ))}
            </ul>
          )}
          <div className="receipt-sum">
            <div><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
            <div><span>VAT ({VAT_RATE * 100}%)</span><span>{formatCurrency(tax)}</span></div>
            <div className="receipt-total"><span>Total</span><span>{formatCurrency(total)}</span></div>
          </div>
          <div className="pay">
            {PAYMENT_METHODS.map((m) => (
              <Button key={m} variant={m === method ? 'primary' : 'ghost'} aria-pressed={m === method} onClick={() => setMethod(m)}>{m}</Button>
            ))}
          </div>
          <Button className="btn-block" disabled={items.length === 0} loading={paying} onClick={checkout}>
            Charge {formatCurrency(total)}
          </Button>
          {items.length > 0 && <Button variant="ghost" className="btn-block btn-gap" onClick={clear}>Clear sale</Button>}
        </aside>
      </div>
    </section>
  );
}
