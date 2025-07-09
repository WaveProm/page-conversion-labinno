import CTA from "@/components/CTA";

const CTAContainer = () => {
  return (
    <div className="flex flex-col md:flex-row gap-2">
      <CTA type="Réservation">Je réserve ma consultation offerte</CTA>
      <CTA type="Appel" href="tel:0796589638">
        Appeler le 079 658 96 38
      </CTA>
    </div>
  );
};

export default CTAContainer;
