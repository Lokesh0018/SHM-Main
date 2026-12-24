import { useEffect, useState } from 'react';
import { isRouteErrorResponse, useNavigate, useRouteError } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ChevronDown, Home, RefreshCw, WifiOff } from 'lucide-react';

const RELOAD_FLAG = 'shm:chunk-reload';

// Stale chunk after a deploy / dev-server restart: a hard reload fetches fresh modules
function isChunkLoadError(error: unknown) {
  const message = error instanceof Error ? error.message : String(error ?? '');
  return /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module|ChunkLoadError/i.test(message);
}

function describeError(error: unknown) {
  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      return {
        code: '404',
        title: 'Page not found',
        message: "The page you're looking for doesn't exist or has been moved.",
      };
    }
    return {
      code: String(error.status),
      title: error.statusText || 'Request failed',
      message: typeof error.data === 'string' ? error.data : 'The server could not complete this request.',
    };
  }

  if (isChunkLoadError(error)) {
    return {
      code: 'Update',
      title: 'A newer version is available',
      message: 'Part of this page could not be loaded, usually because the site was just updated. Reloading will fix it.',
    };
  }

  return {
    code: 'Error',
    title: 'Something went wrong',
    message: 'An unexpected error interrupted this page. Try reloading, or head back to the homepage.',
  };
}

export function ErrorPage() {
  const error = useRouteError();
  const navigate = useNavigate();
  const [isReloading, setIsReloading] = useState(false);
  const chunkError = isChunkLoadError(error);
  const { code, title, message } = describeError(error);

  const details =
    error instanceof Error
      ? error.stack || error.message
      : isRouteErrorResponse(error)
        ? `${error.status} ${error.statusText}`
        : String(error);

  // Recover from a stale chunk automatically, but at most once per 10s to avoid reload loops
  useEffect(() => {
    if (!chunkError) return;
    try {
      const lastReload = Number(sessionStorage.getItem(RELOAD_FLAG) || 0);
      if (Date.now() - lastReload > 10_000) {
        sessionStorage.setItem(RELOAD_FLAG, String(Date.now()));
        window.location.reload();
      }
    } catch {
      // Storage unavailable (private mode) — fall back to the manual reload button
    }
  }, [chunkError]);

  const handleReload = () => {
    setIsReloading(true);
    try {
      sessionStorage.removeItem(RELOAD_FLAG);
    } catch {
      // ignore
    }
    window.location.reload();
  };

  // Error screens must never be indexed as a page's content
  useEffect(() => {
    document.title = `${title} | SHM Technologies`;
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.appendChild(robots);
    return () => robots.remove();
  }, [title]);

  const Icon = chunkError ? WifiOff : AlertTriangle;

  return (
    <main
      role="alert"
      className="relative min-h-screen overflow-hidden bg-background text-text-primary font-sans flex flex-col"
    >
      {/* Ambient brand glow + grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[320px] w-[320px] rounded-full bg-navy/10 blur-[100px] dark:bg-[#06B6D4]/10" />
        <div
          className="absolute inset-0 opacity-[0.35] dark:opacity-[0.12]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(11,37,69,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,37,69,0.06) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          }}
        />
      </div>

      <header className="relative z-10 px-4 sm:px-8 pt-6">
        <a href="/" className="inline-flex items-center gap-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan">
          <img src="/logo-384.webp?v=2" width={384} height={370} alt="SHM Technologies home" className="h-9 w-auto" />
        </a>
      </header>

      <section className="relative z-10 flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-xl text-center">
          <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-surface shadow-[0_10px_30px_-5px_rgba(0,168,232,0.25)]">
            <Icon className="h-7 w-7 text-accent-cyan" strokeWidth={1.75} aria-hidden />
          </div>

          <p className="mb-3 font-space-grotesk text-xs font-semibold uppercase tracking-[0.3em] text-accent-cyan">
            {code}
          </p>
          <h1 className="font-space-grotesk text-3xl sm:text-5xl font-bold tracking-tight text-text-primary">
            {title}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-text-secondary">
            {message}
          </p>

          <div className="mt-10 flex flex-col-reverse items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/'))}
              className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-border bg-surface px-6 text-xs font-bold uppercase tracking-wider text-text-primary transition-colors duration-200 hover:border-accent-cyan hover:text-accent-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/50"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Go back
            </button>
            <a
              href="/"
              className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-border bg-surface px-6 text-xs font-bold uppercase tracking-wider text-text-primary transition-colors duration-200 hover:border-accent-cyan hover:text-accent-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/50"
            >
              <Home className="h-4 w-4" aria-hidden />
              Homepage
            </a>
            <button
              type="button"
              onClick={handleReload}
              disabled={isReloading}
              className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-navy bg-navy px-6 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-colors duration-200 hover:border-brand hover:bg-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/50 disabled:cursor-wait disabled:opacity-70 dark:border-brand dark:bg-brand dark:text-[#040914]"
            >
              <RefreshCw className={`h-4 w-4 ${isReloading ? 'motion-safe:animate-spin' : ''}`} aria-hidden />
              {isReloading ? 'Reloading…' : 'Reload page'}
            </button>
          </div>

          {import.meta.env.DEV && (
            <details className="group mt-12 overflow-hidden rounded-xl border border-border bg-surface-glass text-left backdrop-blur">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-text-muted transition-colors duration-200 hover:text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-cyan/50">
                Developer details
                <ChevronDown className="h-4 w-4 transition-transform duration-200 group-open:rotate-180" aria-hidden />
              </summary>
              <pre className="max-h-64 overflow-auto border-t border-border px-4 py-3 font-mono text-xs leading-relaxed whitespace-pre-wrap break-words text-text-secondary">
                {details}
              </pre>
            </details>
          )}
        </div>
      </section>

      <footer className="relative z-10 px-4 pb-6 text-center text-xs text-text-muted">
        If this keeps happening, please{' '}
        <a href="/contact" className="font-semibold text-accent-cyan underline-offset-4 hover:underline">
          contact us
        </a>
        .
      </footer>
    </main>
  );
}
