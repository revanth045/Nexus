export function Footer() {
  return (
    <footer className="bg-background border-t border-white/5 py-12">
      <div className="container mx-auto px-6 text-center text-muted-foreground text-sm flex flex-col items-center gap-4">
        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
          <div className="w-3 h-3 bg-primary rounded-full" />
        </div>
        <p>© {new Date().getFullYear()} Nexus Engineering. All rights reserved.</p>
      </div>
    </footer>
  );
}
