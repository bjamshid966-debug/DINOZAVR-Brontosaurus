export default function Footer() {
  return (
    <footer className="px-5 sm:px-8 py-12 sm:py-16 border-t border-line">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="font-display text-lg text-bone">Brontosaurus</p>
          <p className="font-mono text-[11px] text-mist tracking-wide mt-1">
            Arxiv № BR-1879 · Sauropoda · Diplodocidae
          </p>
        </div>
        <p className="font-body text-xs text-bone-dim max-w-sm">
          Tasvirlar: Wikimedia Commons jamoat mulki arxivi (Charles R.
          Knight, 1897 va boshqa tarixiy manbalar).
        </p>
      </div>
    </footer>
  );
}
