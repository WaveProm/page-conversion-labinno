import Link from "next/link";

const Footer = () => {
  const year = () => new Date().getFullYear();
  return (
    <footer
      className="
        w-full
        flex flex-col
        items-start justify-start
        gap-2
        mb-12
        py-8 px-8 pt-12
        lg:pl-24 lg:pt-14
      text-gray-500
      bg-[#F6F9FC]
      "
    >
      <p className="font-medium">
        LABINNO
        <span className="font-extralight italic">
          {" "}
          Ingénieurs | Architectes | Direction de travaux
        </span>
      </p>
      <small>Technologie & savoir-être au service de la construction</small>
      <a href="tel:+41796589638" className="link-underline">
        079 658 96 38
      </a>

      <small>
        © {year()} LABINNO | <Link href="/mlpc">Mentions & Politique</Link>
      </small>
    </footer>
  );
};
export default Footer;
