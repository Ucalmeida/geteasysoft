export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
        <a href="#" className="font-heading text-lg font-800 tracking-tight">
          get<span className="text-primary">easy</span>soft
        </a>
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} GetEasySoft. Todos os direitos
          reservados.
        </p>
      </div>
    </footer>
  );
}
