import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full border-t bg-background py-6 md:py-12">
      <div className="container flex flex-col items-center justify-between gap-4 md:h-16 md:flex-row px-4 md:px-6">
        <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
          &copy; {new Date().getFullYear()} StyleHub. Hak Cipta Dilindungi.
        </p>
        <div className="flex gap-4 text-sm text-muted-foreground">
          <Link href="#" className="hover:underline">Syarat & Ketentuan</Link>
          <Link href="#" className="hover:underline">Kebijakan Privasi</Link>
          <Link href="#" className="hover:underline">Hubungi Kami</Link>
        </div>
      </div>
    </footer>
  );
}
