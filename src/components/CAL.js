export default function CAL() {
  return (
    <div id="calendrier" className="w-full mx-auto my-16 px-4 border-0">
      <iframe
        src="https://cal.com/yargh/30min?theme=light&embed=1"
        width="100%"
        height="800"
        style={{ border: "none", borderRadius: "8px" }}
        title="Réserver un appel avec Hanane"
        allow="camera; microphone; autoplay; encrypted-media"
      ></iframe>
    </div>
  );
}
