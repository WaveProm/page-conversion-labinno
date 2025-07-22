const Page = () => {
  return (
    <main className="lg:w-[33%] m-8 mb-12">
      <p>Mentions légales & politique de confidentialité</p>
      <p className="my-2">Mentions légales</p>
      <p>Éditeur du site : WaveProm.com</p>
      <p>Raison sociale : LABINNO Sàrl</p>
      <p>Adresse : Chemin de l'Argile 1A, 1293 Bellevue | Suisse</p>
      <p>Numéro IDE : CHE-182.088.332</p>
      <p>Contact : hh.loumassine@labinno.ch</p>
      <p>Téléphone : 079 658 96 38</p>
      <p>Hébergement : Vercel Inc.</p>
      <p>
        Adresse de l’hébergeur : Vercel Inc, 650 California St, San Francisco |
        USA
      </p>
      <p className="my-2">Politique de confidentialité</p>
      <p className="my-2">1. Introduction</p>
      <p>
        Nous attachons une grande importance à la protection de votre vie
        privée. La présente politique vous informe sur la manière dont nous
        collectons et traitons vos données personnelles lors de votre navigation
        sur notre site, conformément à la Loi fédérale sur la protection des
        données (LPD) applicable en Suisse.
      </p>
      <p className="my-2">2. Responsable du traitement</p>
      <p>Nom de l'entreprise : WaveProm</p>
      <p>Adresse : Rue Caroline 12, 1227 Acacias</p>
      <p>Email : info@waveprom.com</p>
      <p>
        Le responsable du traitement est la personne ou entité en charge de
        définir les finalités et les moyens du traitement des données.
      </p>
      <p className="my-2">3. Données collectées</p>
      <p>
        Les seules données collectées concernent les interactions suivantes :
      </p>
      <ul>
        <li>Clics sur un numéro de téléphone (suivi des appels)</li>
        <li>Prises de rendez-vous via un outil externe (Cal.com)</li>
        <li>
          Données techniques de navigation (adresse IP, type d’appareil, pages
          visitées, etc.)
        </li>
      </ul>
      <p>
        La collecte de ces données est effectuée de manière pseudonymisée ou
        agrégée, uniquement à des fins de mesure de performance.
      </p>
      <p className="my-2">4. Finalité du traitement</p>
      <p>Les données sont traitées pour les finalités suivantes :</p>
      <ul>
        <li>
          Suivi des performances de nos campagnes publicitaires Google Ads
          (conversions)
        </li>
        <li>
          Analyse du comportement utilisateur à des fins d’optimisation
          marketing
        </li>
        <li>Amélioration de l’expérience utilisateur sur notre site</li>
      </ul>
      <p className="my-2">5. Google Tag Manager & suivi des conversions</p>
      <p>
        Nous utilisons Google Tag Manager (GTM) en mode hybride (client-side et
        server-side) pour :
      </p>
      <ul>
        <li>Déclencher les balises de suivi de conversion Google Ads</li>
        <li>
          Centraliser et contrôler l’envoi des événements marketing (ex. clics
          sur numéro de téléphone ou prise de RDV)
        </li>
      </ul>
      <p>
        Ces données peuvent être transmises à Google Ads sous forme
        pseudonymisée, exclusivement pour mesurer les résultats de nos
        campagnes.
      </p>
      <p className="my-2">6. Outils tiers</p>
      <p>
        Certaines interactions (comme la prise de rendez-vous) peuvent se faire
        via des outils externes. Nous vous invitons à consulter leur propre
        politique de confidentialité pour plus d’informations.
      </p>
      <a href="https://cal.com/privacy">https://cal.com/privacy</a>
      <p className="my-2">7. Conservation des données</p>
      <p>
        Les données collectées à des fins statistiques et publicitaires sont
        conservées pour une durée maximale de 13 mois, conformément aux bonnes
        pratiques de la LPD.
      </p>
      <p className="my-2">8. Vos droits</p>
      <p>Conformément à la LPD, vous disposez des droits suivants :</p>
      <ul>
        <li>Droit à l’information sur les données traitées</li>
        <li>Droit d’accès à vos données</li>
        <li>
          Droit de rectification ou de suppression si les données sont inexactes
          ou traitées de manière non conforme
        </li>
      </ul>
      <p>
        Pour exercer ces droits, vous pouvez nous contacter à l’adresse suivante
        : info@waveprom.com
      </p>
      <p className="my-2">9. Sécurité</p>
      <p>
        Nous mettons en œuvre des mesures techniques et organisationnelles
        appropriées pour garantir la sécurité des données collectées et empêcher
        tout accès non autorisé.
      </p>
      <p className="my-2">10. Modifications</p>
      <p>
        La présente politique peut être modifiée à tout moment. La dernière mise
        à jour date du : 21 juilet 2025
      </p>
    </main>
  );
};

export default Page;
