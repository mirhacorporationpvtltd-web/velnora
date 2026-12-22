import Link from 'next/link';

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-[#f6f3ed] px-6 py-16 text-[#17231f]">
      <div className="mx-auto max-w-2xl">
        <Link href="/cart" className="text-[10px] uppercase tracking-[0.2em]">
          ← Back to Cart
        </Link>
        <h1 className="mt-8 font-serif text-4xl">Checkout</h1>

        <div className="mt-8 border border-[#d7d0c2] p-8">
          <p className="text-sm text-[#68736b]">TAQAT + THE PRINCE</p>
          <p className="mt-3 font-serif text-3xl text-[#9c8050]">Total: Rs. 400</p>

          <h2 className="mt-8 font-serif text-xl">Payment method</h2>
          <p className="mt-4 border border-[#d7d0c2] p-4 text-sm">JazzCash (coming soon)</p>
          <p className="mt-3 border border-[#d7d0c2] p-4 text-sm">Easypaisa (coming soon)</p>

          <p className="mt-6 text-xs text-[#85877e]">
            Online payments are not open yet. Please do not send money.
          </p>
        </div>
      </div>
    </main>
  );
}