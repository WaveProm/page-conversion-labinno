import Image from "next/image";

const Card = ({ src }) => {
  return (
    <div className="flex flex-row gap-2">
      <Image
        src={src}
        alt="Miniature"
        width={120}
        height={120}
        className="rounded-full w-22 h-22 object-cover border border-gray-200"
      />
      <div className="flex flex-col justify-center gap-1 translate-y-1">
        <p className="font-medium">Hanane Loumassine | LABINNO</p>
        <a href="tel:0796589638">
          <span className="underline text-blue-700"> 079 658 96 38 </span>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            className="bi bi-phone inline mb-1"
            viewBox="0 0 16 16"
          >
            <path d="M11 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zM5 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2z" />
            <path d="M8 14a1 1 0 1 0 0-2 1 1 0 0 0 0 2" />
          </svg>
        </a>
        <a className="-translate-y-1" href="mailto:hh.loumassine@labinno.ch">
          <span className="underline text-blue-700">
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
