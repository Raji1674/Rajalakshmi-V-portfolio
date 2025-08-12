export default function Footer() {
  return (
    <footer className="border-t py-8">
      <div className="container text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Rajalakshmi V · Built with love and modern web tech.
      </div>
    </footer>
  );
}
