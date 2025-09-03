const Ruban = () => {
  return (
    <div className="flex justify-center items-center w-screen h-10 text-white fixed bottom-0 z-20 bg-black">
      <p>
        Des questions ? Appelez-nous{" "}
        <span className="text-[#25d366]"> 24/7</span> au{" "}
        <a className="underline text-[#25d366]" href="tel:0796589638">
          079 658 96 38
        </a>
      </p>
    </div>
  );
};

export default Ruban;
