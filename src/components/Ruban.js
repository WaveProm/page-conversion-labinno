const Ruban = () => {
  return (
    <div className="flex justify-center items-center w-screen h-10 bg-[#d2ba86] fixed bottom-0 z-20 text-white">
      <p>
        Des questions ? Appelez-nous{" "}
        <span className="text-green-600"> 24/7</span> au{" "}
        <a className="underline text-blue-700" href="tel:0796589638">
          079 658 96 38
        </a>
      </p>
    </div>
  );
};

export default Ruban;
