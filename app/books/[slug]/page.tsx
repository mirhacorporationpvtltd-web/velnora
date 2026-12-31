import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

const books = [
  {
    slug: "taqat",
    category: "ORIGINAL URDU PUBLICATION",
    title: "TAQAT",
    subtitle: "The Art of Understanding Power",
    description:
      "An exploration of power, human behaviour, influence and the principles that shape everyday decisions.",
    color: "bg-[#293d32]",
  },
  {
    slug: "the-prince",
    category: "CLASSIC LITERATURE",
    title: "THE PRINCE",
    subtitle: "Niccolò Machiavelli",
    description:
      "A timeless exploration of political philosophy, leadership, strategy and the nature of power.",
    color: "bg-[#202b3c]",
  },
];

export function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}

async function BookDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const book = books.find((item) => item.slug === slug);

  if (!book) notFound();

  return (
    <div className="mx-auto grid max-w-5xl items-center gap-14 px-6 py-20 md:grid-cols-2">
      <div className={`mx-auto flex aspect-[3/4] w-full max-w-sm p-6 shadow-2xl ${book.color}`}>
        <div className="flex w-full flex-col items-center justify-center border border-[#d5bc8d]/60 p-6 text-center">
          <p className="font-serif text-4xl text-[#e8d8b8]">{book.title}</p>
          <div className="my-5 h-px w-12 bg-[#d5bc8d]" />
          <p className="font-serif text-sm italic text-[#e8d8b8]">{book.subtitle}</p>
        </div>
      </div>

      <div>
        <p className="text-[10px] tracking-[0.3em] text-[#9c8050]">{book.category}</p>
        <h1 className="mt-5 font-serif text-5xl text-[#14251f]">{book.title}</h1>
        <p className="mt-3 font-serif italic text-[#9c8050]">{book.subtitle}</p>
        <p className="mt-7 text-sm leading-8 text-[#66716b]">{book.description}</p>
        <p className="mt-8 text-sm text-[#66716b]">
          Sold only as a bundle: TAQAT + THE PRINCE
        </p>
        <p className="mt-2 font-serif text-3xl text-[#9c8050]">Rs. 150</p>
        <Link
          href="/cart"
style={{ color: '#ffffff' }}
          className="mt-6 inline-block bg-[#14251f] px-7 py-4 text-[10px] uppercase tracking-[0.2em] text-white"
        >
          View Bundle in Cart
        </Link>
      </div>
    </div>
  );
}

export default function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <main className="min-h-screen bg-[#f6f3ed] text-[#17231f]">
      <header className="flex items-center justify-between border-b border-[#ded9ce] px-6 py-5 lg:px-12">
        <Link href="/" className="font-serif text-2xl font-bold tracking-[0.12em]">
          VELNORA
        </Link>
        <Link href="/#collection" className="text-[10px] uppercase tracking-[0.2em]">
          ← All Publications
        </Link>
      </header>

      <Suspense fallback={<p className="p-20 text-center">Loading...</p>}>
        <BookDetails params={params} />
      </Suspense>
    </main>
  );
}