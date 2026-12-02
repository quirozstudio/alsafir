import type { SiteLocale } from "./locales";

export type LegalPage = "legal" | "privacy" | "cookies";

type LegalSection = {
  heading: string;
  paragraphs: readonly string[];
  list?: readonly string[];
};

type LegalDocument = {
  title: string;
  description: string;
  eyebrow: string;
  intro: string;
  updated: string;
  sections: readonly LegalSection[];
  contactLabel?: string;
  contactLinkLabel?: string;
};

const documents: Record<"es" | SiteLocale, Record<LegalPage, LegalDocument>> = {
  es: {
    legal: {
      title: "Aviso legal | Cafetería Restaurante Alsafir",
      description: "Información legal y condiciones de uso de la web de Cafetería Restaurante Alsafir.",
      eyebrow: "INFORMACIÓN LEGAL",
      intro: "Este sitio web ofrece información sobre Cafetería Restaurante Alsafir, su cocina, sus cartas, sus horarios, sus servicios y sus canales de contacto.",
      updated: "Última actualización: 2 de diciembre de 2026.",
      sections: [
        { heading: "Titular del sitio", paragraphs: ["Titular y responsable del sitio: {{business}}.", "NIF: {{nif}}.", "Domicilio: {{address}}, {{postal}} {{city}}, {{region}}, España.", "Teléfono: {{phone}} · Correo electrónico: {{email}}.", "Sitio web: {{siteUrl}}."] },
        { heading: "Objeto y condiciones de uso", paragraphs: ["El acceso y la navegación por esta web implican el uso responsable de sus contenidos y el respeto de la legislación aplicable. La información se publica con finalidad informativa y comercial para facilitar la consulta de la carta, la visita al establecimiento y la solicitud de reservas.", "Los precios, horarios, disponibilidad y demás condiciones visibles corresponden a la información confirmada para esta versión. Una solicitud de reserva enviada por WhatsApp no confirma automáticamente una mesa; la disponibilidad debe ser validada por el restaurante."] },
        { heading: "Reservas y canales de contacto", paragraphs: ["La web no procesa reservas en un servidor propio. El formulario prepara un mensaje con los datos que introduce la persona usuaria y abre WhatsApp para que pueda enviarlo al número de reservas del restaurante: {{reservationPhone}}.", "También pueden utilizarse el teléfono, el correo electrónico y los enlaces externos que aparecen en la web. Cada canal puede aplicar sus propias condiciones técnicas y de servicio."] },
        { heading: "Enlaces a terceros", paragraphs: ["La web contiene enlaces a WhatsApp, Google Maps, Instagram, Guía Repsol y referencias periodísticas. Esos sitios pertenecen a terceros y se rigen por sus propias condiciones y políticas. Alsafir no controla sus contenidos, disponibilidad ni tratamientos de datos una vez que la persona abandona esta web."] },
        { heading: "Propiedad intelectual", paragraphs: ["La marca, los textos, las fotografías, los vídeos y el diseño de esta web están protegidos por la normativa aplicable. Su reproducción, distribución o reutilización fuera de los límites permitidos requiere la autorización de quien ostente los derechos correspondientes. Las marcas y contenidos de terceros pertenecen a sus respectivos titulares."] },
      ],
    },
    privacy: {
      title: "Política de privacidad | Cafetería Restaurante Alsafir",
      description: "Información sobre el tratamiento de datos personales en la web de Cafetería Restaurante Alsafir.",
      eyebrow: "INFORMACIÓN LEGAL",
      intro: "Esta política explica qué ocurre cuando una persona utiliza el formulario de reservas o los canales de contacto de la web de Cafetería Restaurante Alsafir.",
      updated: "Última actualización: 2 de diciembre de 2026.",
      sections: [
        { heading: "Responsable del tratamiento", paragraphs: ["Responsable: {{business}}.", "NIF: {{nif}}.", "Domicilio: {{address}}, {{postal}} {{city}}, {{region}}, España.", "Teléfono: {{phone}} · Correo electrónico para privacidad: {{email}}."] },
        { heading: "Datos tratados y procedencia", paragraphs: ["El formulario de reservas permite introducir nombre, número de personas, fecha, hora, tipo de reserva y observaciones opcionales. Estos datos proceden directamente de la persona que los introduce.", "La web no solicita cuentas de usuario, identificadores publicitarios, datos de pago ni categorías especiales de datos. El teléfono, el correo electrónico y los datos que se comuniquen directamente por esos canales se tratan en el propio servicio de comunicación utilizado."] },
        { heading: "Finalidad y base jurídica", paragraphs: ["La finalidad es preparar y gestionar una solicitud de reserva, responder a consultas y facilitar la comunicación con el restaurante.", "La base jurídica es la aplicación de medidas precontractuales a petición de la persona interesada, conforme al artículo 6.1.b del Reglamento General de Protección de Datos, cuando solicita comprobar la disponibilidad de una mesa. La información no se utiliza para elaborar perfiles ni para decisiones automatizadas."] },
        { heading: "Cómo funciona el formulario", paragraphs: ["El formulario se ejecuta en el navegador. Al pulsar «Reservar», la web lee los campos, crea un mensaje de texto y abre una dirección de WhatsApp con ese contenido. No existe un envío a un servidor propio, una cuenta de usuario ni una base de datos de reservas de Alsafir dentro de esta web.", "La persona decide si continúa y envía el mensaje desde WhatsApp. Si lo hace, los datos salen del navegador y se comunican al número de WhatsApp del restaurante: {{reservationPhone}}."] },
        { heading: "Destinatarios y servicios externos", paragraphs: ["La solicitud puede ser conocida por el personal del restaurante que gestiona las reservas y por WhatsApp/Meta como proveedor del servicio de mensajería. El tratamiento posterior de la conversación se rige también por las políticas de esos servicios.", "WhatsApp/Meta puede tratar datos fuera del Espacio Económico Europeo conforme a sus propias condiciones y mecanismos legales. La web no controla ese tratamiento una vez que se abre el servicio externo. El alojamiento web puede procesar datos técnicos de conexión necesarios para prestar el servicio, según las condiciones del proveedor."] },
        { heading: "Conservación", paragraphs: ["La web no almacena los datos introducidos en el formulario. La conversación de WhatsApp y cualquier registro que el restaurante conserve se mantendrán durante el tiempo necesario para gestionar la solicitud y, cuando corresponda, cumplir obligaciones legales. El restaurante debe aplicar sus propios plazos y medidas de conservación sobre esos canales."] },
        { heading: "Derechos", paragraphs: ["Puedes solicitar acceso, rectificación, supresión, limitación del tratamiento, oposición y portabilidad cuando resulten aplicables. También puedes retirar un consentimiento cuando el tratamiento se base en él, sin afectar a la licitud del tratamiento previo.", "Para ejercer tus derechos, escribe a {{email}} e indica el derecho que deseas ejercer y la información necesaria para atender la solicitud."] },
        { heading: "Reclamaciones", paragraphs: ["Si consideras que el tratamiento incumple la normativa, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD), sin perjuicio de cualquier otro recurso administrativo o judicial."] },
      ],
      contactLabel: "Contacto de privacidad",
      contactLinkLabel: "Enviar un correo sobre privacidad",
    },
    cookies: {
      title: "Política de cookies | Cafetería Restaurante Alsafir",
      description: "Información sobre cookies y tecnologías de almacenamiento utilizadas por la web de Cafetería Restaurante Alsafir.",
      eyebrow: "INFORMACIÓN LEGAL",
      intro: "Esta web se publica como un sitio estático y, en su configuración actual, no instala cookies propias no esenciales.",
      updated: "Última actualización: 2 de diciembre de 2026.",
      sections: [
        { heading: "Cookies utilizadas", paragraphs: ["La web no utiliza cookies propias de analítica, publicidad, personalización o seguimiento. Tampoco incorpora un gestor de analítica, píxeles publicitarios, iframes ni scripts de terceros para perfilar la navegación."] },
        { heading: "Almacenamiento en el navegador", paragraphs: ["La web no utiliza localStorage, sessionStorage, IndexedDB ni otras tecnologías propias para guardar información de la persona usuaria. El parámetro opcional de la introducción y la reproducción de vídeos no crean una cookie ni un registro dentro de la web."] },
        { heading: "Enlaces externos", paragraphs: ["Los enlaces a WhatsApp, Google Maps, Instagram, Guía Repsol y otras páginas externas se abren fuera de la web de Alsafir. Esos servicios pueden utilizar sus propias cookies y tecnologías cuando los visitas, de acuerdo con sus políticas. La web de Alsafir no instala esas cookies antes de que decidas abrir el servicio externo."] },
        { heading: "Cambios", paragraphs: ["Si se incorpora una herramienta que utilice cookies no exceptuadas o tecnologías equivalentes, esta política deberá actualizarse y se solicitará el consentimiento que resulte exigible antes de activarla."] },
      ],
    },
  },
  en: {
    legal: {
      title: "Legal notice | Cafetería Restaurante Alsafir",
      description: "Legal information and terms of use for the Cafetería Restaurante Alsafir website.",
      eyebrow: "LEGAL INFORMATION",
      intro: "This website provides information about Cafetería Restaurante Alsafir, its cuisine, menus, opening hours, services and contact channels.",
      updated: "Last updated: 2 December 2026.",
      sections: [
        { heading: "Website owner", paragraphs: ["Owner and website operator: {{business}}.", "Spanish tax identification number (NIF): {{nif}}.", "Address: {{address}}, {{postal}} {{city}}, {{region}}, Spain.", "Telephone: {{phone}} · Email: {{email}}.", "Website: {{siteUrl}}."] },
        { heading: "Purpose and terms of use", paragraphs: ["Accessing and browsing this website requires responsible use of its content and compliance with applicable law. The information is provided for information and commercial purposes, to help visitors view the menu, plan a visit and request a reservation.", "The prices, opening hours, availability and other visible commercial information correspond to the information confirmed for this version. A reservation request sent through WhatsApp does not automatically confirm a table; the restaurant must confirm availability."] },
        { heading: "Reservations and contact channels", paragraphs: ["The website does not process reservations on its own server. The form prepares a message using the details entered by the visitor and opens WhatsApp so it can be sent to the restaurant's booking number: {{reservationPhone}}.", "Visitors may also use the telephone, email and external links shown on the website. Each channel may apply its own technical and service terms."] },
        { heading: "Third-party links", paragraphs: ["The website links to WhatsApp, Google Maps, Instagram, Guía Repsol and press references. Those websites belong to third parties and are governed by their own terms and policies. Alsafir does not control their content, availability or data processing once a visitor leaves this website."] },
        { heading: "Intellectual property", paragraphs: ["The brand, text, photographs, videos and design of this website are protected by applicable law. Reproduction, distribution or reuse outside the limits permitted by law requires authorisation from the relevant rights holder. Third-party brands and content belong to their respective owners."] },
      ],
    },
    privacy: {
      title: "Privacy policy | Cafetería Restaurante Alsafir",
      description: "Information about personal data processing on the Cafetería Restaurante Alsafir website.",
      eyebrow: "LEGAL INFORMATION",
      intro: "This policy explains what happens when a visitor uses the reservation form or contact channels on the Cafetería Restaurante Alsafir website.",
      updated: "Last updated: 2 December 2026.",
      sections: [
        { heading: "Data controller", paragraphs: ["Controller: {{business}}.", "Spanish tax identification number (NIF): {{nif}}.", "Address: {{address}}, {{postal}} {{city}}, {{region}}, Spain.", "Telephone: {{phone}} · Privacy email: {{email}}."] },
        { heading: "Data processed and source", paragraphs: ["The reservation form allows visitors to enter their name, number of guests, date, time, reservation type and optional notes. The data comes directly from the person entering it.", "The website does not request user accounts, advertising identifiers, payment data or special categories of data. Telephone, email and any information sent directly through those channels are handled by the communication service used."] },
        { heading: "Purpose and legal basis", paragraphs: ["The purpose is to prepare and manage a reservation request, answer questions and facilitate communication with the restaurant.", "The legal basis is taking pre-contractual steps at the visitor's request under Article 6(1)(b) GDPR when they ask the restaurant to check table availability. The information is not used for profiling or automated decision-making."] },
        { heading: "How the form works", paragraphs: ["The form runs in the browser. When the visitor presses “Book”, the website reads the fields, creates a text message and opens a WhatsApp address containing that message. There is no submission to an Alsafir server, user account or reservation database within this website.", "The visitor decides whether to continue and send the message from WhatsApp. If they do, the data leaves the browser and is sent to the restaurant's WhatsApp number: {{reservationPhone}}."] },
        { heading: "Recipients and external services", paragraphs: ["The request may be accessed by the restaurant staff managing reservations and by WhatsApp/Meta as the messaging service provider. Further processing of the conversation is also governed by those services' policies.", "WhatsApp/Meta may process data outside the European Economic Area under its own terms and legal mechanisms. The website does not control that processing once the external service is opened. The hosting provider may process technical connection data needed to provide the service under its own terms."] },
        { heading: "Retention", paragraphs: ["The website does not store form data. The WhatsApp conversation and any record retained by the restaurant will be kept for as long as needed to handle the request and, where applicable, comply with legal obligations. The restaurant must apply its own retention periods and safeguards to those channels."] },
        { heading: "Your rights", paragraphs: ["You may request access, rectification, erasure, restriction, objection and portability where applicable. You may also withdraw consent where processing is based on consent, without affecting the lawfulness of processing before withdrawal.", "To exercise your rights, email {{email}} and state the right you wish to exercise together with the information needed to handle the request."] },
        { heading: "Complaints", paragraphs: ["If you believe that processing breaches data protection law, you may lodge a complaint with the Spanish Data Protection Agency (AEPD), without prejudice to any other administrative or judicial remedy."] },
      ],
      contactLabel: "Privacy contact",
      contactLinkLabel: "Email about privacy",
    },
    cookies: {
      title: "Cookie policy | Cafetería Restaurante Alsafir",
      description: "Information about cookies and storage technologies used by the Cafetería Restaurante Alsafir website.",
      eyebrow: "LEGAL INFORMATION",
      intro: "This website is published as a static site and, in its current configuration, does not install its own non-essential cookies.",
      updated: "Last updated: 2 December 2026.",
      sections: [
        { heading: "Cookies used", paragraphs: ["The website does not use its own analytics, advertising, personalisation or tracking cookies. It also contains no analytics manager, advertising pixels, iframes or third-party scripts for profiling navigation."] },
        { heading: "Browser storage", paragraphs: ["The website does not use localStorage, sessionStorage, IndexedDB or other own technologies to save visitor information. The optional intro parameter and video playback do not create a cookie or a record within the website."] },
        { heading: "External links", paragraphs: ["Links to WhatsApp, Google Maps, Instagram, Guía Repsol and other external pages open outside the Alsafir website. Those services may use their own cookies and technologies when you visit them, according to their policies. Alsafir does not install those cookies before you choose to open the external service."] },
        { heading: "Changes", paragraphs: ["If a tool using non-exempt cookies or equivalent technologies is added, this policy will be updated and any required consent will be requested before activation."] },
      ],
    },
  },
  fr: {
    legal: {
      title: "Mentions légales | Cafetería Restaurante Alsafir",
      description: "Informations légales et conditions d'utilisation du site de Cafetería Restaurante Alsafir.",
      eyebrow: "INFORMATIONS LÉGALES",
      intro: "Ce site présente des informations sur Cafetería Restaurante Alsafir, sa cuisine, ses cartes, ses horaires, ses services et ses moyens de contact.",
      updated: "Dernière mise à jour : 2 décembre 2026.",
      sections: [
        { heading: "Propriétaire du site", paragraphs: ["Propriétaire et responsable du site : {{business}}.", "Numéro d'identification fiscale espagnol (NIF) : {{nif}}.", "Adresse : {{address}}, {{postal}} {{city}}, {{region}}, Espagne.", "Téléphone : {{phone}} · E-mail : {{email}}.", "Site web : {{siteUrl}}."] },
        { heading: "Objet et conditions d'utilisation", paragraphs: ["L'accès et la navigation sur ce site impliquent une utilisation responsable de ses contenus et le respect de la législation applicable. Les informations sont fournies à titre informatif et commercial afin de consulter la carte, préparer une visite et demander une réservation.", "Les prix, horaires, disponibilités et autres informations commerciales visibles correspondent aux informations confirmées pour cette version. Une demande de réservation envoyée par WhatsApp ne confirme pas automatiquement une table ; le restaurant doit confirmer la disponibilité."] },
        { heading: "Réservations et moyens de contact", paragraphs: ["Le site ne traite pas les réservations sur son propre serveur. Le formulaire prépare un message à partir des données saisies et ouvre WhatsApp afin de l'envoyer au numéro de réservation du restaurant : {{reservationPhone}}.", "Il est également possible d'utiliser le téléphone, l'e-mail et les liens externes affichés sur le site. Chaque canal peut appliquer ses propres conditions techniques et de service."] },
        { heading: "Liens vers des tiers", paragraphs: ["Le site contient des liens vers WhatsApp, Google Maps, Instagram, Guía Repsol et des références de presse. Ces sites appartiennent à des tiers et sont régis par leurs propres conditions et politiques. Alsafir ne contrôle pas leurs contenus, leur disponibilité ni leurs traitements de données après la sortie de ce site."] },
        { heading: "Propriété intellectuelle", paragraphs: ["La marque, les textes, les photographies, les vidéos et le design de ce site sont protégés par la législation applicable. Toute reproduction, distribution ou réutilisation au-delà des limites prévues par la loi nécessite l'autorisation du titulaire des droits concernés. Les marques et contenus de tiers appartiennent à leurs propriétaires respectifs."] },
      ],
    },
    privacy: {
      title: "Politique de confidentialité | Cafetería Restaurante Alsafir",
      description: "Informations sur le traitement des données personnelles sur le site de Cafetería Restaurante Alsafir.",
      eyebrow: "INFORMATIONS LÉGALES",
      intro: "Cette politique explique ce qui se passe lorsqu'une personne utilise le formulaire de réservation ou les moyens de contact du site de Cafetería Restaurante Alsafir.",
      updated: "Dernière mise à jour : 2 décembre 2026.",
      sections: [
        { heading: "Responsable du traitement", paragraphs: ["Responsable : {{business}}.", "Numéro d'identification fiscale espagnol (NIF) : {{nif}}.", "Adresse : {{address}}, {{postal}} {{city}}, {{region}}, Espagne.", "Téléphone : {{phone}} · E-mail de confidentialité : {{email}}."] },
        { heading: "Données traitées et origine", paragraphs: ["Le formulaire de réservation permet d'indiquer le nom, le nombre de personnes, la date, l'heure, le type de réservation et des observations facultatives. Les données proviennent directement de la personne qui les saisit.", "Le site ne demande pas de compte utilisateur, d'identifiant publicitaire, de données de paiement ni de catégorie particulière de données. Le téléphone, l'e-mail et les informations envoyées directement par ces canaux sont traités par le service de communication utilisé."] },
        { heading: "Finalité et base juridique", paragraphs: ["La finalité est de préparer et gérer une demande de réservation, répondre aux questions et faciliter la communication avec le restaurant.", "La base juridique est la mise en œuvre de mesures précontractuelles à la demande de la personne concernée, conformément à l'article 6.1.b du RGPD, lorsqu'elle demande au restaurant de vérifier la disponibilité d'une table. Les informations ne servent pas au profilage ni à des décisions automatisées."] },
        { heading: "Fonctionnement du formulaire", paragraphs: ["Le formulaire fonctionne dans le navigateur. Lorsque la personne appuie sur « Réserver », le site lit les champs, crée un message texte et ouvre une adresse WhatsApp contenant ce message. Il n'y a ni envoi vers un serveur d'Alsafir, ni compte utilisateur, ni base de données de réservations dans ce site.", "La personne décide de poursuivre et d'envoyer le message depuis WhatsApp. Si elle le fait, les données quittent le navigateur et sont envoyées au numéro WhatsApp du restaurant : {{reservationPhone}}."] },
        { heading: "Destinataires et services externes", paragraphs: ["La demande peut être consultée par le personnel du restaurant qui gère les réservations et par WhatsApp/Meta en tant que fournisseur du service de messagerie. Le traitement ultérieur de la conversation est également régi par les politiques de ces services.", "WhatsApp/Meta peut traiter des données en dehors de l'Espace économique européen selon ses propres conditions et mécanismes juridiques. Le site ne contrôle pas ce traitement après l'ouverture du service externe. L'hébergeur peut traiter les données techniques de connexion nécessaires au service selon ses propres conditions."] },
        { heading: "Conservation", paragraphs: ["Le site ne conserve pas les données du formulaire. La conversation WhatsApp et tout enregistrement conservé par le restaurant seront gardés pendant le temps nécessaire au traitement de la demande et, le cas échéant, au respect des obligations légales. Le restaurant doit appliquer ses propres durées et mesures de conservation à ces canaux."] },
        { heading: "Vos droits", paragraphs: ["Vous pouvez demander l'accès, la rectification, l'effacement, la limitation, l'opposition et la portabilité lorsque ces droits sont applicables. Vous pouvez également retirer votre consentement lorsque le traitement repose sur celui-ci, sans effet rétroactif sur les traitements antérieurs.", "Pour exercer vos droits, écrivez à {{email}} en indiquant le droit souhaité et les informations nécessaires au traitement de votre demande."] },
        { heading: "Réclamations", paragraphs: ["Si vous estimez que le traitement enfreint la réglementation, vous pouvez déposer une réclamation auprès de l'Agence espagnole de protection des données (AEPD), sans préjudice de tout autre recours administratif ou judiciaire."] },
      ],
      contactLabel: "Contact confidentialité",
      contactLinkLabel: "Écrire au sujet de la confidentialité",
    },
    cookies: {
      title: "Politique des cookies | Cafetería Restaurante Alsafir",
      description: "Informations sur les cookies et les technologies de stockage utilisées par le site de Cafetería Restaurante Alsafir.",
      eyebrow: "INFORMATIONS LÉGALES",
      intro: "Ce site est publié comme un site statique et, dans sa configuration actuelle, n'installe pas de cookies propres non essentiels.",
      updated: "Dernière mise à jour : 2 décembre 2026.",
      sections: [
        { heading: "Cookies utilisés", paragraphs: ["Le site n'utilise pas de cookies propres d'analyse, de publicité, de personnalisation ou de suivi. Il n'intègre pas non plus de gestionnaire d'analyse, de pixels publicitaires, d'iframes ou de scripts tiers destinés au profilage de la navigation."] },
        { heading: "Stockage dans le navigateur", paragraphs: ["Le site n'utilise pas localStorage, sessionStorage, IndexedDB ni d'autres technologies propres pour enregistrer des informations sur les visiteurs. Le paramètre facultatif de l'introduction et la lecture des vidéos ne créent ni cookie ni enregistrement dans le site."] },
        { heading: "Liens externes", paragraphs: ["Les liens vers WhatsApp, Google Maps, Instagram, Guía Repsol et d'autres pages externes s'ouvrent en dehors du site d'Alsafir. Ces services peuvent utiliser leurs propres cookies et technologies lorsque vous les visitez, selon leurs politiques. Alsafir n'installe pas ces cookies avant que vous choisissiez d'ouvrir le service externe."] },
        { heading: "Modifications", paragraphs: ["Si un outil utilisant des cookies non exemptés ou des technologies équivalentes est ajouté, cette politique sera mise à jour et tout consentement requis sera demandé avant son activation."] },
      ],
    },
  },
};

export const legalDocuments = documents;
