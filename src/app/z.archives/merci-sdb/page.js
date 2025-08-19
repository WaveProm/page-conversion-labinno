import BgSection from "@/components/BgSection";
import IOClient from "@/components/IO.client";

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
        <h1>Merci, nous vous contacterons sous 72H.</h1>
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
