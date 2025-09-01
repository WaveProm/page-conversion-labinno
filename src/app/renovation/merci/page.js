import BgSection from "@/components/BgSection";
import IOClient from "@/components/IO.client";
import Whatsapp from "@/components/whatsapp";

const Page = () => {
  return (
    <main>
      <IOClient />
      <BgSection
        bg="/lake-city.webm"
        type="video"
        overlayclassName="opacity-30 lg:opacity-60"
        preload="auto"
      >
        <h1>Merci, nous vous contacterons rapidement.</h1>
        <Whatsapp
          number="41796589638"
          copy="Nous contacter tout de suite sur "
          text="Bonjour, j'ai remplis le formulaire et je souhaite discuter de mon devis offert."
        />
        <p>
          Suivez LABINNO sur{" "}
          <a
            href="https://www.linkedin.com/company/labinno"
            target="_blank"
            rel="noopener"
            className="link-underline"
          >
            LinkedIn
          </a>
          {", "}
          <a
            href="https://www.instagram.com/lab_inno/"
            target="_blank"
            rel="noopener"
            className="link-underline"
          >
            Instagram
          </a>
          {" et "}
          <a
            href="https://www.facebook.com/people/LABINNO/61572885830955/#"
            target="_blank"
            rel="noopener"
            className="link-underline"
          >
            Facebook
          </a>
          .
        </p>
      </BgSection>
    </main>
  );
};

export default Page;
