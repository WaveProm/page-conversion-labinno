const CAL = () => {
  return (
    <div id="reservation" className="max-w-3xl mx-auto my-16 px-4">
      <iframe
        src="https://cal.com/hanane-loumassine/45min?theme=light&embed=1"
        width="100%"
        height="800"
        style={{ border: "none", borderRadius: "8px" }}
        title="Réserver un appel avec Hanane"
        allow="camera; microphone; autoplay; encrypted-media"
      ></iframe>
    </div>
  );
};

export default CAL;
