import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full text-gray-400">
      <div className="h-auto flex items-start justify-start py-8 px-8 pt-12 lg:pl-24 lg:pt-14">
        <div className="w-full lg:max-w-[55%] text-sm space-y-2">
          <p>
            LABINNO | Ingénieurs <span className="text-[#d2ba86]">&</span>{" "}
            Architects
          </p>
          <p>
            <a
              href="tel:+41761234567"
              className="hover:underline text-[#d2ba86]"
            >
              +41 76 123 45 67
            </a>
          </p>
          <p>
            <a
              href="https://www.linkedin.com/company/labinno"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Suivez LABINNO sur{" "}
              <span className="text-[#d2ba86]">LinkedIn</span>
            </a>
          </p>

          <small className="block text-xs text-gray-400 mt-4">
            © {new Date().getFullYear()} LABINNO |{" "}
            <Link href="/mlpc" className="hover:underline">
              Mentions & Politique
            </Link>
          </small>
        </div>
      </div>
    </footer>
  );
}
