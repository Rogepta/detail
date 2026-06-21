export function Footer() {
  return (
    <footer className="py-7">
      <div className="max-w-xl mx-auto px-8 flex justify-between items-center font-mono text-xs text-mute">
        <span>© DETAIL.AUTO — STUDIO</span>
        <span>САНКТ-ПЕТЕРБУРГ</span>
        <span className="flex items-center gap-1.5">
          сделано с{' '}
          <span style={{color: 'var(--accent)'}}>♥</span>
          {' '}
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
  );
}
