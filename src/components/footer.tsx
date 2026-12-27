import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-keetbox-border">
      <div className="flex w-full flex-col gap-4 px-4 py-8 text-sm text-keetbox-gray sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>© 2026 KEETBOX. Free cybersecurity learning for beginners.</p>
        <div className="flex gap-6">
          <Link href="/terms" className="hover:text-keetbox-black">
            Terms
          </Link>
          <Link href="/privacy" className="hover:text-keetbox-black">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}