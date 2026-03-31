import { CheckCircle, Download, X, User, Calendar, DollarSign, Tag } from 'lucide-react';
import { useMemo } from 'react';

const PaymentReceipt = ({ user, plan, onNext }) => {
  const transactionId = useMemo(() => `TRX-${Math.random().toString(36).substr(2, 9).toUpperCase()}`, []);
  const date = useMemo(() => new Date().toLocaleDateString('en-US', { 
    year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' 
  }), []);

  const downloadReceipt = () => {
    const content = `
******************************************
        FLEX GYM MANAGEMENT SYSTEM
          OFFICIAL PAYMENT RECEIPT
******************************************

RECEIPT DETAILS:
------------------------------------------
Transaction ID: ${transactionId}
Date: ${date}

USER INFORMATION:
------------------------------------------
Customer Name: ${user.name}
Customer Email: ${user.email}

MEMBERSHIP DETAILS:
------------------------------------------
Plan Purchased: ${plan.name}
Duration: ${plan.durationMonths} Months
Total Amount: ₹${plan.price}

STATUS: SUCCESSFUL
------------------------------------------

Thank you for joining FLEX GYM!
Elevate your fitness journey with us.

******************************************
    `;
    const element = document.createElement("a");
    const file = new Blob([content], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `FlexGym_Receipt_${transactionId}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="receipt-modal-overlay">
      <div className="receipt-modal card animate-fade-in">
        <div className="receipt-header text-center mb-4">
          <div className="success-icon-container">
            <CheckCircle className="text-primary success-icon" size={64} />
          </div>
          <h2 className="text-primary">PAYMENT <span className="text-white">SUCCESSFUL</span></h2>
          <p className="text-muted">Your membership is now active!</p>
        </div>

        <div className="receipt-content card p-4 mb-4">
          <div className="gym-brand text-center mb-4">
             <h3 style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '2px'}}>FLEX<span className="text-primary">GYM</span></h3>
             <p style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Official Membership Receipt</p>
          </div>

          <div className="receipt-details">
            <div className="receipt-row">
              <span className="label"><User size={14} /> Customer:</span>
              <span className="value">{user.name}</span>
            </div>
            <div className="receipt-row">
              <span className="label"><Calendar size={14} /> Date:</span>
              <span className="value">{date}</span>
            </div>
             <div className="receipt-row">
              <span className="label"><Tag size={14} /> Plan:</span>
              <span className="value">{plan.name}</span>
            </div>
            <hr className="divider" />
            <div className="receipt-row total">
              <span className="label"><DollarSign size={14} /> Amount Paid:</span>
              <span className="value text-primary">₹{plan.price}</span>
            </div>
            <div className="receipt-row sub-value">
              <span className="label">Transaction ID:</span>
              <span className="value">{transactionId}</span>
            </div>
          </div>
        </div>

        <div className="button-group" style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-outline w-100" onClick={downloadReceipt} style={{ display: 'flex', gap: '0.5rem' }}>
            <Download size={18} /> Download Slip
          </button>
          <button className="btn btn-primary w-100" onClick={onNext}>
            Get My Recipe
          </button>
        </div>
      </div>

      <style>{`
        .receipt-modal-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1002;
          padding: 1rem;
        }
        .receipt-modal {
          width: 100%;
          max-width: 480px;
          background: #16161d;
          padding: 3rem;
          position: relative;
        }
        .success-icon-container {
           margin-bottom: 1.5rem;
           display: flex; justify-content: center;
        }
        .receipt-content {
          background: #ffffff;
          color: #000000;
          border-radius: 4px;
          position: relative;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }
        .receipt-content h3, .receipt-content .label, .receipt-content .value {
          color: #1a1a1a;
        }
        .receipt-content .text-primary {
          color: var(--primary-color) !important;
        }
        .receipt-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
          font-size: 0.95rem;
        }
        .receipt-row.total {
          margin-top: 1rem;
          font-weight: 800;
          font-size: 1.1rem;
        }
        .receipt-row.sub-value {
          font-size: 0.75rem;
          color: #666;
          margin-top: 0.5rem;
        }
        .receipt-row .label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #666;
        }
        .divider {
          border: none;
          border-top: 1px dashed #ccc;
          margin: 1rem 0;
        }
      `}</style>
    </div>
  );
};

export default PaymentReceipt;
