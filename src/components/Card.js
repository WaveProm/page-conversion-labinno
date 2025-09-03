import Image from "next/image";
import Whatsapp from "./whatsapp";

const Card = ({ src, href }) => {
  return (
    <div className="flex flex-row gap-4 lg:gap-6 my-4">
      <Image
        src={src}
        alt="Miniature"
        width={120}
        height={120}
        className="rounded-full w-22 h-22 object-cover border border-gray-200 lg:border-0"
      />
      <div className="flex flex-col justify-center gap-1 translate-y-1">
        <p className="font-medium">Hanane Loumassine | LABINNO</p>
        <Whatsapp
          number="41796589638"
          copy="Directement sur"
          text="Bonjour, j'ai une question par rapport à ..."
        />
        <a className="-translate-y-1" href={href}>
          hh.loumassine@labinno.ch{" "}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            className="bi bi-envelope inline mb-0.5"
            viewBox="0 0 16 16"
          >
            <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414zM0 4.697v7.104l5.803-3.558zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586zm3.436-.586L16 11.801V4.697z" />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default Card;
