import type { FormData } from "../page";

interface InvoiceTemplateProps {
  data: FormData;
}

export function InvoiceTemplate({ data }: InvoiceTemplateProps) {
  const subtotal = data.items.reduce((acc, item) => acc + item.quantity * item.price, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <div className="p-8 font-sans text-sm bg-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: data.accentColor }}>INVOICE</h1>
          <p className="text-muted-foreground">{data.invoiceNumber}</p>
        </div>
        <div className="text-right">
          <h2 className="text-lg font-semibold">{data.fromName || "Your Company"}</h2>
          <p className="text-muted-foreground whitespace-pre-line">{data.fromAddress || "123 Main St\nAnytown, USA 12345"}</p>
        </div>
      </div>

      <div className="mb-8">
        <p className="text-muted-foreground">Bill To:</p>
        <h3 className="text-lg font-semibold">{data.toName || "Client Company"}</h3>
        <p className="text-muted-foreground whitespace-pre-line">{data.toAddress || "456 Oak Ave\nClientville, USA 67890"}</p>
      </div>

      <table className="w-full mb-8">
        <thead>
          <tr className="border-b" style={{ borderColor: data.accentColor }}>
            <th className="text-left p-2 font-semibold" style={{ color: data.accentColor }}>Description</th>
            <th className="text-right p-2 font-semibold" style={{ color: data.accentColor }}>Quantity</th>
            <th className="text-right p-2 font-semibold" style={{ color: data.accentColor }}>Unit Price</th>
            <th className="text-right p-2 font-semibold" style={{ color: data.accentColor }}>Total</th>
          </tr>
        </thead>
        <tbody>
          {data.items.map((item, index) => (
            <tr key={index} className="border-b">
              <td className="p-2">{item.description}</td>
              <td className="text-right p-2">{item.quantity}</td>
              <td className="text-right p-2">${item.price.toFixed(2)}</td>
              <td className="text-right p-2">${(item.quantity * item.price).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-end">
        <div className="w-1/2">
          <div className="flex justify-between mb-2">
            <span className="text-muted-foreground">Subtotal:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="text-muted-foreground">Tax (10%):</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
            <span>Total:</span>
            <span style={{ color: data.accentColor }}>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="mt-16 text-center text-xs text-muted-foreground">
        <p>Thank you for your business!</p>
        <p>Payment is due within 30 days.</p>
      </div>
    </div>
  );
}
