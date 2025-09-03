export default function GoogleSticker() {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <span key={i}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 260 245"
        className="w-5 h-auto mb-0.5"
        fill="#FBBC05"
      >
        <path d="m56,237 74-228 74,228L10,96h240" />
      </svg>
    </span>
  ));
  return (
    <div className="flex flex-col py-6">
      <div className="flex flex-row gap-4">
        <img
          src="/google.svg"
          className="w-[136px] h-auto"
          alt="google logo"
        ></img>
        <img className="w-[136px] h-auto" src="/10ans.svg" alt="+ 10 ans"></img>
      </div>

      <div className="flex flex-row items-center font-medium text-[1.1rem]">
        <span className="mr-2">5.0</span>
        {stars}
      </div>
      {/*      <p className="italic font-extralight mt-1">
        Ingénieurs | Architectes | Direction de travaux
      </p>*/}
    </div>
  );
}
