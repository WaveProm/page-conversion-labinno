const Ruban = () => {
  return (
    <div className="flex justify-center items-center w-screen h-10 text-white fixed bottom-0 z-20 bg-black">
      <p className="flex items-center gap-2">
        Des questions ?
        <span className="relative flex items-center gap-1">
          {/* LIVE */}
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25d366] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#25d366] backdrop-opacity-90"></span>
          </span>
          <span className="text-[#25d366]">24/7</span>
        </span>{" "}
        au{" "}
        <a className="underline text-[#25d366]" href="tel:0796589638">
          079 658 96 38
        </a>
      </p>
    </div>
  );
};

export default Ruban;
