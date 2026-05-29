export const rubric = {
  title: "Rubric til AI-vurdering af praktikrapport",
  scale: ["lav", "middel", "hoj"],
  criteria: [
    {
      id: "laeringsmaal",
      name: "Opfyldelse af laeringsmaal",
      weight: 25,
      description:
        "Vurderer om rapporten beskriver og dokumenterer viden, faerdigheder og kompetencer fra praktikperiodens officielle laeringsmaal.",
      levels: {
        lav: "Laeringsmaalene er kun naevnt overfladisk, eller rapporten viser ikke hvordan de er opfyldt i praktikken.",
        middel:
          "Flere laeringsmaal behandles med relevante eksempler, men koblingen til viden, faerdigheder og kompetencer er ujævn.",
        hoj: "Rapporten viser tydeligt hvordan centrale laeringsmaal er opfyldt gennem konkrete opgaver, metodevalg og professionel udvikling."
      }
    },
    {
      id: "rapportstruktur",
      name: "Rapportkrav og struktur",
      weight: 20,
      description:
        "Vurderer om rapporten opfylder kravene til indhold: virksomhed, opgaver, teori/modeller, personlige udviklingsmaal, udbytte og evalueringskvittering.",
      levels: {
        lav: "Rapporten mangler flere centrale rapportkrav eller har en uklar struktur.",
        middel:
          "Rapporten opfylder de fleste krav, men enkelte dele er korte, implicitte eller mangler dokumentation.",
        hoj: "Rapporten er klart struktureret og behandler alle centrale krav med relevant dokumentation og refleksion."
      }
    },
    {
      id: "dare_share_care",
      name: "Anvendelse af Dare-Share-Care",
      weight: 20,
      description:
        "Vurderer om Dare, Share og Care anvendes til at reflektere over initiativ, videndeling, samarbejde, ansvar og professionel adfaerd.",
      levels: {
        lav: "Konceptet er fravaerende, uklart eller kun beskrevet som losse begreber.",
        middel:
          "Konceptet bruges med nogle relevante eksempler, men koblingen til praktikoplevelser og professionel udvikling kan styrkes.",
        hoj: "Dare, Share og Care anvendes konkret og balanceret til at analysere egne handlinger, samarbejde og udvikling i praktikken."
      }
    },
    {
      id: "faglig_analyse",
      name: "Faglig analyse af opgaver og teori",
      weight: 20,
      description:
        "Vurderer om de udførte opgaver beskrives og reflekteres over i relation til relevante teorier, modeller, tekniske og analytiske arbejdsmetoder.",
      levels: {
        lav: "Opgaverne beskrives mest refererende uden tydelig analyse, teori eller begrundede loesningsforslag.",
        middel:
          "Rapporten kobler opgaver til teori eller metode nogle steder, men analysen er ikke konsekvent eller dyb.",
        hoj: "Rapporten analyserer praksisnaere problemstillinger med tydelig kobling mellem opgaver, teori/modeller, metode og begrundede loesningsforslag."
      }
    },
    {
      id: "refleksion",
      name: "Refleksion over udbytte og udvikling",
      weight: 15,
      description:
        "Vurderer om rapporten reflekterer over personlige udviklingsmaal, praktikforloebets udbytte for virksomheden og den studerende samt mulige forbedringer.",
      levels: {
        lav: "Der er lidt eller ingen konkret refleksion over personlig udvikling, udbytte eller forbedringsmuligheder.",
        middel:
          "Rapporten reflekterer over nogle erfaringer og udviklingspunkter, men kunne være mere konkret eller kritisk.",
        hoj: "Refleksionen er konkret, kritisk og viser tydeligt hvad praktikken har betydet for virksomheden, den studerende og den videre professionelle udvikling."
      }
    }
  ]
};
