import { X, CreditCard, ShieldCheck } from 'lucide-react';

const PaymentModal = ({ plan, onConfirm, onCancel }) => {
  return (
    <div className="payment-modal-overlay">
      <div className="payment-modal card animate-fade-in">
        <button className="close-btn" onClick={onCancel}><X size={20} /></button>
        
        <div className="text-center mb-4">
          <h2 className="text-primary">SECURE <span className="text-white">PAYMENT</span></h2>
          <p className="text-muted">Complete your purchase for the {plan.name} plan</p>
        </div>

        <div className="order-summary mb-4">
          <div className="flex-between">
            <span>Membership Plan:</span>
            <strong>{plan.name}</strong>
          </div>
          <div className="flex-between">
            <span>Duration:</span>
            <strong>{plan.durationMonths} Months</strong>
          </div>
          <div className="flex-between total">
            <span>Total Amount:</span>
            <strong className="text-primary">₹{plan.price}</strong>
          </div>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onConfirm(); }}>
          <div className="input-group">
            <label>Card Number</label>
            <div className="input-with-icon">
              <CreditCard size={18} className="input-icon" />
              <input type="text" placeholder="xxxx xxxx xxxx xxxx" required maxLength="19" />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="input-group">
              <label>Expiry Date</label>
              <input type="text" placeholder="MM/YY" required maxLength="5" />
            </div>
            <div className="input-group">
              <label>CVV</label>
              <input type="password" placeholder="***" required maxLength="3" />
            </div>
          </div>

          <div className="secure-badge mb-4">
            <ShieldCheck size={16} className="text-primary mr-1" />
            <span>Secure 256-bit SSL Encrypted Payment</span>
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Pay Now ₹{plan.price}
          </button>
        </form>
      </div>

      <style>{`
        .payment-modal-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1rem;
        }
        .payment-modal {
          width: 100%;
          max-width: 450px;
          background: #16161d;
          padding: 2.5rem;
          position: relative;
        }
        .close-btn {
          position: absolute;
          top: 1rem; right: 1rem;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
        }
        .order-summary {
          background: rgba(255,255,255,0.03);
          padding: 1.5rem;
          border-radius: 8px;
          border: 1px solid var(--border-color);
        }
        .flex-between {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.5rem;
        }
        .total {
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border-color);
          font-size: 1.1rem;
        }
        .input-with-icon {
          position: relative;
        }
        .input-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }
        .input-with-icon input {
          padding-left: 3rem;
        }
        .secure-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .mr-1 { margin-right: 0.25rem; }
      `}</style>
    </div>
  );
};

export default PaymentModal;
