import Image from "next/image";
import Whatsapp from "./whatsapp";

const Card = ({ src, href }) => {
  return (
    <div className="flex flex-row gap-2 my-4">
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
          <span className="underline text-green-500">
            hh.loumassine@labinno.ch
          </span>{" "}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            className="bi bi-envelope inline"
            viewBox="0 0 16 16"
          >
            <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z" />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default Card;
