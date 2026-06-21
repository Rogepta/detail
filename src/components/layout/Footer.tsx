export function Footer() {
  return (
    <footer className="py-7">
      <div className="max-w-xl mx-auto px-8 flex flex-col items-center gap-2.5 min-[860px]:flex-row min-[860px]:justify-between font-mono text-xs text-mute">
        <span className="whitespace-nowrap">© Detail. Auto — STUDIO</span>
        <span className="whitespace-nowrap">САНКТ-ПЕТЕРБУРГ</span>
        <span className="flex items-center gap-1.5 whitespace-nowrap">
          сделано с <span style={{ color: 'var(--accent)' }}>♥</span>{' '}
          <a
            href="https://t.me/rogepta"
            target="_blank"
            rel="noopener noreferrer"
            className="text-mute hover:text-accent transition-colors duration-150"
          >
            @rogepta
          </a>
        </span>
      </div>
    </footer>
  )
}
