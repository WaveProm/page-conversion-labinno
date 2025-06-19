import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full text-gray-400">
      <div className="h-auto flex items-start justify-start py-8 px-8 pt-12 lg:pl-24 lg:pt-14">
        <div className="w-full lg:max-w-[55%] text-sm space-y-2">
          <p>
            LABINNO | Ingénieurs <span className="text-[#d2ba86]">&</span>{" "}
            Architectes
          </p>
          <p>
            <a
              href="tel:+41796589638"
              className="relative text-[#d2ba86] no-underline after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#d2ba86] after:transition-all after:duration-300 hover:after:w-full"
            >
              +41 79 658 96 38
            </a>
          </p>

          <small className="block text-xs text-gray-400 mt-4">
            © {new Date().getFullYear()} LABINNO |{" "}
            <Link
              href="/mlpc"
              className="relative text-[#d2ba86] no-underline after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#d2ba86] after:transition-all after:duration-300 hover:after:w-full"
            >
              Mentions & Politique
            </Link>
          </small>
        </div>
      </div>
    </footer>
  );
}
