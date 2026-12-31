import { Suspense } from "react";
import { CurrentYear } from "./current-year";
import BuyerRedirect from './buyer-redirect';
const books = [
  {
    number: "01",
    category: "ORIGINAL URDU PUBLICATION",
    title: "TAQAT",
    subtitle: "The Art of Understanding Power",
    description:
      "An exploration of power, human behaviour, influence and the principles that shape everyday decisions.",
    label: "FEATURED EDITION",
    cover: "cover-one",
  },
  {
    number: "02",
    category: "CLASSIC LITERATURE",
    title: "THE PRINCE",
    subtitle: "Niccolò Machiavelli",
    description:
      "A timeless exploration of political philosophy, leadership, strategy and the nature of power.",
    label: "CLASSIC COLLECTION",
    cover: "cover-two",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f6f3ed] text-[#17231f]">
<BuyerRedirect />
      {/* Announcement */}
      <div className="bg-[#14251f] px-4 py-2 text-center text-[10px] tracking-[0.22em] text-[#d9c49a]">
        A NEW PERSPECTIVE ON KNOWLEDGE & CULTURE
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#ded9ce] bg-[#f6f3ed]/95 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">
          <a href="#" className="leading-none">
            <span className="block font-serif text-2xl font-bold tracking-[0.12em] text-[#14251f]">
              VELNORA
            </span>
            <span className="mt-1 block text-[9px] tracking-[0.42em] text-[#9c8050]">
              CORPORATION
            </span>
          </a>

          <div className="hidden items-center gap-9 text-[11px] font-medium uppercase tracking-[0.16em] md:flex">
            <a href="#home" className="transition hover:text-[#a1824e]">Home</a>
            <a href="#about" className="transition hover:text-[#a1824e]">Our Philosophy</a>
            <a href="#collection" className="transition hover:text-[#a1824e]">Publications</a><a href='/affiliate' className='transition hover:text-[#a1824e]'>Affiliate</a>
            <a href="#contact" className="transition hover:text-[#a1824e]">Contact</a>
          </div>

          <a
            href='/checkout'
            className="border border-[#14251f] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] transition hover:bg-[#14251f] hover:text-white"
          >
            Buy Now
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden bg-[#14251f]">
        <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full border border-[#d9c49a]/10" />
        <div className="absolute -right-12 -top-12 h-[340px] w-[340px] rounded-full border border-[#d9c49a]/10" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 md:grid-cols-2 md:py-32 lg:px-12">
          <div>
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-[#c7aa75]" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#c7aa75]">
                The World of Ideas
              </span>
            </div>

            <h1 className="max-w-2xl font-serif text-5xl leading-[1.13] tracking-tight text-[#f6f3ed] md:text-6xl lg:text-7xl">
              Knowledge is the beginning of{" "}
              <span className="italic text-[#d5bc8d]">influence.</span>
            </h1>

            <p className="mt-8 max-w-lg text-sm leading-8 text-[#d1d4ca]/75">
              Discover thoughtful publications, timeless literature and
              perspectives that challenge the way you see the world.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5"><a href='/checkout' style={{ color: '#ffffff' }} className='rounded bg-green-700 px-8 py-4 text-sm font-bold uppercase'>Buy Now - Rs. 150</a>
              <a
                href="#collection"
                className="bg-[#d5bc8d] px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#14251f] transition hover:bg-[#ead9b7]"
              >
                Discover Our Collection
              </a>
              <a
                href="#about"
                className="text-[10px] uppercase tracking-[0.2em] text-[#f6f3ed] transition hover:text-[#d5bc8d]"
              >
                Our Philosophy ↗
              </a>
            </div>
          </div>

          {/* Editorial visual */}
          <div className="relative mx-auto flex w-full max-w-md items-center justify-center py-8">
            <div className="absolute h-72 w-72 rounded-full border border-[#d5bc8d]/20 md:h-96 md:w-96" />
            <div className="absolute h-60 w-60 rounded-full border border-[#d5bc8d]/10 md:h-80 md:w-80" />

            <div className="relative w-64 -rotate-6 border border-[#d5bc8d]/50 bg-[#24392f] p-3 shadow-2xl md:w-72">
              <div className="flex aspect-[3/4] flex-col items-center justify-between border border-[#d5bc8d]/40 px-5 py-8 text-center">
                <span className="text-[9px] tracking-[0.4em] text-[#d5bc8d]">
                  VELNORA EDITIONS
                </span>
                <div>
                  <span className="font-serif text-5xl text-[#e6d6b5]">V.</span>
                  <div className="mx-auto mt-5 h-px w-12 bg-[#d5bc8d]" />
                  <p className="mt-5 font-serif text-2xl text-[#f6f3ed]">
                    The Art of
                    <br />
                    Knowledge
                  </p>
                </div>
                <span className="text-[8px] tracking-[0.35em] text-[#d5bc8d]">
                  IDEAS • CULTURE • WISDOM
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-24 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9c8050]">
            Our Philosophy
          </span>
          <h2 className="mt-6 font-serif text-4xl leading-tight text-[#14251f] md:text-5xl">
            Beyond reading.
            <br />
            <span className="italic text-[#9c8050]">Towards understanding.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#66716b]">
            At Velnora, we believe that meaningful ideas have the power to
            transform perspectives. Our purpose is to bring together
            literature, knowledge and thoughtful publishing in one considered
            experience.
          </p>
        </div>

        <div className="mt-16 grid gap-5 border-t border-[#ded9ce] pt-10 sm:grid-cols-3">
          {[
            ["01", "Knowledge", "Ideas worth exploring."],
            ["02", "Perspective", "Think beyond the ordinary."],
            ["03", "Legacy", "Timeless ideas, lasting value."],
          ].map(([number, title, description]) => (
            <div key={number} className="py-5">
              <span className="text-xs tracking-[0.2em] text-[#a1824e]">{number}</span>
              <h3 className="mt-5 font-serif text-2xl">{title}</h3>
              <p className="mt-3 text-sm text-[#788078]">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Publications */}
      <section id="collection" className="bg-[#ebe7dd] px-6 py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9c8050]">
                The Library
              </span>
              <h2 className="mt-5 font-serif text-4xl text-[#14251f] md:text-5xl">
                Selected Publications
              </h2>
              <p className="mt-4 text-sm text-[#68736b]">
                Ideas selected to inspire a different way of thinking.
              </p>
            </div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#8d7955]">
              Velnora Editions — 2026
            </span>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {books.map((book) => (
              <article
                key={book.number}
                className="group grid gap-7 border border-[#d7d0c2] bg-[#f6f3ed] p-6 sm:grid-cols-[0.85fr_1.15fr] sm:items-center sm:p-8"
              >
                <div
                  className={`flex aspect-[3/4] items-center justify-center p-5 shadow-xl ${
                    book.cover === "cover-one"
                      ? "bg-[#293d32]"
                      : "bg-[#202b3c]"
                  }`}
                >
                  <div className="flex h-full w-full flex-col items-center justify-between border border-[#d5bc8d]/60 p-5 text-center">
                    <span className="text-[8px] tracking-[0.3em] text-[#d5bc8d]">
                      VELNORA EDITIONS
                    </span>
                    <div>
                      <div className="font-serif text-3xl text-[#e8d8b8]">
                        {book.title}
                      </div>
                      <div className="mx-auto mt-4 h-px w-10 bg-[#d5bc8d]" />
                      <p className="mt-4 font-serif text-xs italic text-[#e8d8b8]/80">
                        {book.subtitle}
                      </p>
                    </div>
                    <span className="text-[8px] tracking-[0.25em] text-[#d5bc8d]">
                      {book.number} / VELNORA
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-[9px] font-semibold tracking-[0.2em] text-[#9c8050]">
                    {book.label}
                  </span>
                  <p className="mt-4 text-[9px] uppercase tracking-[0.16em] text-[#82867e]">
                    {book.category}
                  </p>
                  <h3 className="mt-4 font-serif text-3xl text-[#14251f]">
                    {book.title}
                  </h3>
                  <p className="mt-2 font-serif text-sm italic text-[#9c8050]">
                    {book.subtitle}
                  </p>
                  <p className="mt-5 text-xs leading-7 text-[#69736b]">
                    {book.description}
                  </p>
                  <a
                   href={`/books/${book.title.toLowerCase().replace(" ", "-")}`}
                    className="mt-7 inline-block border-b border-[#a1824e] pb-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#14251f] transition hover:text-[#9c8050]"
                  >
                  View Book Details ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing statement */}
      <section className="bg-[#14251f] px-6 py-24 text-center">
        <span className="text-[10px] tracking-[0.3em] text-[#d5bc8d]">
          THE VELNORA PERSPECTIVE
        </span>
        <h2 className="mx-auto mt-7 max-w-3xl font-serif text-4xl leading-tight text-[#f6f3ed] md:text-5xl">
          Great ideas deserve
          <span className="italic text-[#d5bc8d]"> a lasting place.</span>
        </h2>
        <a
          href="#collection"
          className="mt-9 inline-block border border-[#d5bc8d] px-8 py-4 text-[10px] uppercase tracking-[0.2em] text-[#d5bc8d] transition hover:bg-[#d5bc8d] hover:text-[#14251f]"
        >
          Explore Velnora
        </a>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-[#101d19] px-6 py-12 text-[#f6f3ed] lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="font-serif text-2xl font-bold tracking-[0.12em]">
              VELNORA
            </div>
            <div className="mt-1 text-[9px] tracking-[0.4em] text-[#d5bc8d]">
              CORPORATION
            </div>
            <p className="mt-5 text-xs text-[#aeb6ac]">
              Knowledge. Strategy. Growth.
            </p>
          </div>
          <div className="text-xs leading-7 text-[#aeb6ac]">
            <p>Digital Publishing & Literature</p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-7xl border-t border-[#ffffff]/10 pt-6 text-[9px] tracking-[0.12em] text-[#aeb6ac]">
         © <Suspense fallback="2026"><CurrentYear /></Suspense> VELNORA CORPORATION. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </main>
  );
}
