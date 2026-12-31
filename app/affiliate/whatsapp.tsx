export default function WhatsAppCard() {
  return (
    <div className="mt-8 rounded-xl border-2 border-green-600 bg-green-50 p-5 text-center shadow-lg">
      <p className="text-lg font-bold">Velnora WhatsApp Channel</p>
      <p className="text-xs text-[#68736b]">WhatsApp par channel · whatsapp.com</p>
      <p dir="rtl" lang="ur" className="mt-4 text-lg leading-loose">
        یہ ہمارا واٹس ایپ چینل ہے۔ اسے ضرور جوائن کریں تاکہ آپ مزید کتابوں سے بھی فائدہ اٹھا سکیں۔
      </p>
      <a
        href="https://whatsapp.com/channel/0029VbA695B3gvWjRLzuN70s"
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: '#ffffff' }}
        className="mt-4 block rounded-full bg-green-700 px-6 py-3 font-bold"
      >
        View channel
      </a>
    </div>
  );
}